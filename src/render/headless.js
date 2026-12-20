// Headless render check for a screen: the catalog's framework adapter builds the page, and
// src/render/browser.js runs it in headless Chromium. Returns
// { ok, rendered, errors, warnings, textLength, htmlLength, ms }, plus `environment: true` when
// a setup problem kept the screen from being checked.
import { adapterForCatalog } from '../adapters/index.js'
import { EnvironmentError } from '../environment.js'
import { ensureBrowser } from './browser.js'

export { closeBrowser } from './browser.js'

export function renderHeadless(code, opts = {}) {
  return adapterForCatalog(opts.catalog).render(code, opts)
}

/**
 * Make sure a render check can run at all: the design system bundles and headless Chromium
 * starts. Throws an EnvironmentError saying what to fix. Run before paying for a model call.
 */
export async function checkRenderSetup(opts = {}) {
  const problems = await adapterForCatalog(opts.catalog).checkSetup(opts)
  if (problems.length) throw new EnvironmentError(problems.join('\n'))
  await ensureBrowser()
}
