// Headless Chromium for render checks, shared by every framework adapter. An adapter turns a
// screen into page markup plus scripts (a React bundle, or a design system's elements and an
// HTML fragment); this runs them and reports uncaught errors, console errors, errors the page
// recorded in window.__dsnative.errors, and whether anything was rendered at all.
//
// The screen runs in a real browser page, not in Node: generated or edited code has no route to
// the file system, the environment or child processes. Every network request from the page is
// refused, and a render that does not finish in time (an endless loop) is cut off.
//
// A screen that renders cleanly is then checked for accessibility with axe-core, against
// WCAG 2.x A and AA, in the same page.
import { createRequire } from 'node:module'
import { chromium } from 'playwright-core'
import { chromiumPath } from '../names.js'
import { EnvironmentError, environmentFailure } from '../environment.js'

// Console errors that say nothing about the generated code.
const IGNORED_CONSOLE = [/act\(\.\.\.\)/, /Failed to load resource/, /Download the React DevTools/]

// WCAG 2.0-2.2, levels A and AA. A screen is a fragment of a page, so the rules about the whole
// document (its title, language, skip links) are off: the app around it supplies those.
const A11Y_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']
const A11Y_PAGE_RULES = ['document-title', 'html-has-lang', 'bypass', 'meta-viewport', 'meta-refresh']
const A11Y_TARGETS_SHOWN = 3
let axeSource = null
const loadAxe = () => (axeSource ??= createRequire(import.meta.url)('axe-core').source)

const IDLE_CLOSE_MS = 60_000
let browserPromise = null
let idleTimer = null
let active = 0

async function getBrowser() {
  clearTimeout(idleTimer)
  if (!browserPromise) {
    const executablePath = chromiumPath()
    browserPromise = chromium.launch({ headless: true, executablePath }).catch(e => {
      browserPromise = null
      const hint = /Executable doesn't exist|browserType\.launch/.test(e.message)
        ? 'Headless Chromium is not installed. Run: npx playwright-core install chromium-headless-shell (or set DSNATIVE_CHROMIUM_PATH).'
        : e.message
      throw new EnvironmentError(hint)
    })
    browserPromise.then(b => b.on('disconnected', () => { browserPromise = null }), () => {})
  }
  return browserPromise
}

// The browser stays open between renders (launching takes about half a second) and closes
// itself after a minute without work, so a long studio session does not hold it forever.
function scheduleIdleClose() {
  clearTimeout(idleTimer)
  if (active > 0) return
  idleTimer = setTimeout(() => { closeBrowser() }, IDLE_CLOSE_MS)
  idleTimer.unref?.()
}

/** Close the shared browser. Safe to call when none is open. */
export async function closeBrowser() {
  clearTimeout(idleTimer)
  const p = browserPromise
  browserPromise = null
  if (p) await p.then(b => b.close(), () => {}).catch(() => {})
}

/** Launch the browser if it isn't running. Throws an EnvironmentError when it can't start. */
export async function ensureBrowser() {
  active++
  try { await getBrowser() } finally { active--; scheduleIdleClose() }
}

const withTimeout = (promise, ms, label) => {
  let timer
  return Promise.race([
    promise.finally(() => clearTimeout(timer)),
    new Promise((_, reject) => { timer = setTimeout(() => reject(Object.assign(new Error(label), { timeout: true })), ms) }),
  ])
}

/**
 * renderInBrowser({ body, headScripts, scripts, rootId, waitMs, timeoutMs, startedAt })
 * -> { ok, rendered, errors, warnings, accessibility, textLength, htmlLength, ms }
 * `accessibility` is { violations: [{ rule, impact, help, helpUrl, nodes, inShadowDom, targets, summary }], ms }
 * for a screen that rendered without errors, { error } if axe itself failed, and null otherwise.
 * Accessibility problems are reported; they don't make the render fail.
 * When the browser can't start, the result also has `environment: true`: the screen wasn't checked.
 * `body` is the page's body markup; `headScripts` load in <head>, as a page includes a
 * custom-element library: each a string, or { content, defer } to run once the page is parsed
 * (as an ES module script does). `scripts` run in order after the body. The element with id
 * `rootId` is measured to decide whether the screen rendered anything.
 */
