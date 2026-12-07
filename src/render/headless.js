// Headless render check: bundle the screen and mount it in headless Chromium. Reports build
// errors, errors thrown while rendering or in effects, React's console errors (key warnings,
// invalid props), and whether anything was rendered at all.
//
// The screen runs in a real browser page, not in Node: generated or edited code has no route to
// the file system, the environment or child processes. Every network request from the page is
// refused, and a render that does not finish in time (an endless loop) is cut off.
import { chromium } from 'playwright-core'
import { bundleScreen } from './bundle.js'

// Console errors that say nothing about the generated code.
const IGNORED_CONSOLE = [/act\(\.\.\.\)/, /Failed to load resource/, /Download the React DevTools/]

const IDLE_CLOSE_MS = 60_000
let browserPromise = null
let idleTimer = null
let active = 0

async function getBrowser() {
  clearTimeout(idleTimer)
  if (!browserPromise) {
    const executablePath = process.env.DSGEN_CHROMIUM_PATH || undefined
    browserPromise = chromium.launch({ headless: true, executablePath }).catch(e => {
      browserPromise = null
      const hint = /Executable doesn't exist|browserType\.launch/.test(e.message)
        ? 'Headless Chromium is not installed. Run: npx playwright-core install chromium-headless-shell (or set DSGEN_CHROMIUM_PATH).'
        : e.message
      throw new Error(hint)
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

const withTimeout = (promise, ms, label) => {
  let timer
  return Promise.race([
    promise.finally(() => clearTimeout(timer)),
    new Promise((_, reject) => { timer = setTimeout(() => reject(Object.assign(new Error(label), { timeout: true })), ms) }),
  ])
}

export async function renderHeadless(code, { catalog, projectRoot = process.cwd(), lang = 'jsx', providers, waitMs = 400, timeoutMs = 10_000 } = {}) {
  const t0 = Date.now()
  const bundle = await bundleScreen(code, { catalog, projectRoot, lang, providers, cssMode: 'empty' })
  if (bundle.errors.length) return { ok: false, rendered: false, errors: bundle.errors, warnings: [], ms: Date.now() - t0 }

  active++
  const errors = []
  const consoleErrors = []
  let context
  let timedOut = false
  try {
    const browser = await getBrowser()
    context = await browser.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: 'block' })
    await context.route('**/*', route => route.abort())
    const page = await context.newPage()
    page.on('console', msg => { if (msg.type() === 'error') consoleErrors.push(msg.text()) })
    page.on('pageerror', e => errors.push({ kind: 'uncaught', message: String(e.message || e) }))

    const measured = await withTimeout((async () => {
      await page.setContent('<!doctype html><html><head><meta charset="utf-8"></head><body><div id="root"></div></body></html>')
      await page.addScriptTag({ content: bundle.js })
      await page.waitForTimeout(waitMs)
      return page.evaluate(() => {
        const root = document.getElementById('root')
        return {
          reported: (window.__dsgen && window.__dsgen.errors) || [],
          htmlLength: root ? root.innerHTML.length : 0,
          text: (root ? root.textContent || '' : '').replace(/\s+/g, ' ').trim(),
        }
      })
    })(), timeoutMs, `The screen did not finish rendering within ${timeoutMs / 1000}s (an endless loop or a blocking call?).`)

    for (const e of measured.reported) errors.push({ kind: e.kind, message: e.message })
    const warnings = consoleErrors
      .filter(m => !IGNORED_CONSOLE.some(re => re.test(m)))
      .map(m => ({ kind: 'console', message: m.length > 400 ? m.slice(0, 397) + '...' : m }))
    const rendered = measured.htmlLength > 0
    if (!rendered && !errors.length) errors.push({ kind: 'empty', message: 'The screen rendered nothing.' })
    return { ok: errors.length === 0, rendered, errors: dedupe(errors), warnings: dedupe(warnings), textLength: measured.text.length, htmlLength: measured.htmlLength, ms: Date.now() - t0 }
  } catch (e) {
    timedOut = !!e.timeout
    errors.push({ kind: e.timeout ? 'timeout' : 'script', message: e.message })
    return { ok: false, rendered: false, errors: dedupe(errors), warnings: [], ms: Date.now() - t0 }
  } finally {
    // A page stuck in a loop may not close cleanly; never let that hang the caller.
    if (context) await withTimeout(context.close(), 3000, 'close').catch(() => {})
    if (timedOut) await closeBrowser() // start the next render with a fresh browser
    active--
    scheduleIdleClose()
  }
}

function dedupe(list) {
  const seen = new Set()
  return list.filter(x => { const k = `${x.kind}|${x.message}`; if (seen.has(k)) return false; seen.add(k); return true })
}
