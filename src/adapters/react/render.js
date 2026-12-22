// React render check: bundle the screen with its providers and mount it in headless Chromium.
// React's own console errors (missing keys, invalid nesting, bad props) come back as warnings.
import { bundleScreen } from './bundle.js'
import { ensureBrowser, probeInBrowser, renderInBrowser } from '../../render/browser.js'
import { environmentFailure } from '../../environment.js'

/**
 * @param {string} code
 * @param {import('../../types.js').ScreenOptions} [options]
 */
export async function renderReactScreen(code, { catalog, projectRoot = process.cwd(), lang = 'jsx', providers, setup, waitMs, timeoutMs } = {}) {
  const startedAt = Date.now()
  const bundle = await bundleScreen(code, { catalog, projectRoot, lang, providers, setup, cssMode: 'empty' })
  if (bundle.environment) return environmentFailure(bundle.errors, Date.now() - startedAt)
  if (bundle.errors.length) return { ok: false, rendered: false, errors: bundle.errors, warnings: [], ms: Date.now() - startedAt }
  return renderInBrowser({ body: '<div id="root"></div>', scripts: [bundle.js], rootId: 'root', waitMs, timeoutMs, startedAt })
}

/**
 * Setup problems that would fail every screen: bundles an empty screen that imports the design
 * system's main entry point, so React, the providers and the library must all resolve. A setup
 * module is also run: one that throws would fail every screen, and look like the code's fault.
 * -> [message]
 * @param {import('../../types.js').ScreenOptions} [options]
 */
export async function checkReactSetup({ catalog, projectRoot = process.cwd(), lang, providers, setup } = {}) {
  const counts = new Map()
  for (const c of Object.values(catalog.components)) if (c.allowed) counts.set(c.importPath, (counts.get(c.importPath) || 0) + 1)
  const main = [...counts].sort((a, b) => b[1] - a[1])[0]?.[0]
  const code = `${main ? `import * as lib from ${JSON.stringify(main)}\nglobalThis.__dsnativeLibrary = lib\n` : ''}export default function Screen() { globalThis.__dsnativeScreenRan = true; return null }`
  const bundle = await bundleScreen(code, { catalog, projectRoot, lang, providers, setup, cssMode: 'empty' })
  if (bundle.errors.length || !setup) return bundle.errors.map(e => e.message)
  return checkWrapper(bundle.js, setup)
}

const WRAPPER_WAIT_MS = 5000

/** Mounts the empty screen in the setup module's Wrapper: it must not throw, and must render its children. */
async function checkWrapper(js, setup) {
  await ensureBrowser() // a missing browser is reported as that, not as the module's fault
  const { result, errors } = await probeInBrowser({
    scripts: [`document.body.innerHTML = '<div id="root"></div>'`, js],
    arg: WRAPPER_WAIT_MS,
    evaluate: async waitMs => {
      const page = /** @type {any} */ (globalThis)
      const end = Date.now() + waitMs
      const failures = () => page.__dsnative?.errors || []
      while (!page.__dsnativeScreenRan && !failures().length && Date.now() < end) await new Promise(r => setTimeout(r, 20))
      // Effects run just after the first render, and may throw too.
      await new Promise(r => setTimeout(r, 100))
      return { ran: !!page.__dsnativeScreenRan, failures: failures().map(e => e.message) }
    },
  })
  const failures = [...new Set([...errors.map(e => e.message), ...(result?.failures || [])])]
  if (failures.length) return [`The setup module ${setup} failed when rendered around an empty screen: ${failures.join('; ')}`]
  if (!result?.ran) return [`The Wrapper in ${setup} did not render its children within ${WRAPPER_WAIT_MS / 1000}s. It must return them inside its providers, without waiting for the network (render checks block it).`]
  return []
}