// A reserved name (RFC 2606): requests to it are answered by the route above, never resolved.
const HEAD_SCRIPT_ORIGIN = 'https://dsnative.invalid'
const HEAD_SCRIPT_URL = /^https:\/\/dsnative\.invalid\/head-(\d+)\.js$/

export async function renderInBrowser({ body = '<div id="root"></div>', headScripts = [], scripts = [], rootId = 'root', waitMs = 400, timeoutMs = 10_000, startedAt = Date.now() } = {}) {
  const t0 = startedAt
  active++
  const errors = []
  const consoleErrors = []
  let context
  let timedOut = false
  try {
    const browser = await getBrowser()
    context = await browser.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: 'block' })
    // Nothing leaves the machine: head scripts are served from memory, everything else aborts.
    await context.route('**/*', route => {
      const m = route.request().url().match(HEAD_SCRIPT_URL)
      const s = m && headScripts[+m[1]]
      if (s !== undefined && s !== null && m) return route.fulfill({ status: 200, contentType: 'text/javascript; charset=utf-8', body: typeof s === 'string' ? s : s.content })
      return route.abort()
    })
    const page = await context.newPage()
    page.on('console', msg => { if (msg.type() === 'error') consoleErrors.push(msg.text()) })
    page.on('pageerror', e => errors.push({ kind: 'uncaught', message: String(e.message || e) }))
    const head = headScripts.map((s, i) => `<script${s?.defer ? ' defer' : ''} src="${HEAD_SCRIPT_ORIGIN}/head-${i}.js"></script>`).join('')

    const measured = await withTimeout((async () => {
      await page.setContent(`<!doctype html><html><head><meta charset="utf-8">${head}</head><body>${body}</body></html>`)
      for (const content of scripts) await page.addScriptTag({ content })
      await page.waitForTimeout(waitMs)
      return page.evaluate(id => {
        const root = document.getElementById(id)
        return {
          reported: /** @type {any} */ (window).__dsnative?.errors || [],
          htmlLength: root ? root.innerHTML.length : 0,
          text: (root ? root.textContent || '' : '').replace(/\s+/g, ' ').trim(),
        }
      }, rootId)
    })(), timeoutMs, `The screen did not finish rendering within ${timeoutMs / 1000}s (an endless loop or a blocking call?).`)

    for (const e of measured.reported) errors.push({ kind: e.kind, message: e.message })
    const warnings = consoleErrors
      .filter(m => !IGNORED_CONSOLE.some(re => re.test(m)))
      .map(m => ({ kind: 'console', message: m.length > 400 ? m.slice(0, 397) + '...' : m }))
    const rendered = measured.htmlLength > 0
    if (!rendered && !errors.length) errors.push({ kind: 'empty', message: 'The screen rendered nothing.' })
    const accessibility = rendered && !errors.length ? await checkAccessibility(page, rootId, timeoutMs) : null
    return { ok: errors.length === 0, rendered, errors: dedupe(errors), warnings: dedupe(warnings), accessibility, textLength: measured.text.length, htmlLength: measured.htmlLength, ms: Date.now() - t0 }
  } catch (e) {
    timedOut = !!e.timeout
    errors.push({ kind: e.timeout ? 'timeout' : 'script', message: e.message })
    if (e instanceof EnvironmentError) return environmentFailure(dedupe(errors), Date.now() - t0)
    return { ok: false, rendered: false, errors: dedupe(errors), warnings: [], ms: Date.now() - t0 }
  } finally {
    // A page stuck in a loop may not close cleanly; never let that hang the caller.
    if (context) await withTimeout(context.close(), 3000, 'close').catch(() => {})
    if (timedOut) await closeBrowser() // start the next render with a fresh browser
    active--
    scheduleIdleClose()
  }
}

/**
 * Runs axe-core on the rendered screen (the `rootId` element, shadow roots included).
 * @param {import('playwright-core').Page} page
 * @param {string} rootId
 * @param {number} timeoutMs
 */
