// Headless render check for a screen: the catalog's framework adapter builds the page, and
// src/render/browser.js runs it in headless Chromium. Returns
// { ok, rendered, errors, warnings, textLength, htmlLength, ms }.
import { adapterForCatalog } from '../adapters/index.js'

export { closeBrowser } from './browser.js'

export function renderHeadless(code, opts = {}) {
  return adapterForCatalog(opts.catalog).render(code, opts)
}
