// Headless render check: bundle the screen and mount it in jsdom. Reports build errors,
// errors thrown while rendering or in effects, React's console errors (key warnings, invalid
// props), and whether anything was rendered at all.
import { JSDOM, VirtualConsole } from 'jsdom'
import { bundleScreen } from './bundle.js'

// Browser APIs jsdom lacks that UI libraries commonly touch during mount.
const STUBS = `
window.matchMedia ||= q => ({ matches: false, media: q, onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent() { return false } })
class __RO { observe() {} unobserve() {} disconnect() {} }
window.ResizeObserver ||= __RO
window.IntersectionObserver ||= class { constructor() {} observe() {} unobserve() {} disconnect() {} takeRecords() { return [] } }
window.MutationObserver ||= class { observe() {} disconnect() {} takeRecords() { return [] } }
Element.prototype.scrollIntoView ||= function () {}
Element.prototype.scrollTo ||= function () {}
window.scrollTo = () => {}
window.CSS ||= {}
window.CSS.supports ||= () => false
window.CSS.escape ||= s => String(s)
HTMLElement.prototype.showPopover ||= function () {}
HTMLElement.prototype.hidePopover ||= function () {}
HTMLElement.prototype.togglePopover ||= function () {}
HTMLDialogElement && (HTMLDialogElement.prototype.showModal ||= function () { this.open = true })
HTMLDialogElement && (HTMLDialogElement.prototype.close ||= function () { this.open = false })
window.requestIdleCallback ||= cb => setTimeout(() => cb({ timeRemaining: () => 1, didTimeout: false }), 1)
window.cancelIdleCallback ||= id => clearTimeout(id)
`

// React development warnings that say nothing about the generated code.
const IGNORED_CONSOLE = [/act\(\.\.\.\)/, /Could not parse CSS stylesheet/, /Not implemented: /]

export async function renderHeadless(code, { catalog, projectRoot = process.cwd(), lang = 'jsx', providers, waitMs = 400 } = {}) {
  const t0 = Date.now()
  const bundle = await bundleScreen(code, { catalog, projectRoot, lang, providers, cssMode: 'empty' })
  if (bundle.errors.length) return { ok: false, rendered: false, errors: bundle.errors, warnings: [], ms: Date.now() - t0 }

  const consoleErrors = []
  const vc = new VirtualConsole()
  vc.on('error', (...args) => consoleErrors.push(args.map(a => (a && a.message) || String(a)).join(' ')))
  vc.on('jsdomError', e => consoleErrors.push(`jsdom: ${e.message}`))
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
    runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc, url: 'http://localhost/',
  })
  const { window } = dom
  const errors = []
  window.addEventListener('error', ev => errors.push({ kind: 'uncaught', message: String(ev.error?.message || ev.message) }))
  window.addEventListener('unhandledrejection', ev => errors.push({ kind: 'unhandled-rejection', message: String(ev.reason?.message || ev.reason) }))
  try {
    window.eval(STUBS)
    window.eval(bundle.js)
  } catch (e) {
    errors.push({ kind: 'script', message: e.message })
  }
  await new Promise(r => setTimeout(r, waitMs))
  const reported = window.__dsgen?.errors || []
  for (const e of reported) errors.push(e)
  const root = window.document.getElementById('root')
  const html = root?.innerHTML || ''
  const text = (root?.textContent || '').replace(/\s+/g, ' ').trim()
  window.close()
  const warnings = consoleErrors
    .filter(m => !IGNORED_CONSOLE.some(re => re.test(m)))
    .map(m => ({ kind: 'console', message: m.length > 400 ? m.slice(0, 397) + '...' : m }))
  const rendered = html.length > 0
  if (!rendered && !errors.length) errors.push({ kind: 'empty', message: 'The screen rendered nothing.' })
  return { ok: errors.length === 0, rendered, errors: dedupe(errors), warnings: dedupe(warnings), textLength: text.length, htmlLength: html.length, ms: Date.now() - t0 }
}

function dedupe(list) {
  const seen = new Set()
  return list.filter(x => { const k = `${x.kind}|${x.message}`; if (seen.has(k)) return false; seen.add(k); return true })
}
