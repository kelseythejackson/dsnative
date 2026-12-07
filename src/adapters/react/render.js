// React render check: bundle the screen with its providers and mount it in headless Chromium.
// React's own console errors (missing keys, invalid nesting, bad props) come back as warnings.
import { bundleScreen } from './bundle.js'
import { renderInBrowser } from '../../render/browser.js'

export async function renderReactScreen(code, { catalog, projectRoot = process.cwd(), lang = 'jsx', providers, waitMs, timeoutMs } = {}) {
  const startedAt = Date.now()
  const bundle = await bundleScreen(code, { catalog, projectRoot, lang, providers, cssMode: 'empty' })
  if (bundle.errors.length) return { ok: false, rendered: false, errors: bundle.errors, warnings: [], ms: Date.now() - startedAt }
  return renderInBrowser({ body: '<div id="root"></div>', scripts: [bundle.js], rootId: 'root', waitMs, timeoutMs, startedAt })
}
