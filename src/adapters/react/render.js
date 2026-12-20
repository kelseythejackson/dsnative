// React render check: bundle the screen with its providers and mount it in headless Chromium.
// React's own console errors (missing keys, invalid nesting, bad props) come back as warnings.
import { bundleScreen } from './bundle.js'
import { renderInBrowser } from '../../render/browser.js'
import { environmentFailure } from '../../environment.js'

/**
 * @param {string} code
 * @param {import('../../types.js').ScreenOptions} [options]
 */
export async function renderReactScreen(code, { catalog, projectRoot = process.cwd(), lang = 'jsx', providers, waitMs, timeoutMs } = {}) {
  const startedAt = Date.now()
  const bundle = await bundleScreen(code, { catalog, projectRoot, lang, providers, cssMode: 'empty' })
  if (bundle.environment) return environmentFailure(bundle.errors, Date.now() - startedAt)
  if (bundle.errors.length) return { ok: false, rendered: false, errors: bundle.errors, warnings: [], ms: Date.now() - startedAt }
  return renderInBrowser({ body: '<div id="root"></div>', scripts: [bundle.js], rootId: 'root', waitMs, timeoutMs, startedAt })
}

/**
 * Setup problems that would fail every screen: bundles an empty screen that imports the design
 * system's main entry point, so React, the providers and the library must all resolve.
 * -> [message]
 * @param {import('../../types.js').ScreenOptions} [options]
 */
export async function checkReactSetup({ catalog, projectRoot = process.cwd(), lang, providers } = {}) {
  const counts = new Map()
  for (const c of Object.values(catalog.components)) if (c.allowed) counts.set(c.importPath, (counts.get(c.importPath) || 0) + 1)
  const main = [...counts].sort((a, b) => b[1] - a[1])[0]?.[0]
  const code = `${main ? `import * as lib from ${JSON.stringify(main)}\nglobalThis.__dsnativeLibrary = lib\n` : ''}export default function Screen() { return null }`
  const bundle = await bundleScreen(code, { catalog, projectRoot, lang, providers, cssMode: 'empty' })
  return bundle.errors.map(e => e.message)
}
