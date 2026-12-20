// HTML render check: the library's script in <head>, then the screen's markup with the
// library's stylesheets, in headless Chromium. The script loads the way a page includes it:
//   - a classic script (Polaris's polaris.js) runs at once, so elements are created already
//     defined; s-query-container throws if it instead upgrades markup parsed before the script;
//   - an ES module library (Carbon, Minnow) runs deferred, once the page is parsed, as a module
//     script does; cds-table reads its children when it connects, so they must be there. Uncaught errors (an element throwing while it renders) block;
// console errors, and elements the script never defined, come back as warnings.
import { buildRuntime, buildRuntimeMinified } from './runtime.js'
import { renderInBrowser } from '../../render/browser.js'
import { environmentFailure } from '../../environment.js'

// Runs after the library's script: which of the screen's custom elements are still undefined.
const CHECK_UNDEFINED = `(() => {
  const root = document.getElementById('root')
  const tags = new Set([...root.querySelectorAll('*')].map(e => e.localName).filter(t => t.includes('-')))
  for (const t of tags) if (!customElements.get(t)) console.error('<' + t + '> was never defined by the design system\\'s script, so it renders as an unknown element.')
})()`

// What an app's own page stylesheet would supply: libraries such as Minnow inherit the page's
// font instead of setting one. Kept plain so the library's look is what shows.
export const PAGE_CSS = 'body { margin: 24px; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; line-height: 1.5 }\n'

/** The page body for a screen: stylesheets, then the fragment inside #root. */
export function screenBody(code, css) {
  const style = css ? `<style>${css.replace(/<\/style/gi, '<\\/style')}</style>` : ''
  return `${style}<div id="root">${code}</div>`
}

/** An ES module library runs once the page is parsed, as its module script would. */
const deferred = catalog => !!catalog?.designSystem?.runtime?.module

/**
 * @param {string} code
 * @param {import('../../types.js').ScreenOptions} [options]
 */
export async function renderHtmlScreen(code, { catalog, projectRoot = process.cwd(), waitMs, timeoutMs } = {}) {
  const startedAt = Date.now()
  const runtime = await buildRuntime(catalog, projectRoot)
  // The runtime holds only the library's files, so a failure here is never the screen's fault.
  if (runtime.errors.length) return environmentFailure(runtime.errors, Date.now() - startedAt)
  return renderInBrowser({ body: screenBody(code, PAGE_CSS + runtime.css), headScripts: [{ content: runtime.js, defer: deferred(catalog) }], scripts: [CHECK_UNDEFINED], rootId: 'root', waitMs, timeoutMs, startedAt })
}

/**
 * Setup problems that would fail every screen: the library's script or styles don't build. -> [message]
 * @param {import('../../types.js').ScreenOptions} [options]
 */
export async function checkHtmlSetup({ catalog, projectRoot = process.cwd() } = {}) {
  return (await buildRuntime(catalog, projectRoot)).errors.map(e => e.message)
}

/**
 * What the studio's preview frame loads: the fragment as the body, the library's script and CSS.
 * @param {string} code
 * @param {import('../../types.js').ScreenOptions} [options]
 */
export async function previewHtmlScreen(code, { catalog, projectRoot = process.cwd() } = {}) {
  const runtime = await buildRuntime(catalog, projectRoot)
  return { body: code, js: runtime.js, css: PAGE_CSS + runtime.css, errors: runtime.errors, scriptInHead: true, scriptDefer: deferred(catalog) }
}

/**
 * Files for a static gallery: the library's script and stylesheets once, and each screen's
 * fragment as its frame's body. HTML always "builds", so nothing is left out.
 * @param {any[]} screens
 * @param {import('../../types.js').ScreenOptions} [options]
 */
export async function galleryHtmlScreens(screens, { catalog, projectRoot = process.cwd() } = {}) {
  const runtime = await buildRuntimeMinified(catalog, projectRoot)
  return {
    assets: { 'screens.js': runtime.js, 'styles.css': PAGE_CSS + runtime.css },
    errors: runtime.errors,
    inputs: runtime.inputs,
    failed: {},
    htmlAttributes: '',
    scriptInHead: true,
    scriptDefer: deferred(catalog),
    body: s => s.code,
  }
}
