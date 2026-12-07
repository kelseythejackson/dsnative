// HTML render check: the screen's markup with the library's stylesheets, then the library's
// script, in headless Chromium. Uncaught errors (an element throwing while it renders) block;
// console errors, and elements the script never defined, come back as warnings.
import { buildRuntime, buildRuntimeMinified } from './runtime.js'
import { renderInBrowser } from '../../render/browser.js'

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

export async function renderHtmlScreen(code, { catalog, projectRoot = process.cwd(), waitMs, timeoutMs } = {}) {
  const startedAt = Date.now()
  const runtime = await buildRuntime(catalog, projectRoot)
  if (runtime.errors.length) return { ok: false, rendered: false, errors: runtime.errors, warnings: [], ms: Date.now() - startedAt }
  return renderInBrowser({ body: screenBody(code, PAGE_CSS + runtime.css), scripts: [runtime.js, CHECK_UNDEFINED], rootId: 'root', waitMs, timeoutMs, startedAt })
}

/** What the studio's preview frame loads: the fragment as the body, the library's script and CSS. */
export async function previewHtmlScreen(code, { catalog, projectRoot = process.cwd() } = {}) {
  const runtime = await buildRuntime(catalog, projectRoot)
  return { body: code, js: runtime.js, css: PAGE_CSS + runtime.css, errors: runtime.errors }
}

/**
 * Files for a static gallery: the library's script and stylesheets once, and each screen's
 * fragment as its frame's body. HTML always "builds", so nothing is left out.
 */
export async function galleryHtmlScreens(screens, { catalog, projectRoot = process.cwd() } = {}) {
  const runtime = await buildRuntimeMinified(catalog, projectRoot)
  return {
    assets: { 'screens.js': runtime.js, 'styles.css': PAGE_CSS + runtime.css },
    errors: runtime.errors,
    failed: {},
    htmlAttributes: '',
    body: s => s.code,
  }
}