async function checkAccessibility(page, rootId, timeoutMs) {
  const t0 = Date.now()
  try {
    const violations = await withTimeout((async () => {
      await page.addScriptTag({ content: loadAxe() })
      return page.evaluate(async ({ id, tags, off, shown }) => {
        const axe = /** @type {any} */ (window).axe
        const result = await axe.run(document.getElementById(id) || document.body, {
          runOnly: { type: 'tag', values: tags },
          rules: Object.fromEntries(off.map(r => [r, { enabled: false }])),
          resultTypes: ['violations'],
        })
        return result.violations.map(v => ({
          rule: v.id,
          impact: v.impact,
          help: v.help,
          helpUrl: v.helpUrl,
          nodes: v.nodes.length,
          // Inside a component's shadow root: the library's markup, not the screen's.
          inShadowDom: v.nodes.filter(n => n.target.some(t => Array.isArray(t))).length,
          targets: v.nodes.slice(0, shown).map(n => n.target.flat().join(' ')),
          summary: (v.nodes[0]?.failureSummary || '').replace(/\s+/g, ' ').trim().slice(0, 300),
        }))
      }, { id: rootId, tags: A11Y_TAGS, off: A11Y_PAGE_RULES, shown: A11Y_TARGETS_SHOWN })
    })(), timeoutMs, `The accessibility check did not finish within ${timeoutMs / 1000}s.`)
    const order = { critical: 0, serious: 1, moderate: 2, minor: 3 }
    violations.sort((a, b) => (order[a.impact] ?? 4) - (order[b.impact] ?? 4) || a.rule.localeCompare(b.rule))
    return { violations, ms: Date.now() - t0 }
  } catch (e) {
    return { error: e.message, ms: Date.now() - t0 }
  }
}

/**
 * probeInBrowser({ scripts, evaluate, arg, timeoutMs }) -> { result, errors, warnings, ms }
 * Runs `scripts` on a blank page, then `evaluate(arg)` in the page, with the same isolation as a
 * render. For checks on a design system itself rather than on a screen.
 * @param {{ scripts?: string[], evaluate: (arg: any) => any, arg?: any, timeoutMs?: number }} options
 */
export async function probeInBrowser({ scripts = [], evaluate, arg, timeoutMs = 10_000 }) {
  const t0 = Date.now()
  active++
  const errors = []
  const consoleErrors = []
  let context
  let timedOut = false
  try {
    const browser = await getBrowser()
    context = await browser.newContext({ serviceWorkers: 'block' })
    await context.route('**/*', route => route.abort())
    const page = await context.newPage()
    page.on('console', msg => { if (msg.type() === 'error') consoleErrors.push(msg.text()) })
    page.on('pageerror', e => errors.push({ kind: 'uncaught', message: String(e.message || e) }))
    const result = await withTimeout((async () => {
      await page.setContent('<!doctype html><html><head><meta charset="utf-8"></head><body></body></html>')
      for (const content of scripts) await page.addScriptTag({ content })
      return page.evaluate(evaluate, arg)
    })(), timeoutMs, `The page did not finish within ${timeoutMs / 1000}s.`)
    const warnings = consoleErrors.filter(m => !IGNORED_CONSOLE.some(re => re.test(m))).map(m => ({ kind: 'console', message: m }))
    return { result, errors: dedupe(errors), warnings: dedupe(warnings), ms: Date.now() - t0 }
  } catch (e) {
    timedOut = !!e.timeout
    errors.push({ kind: e.timeout ? 'timeout' : 'script', message: e.message })
    return { result: undefined, errors: dedupe(errors), warnings: [], ms: Date.now() - t0 }
  } finally {
    if (context) await withTimeout(context.close(), 3000, 'close').catch(() => {})
    if (timedOut) await closeBrowser()
    active--
    scheduleIdleClose()
  }
}

function dedupe(list) {
  const seen = new Set()
  return list.filter(x => { const k = `${x.kind}|${x.message}`; if (seen.has(k)) return false; seen.add(k); return true })
}
