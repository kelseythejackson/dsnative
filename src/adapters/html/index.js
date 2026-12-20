// The HTML adapter: web component libraries described by a Custom Elements Manifest (built with
// Lit, Stencil or by hand). Screens are plain HTML fragments: the library's custom elements,
// native content elements around them, and the library's utility classes.
import { HTML_DEFAULTS, HTML_CONFIG_KEYS, recognizesHtml, detectHtmlConfig } from './config.js'
import { extractHtmlCatalog } from './catalog.js'
import { createHtmlValidator } from './validate.js'
import { buildSystemPrompt, buildUserPrompt, buildFeedbackPrompt, buildBaselinePrompt } from './prompt.js'
import { renderHtmlScreen, checkHtmlSetup, previewHtmlScreen, galleryHtmlScreens } from './render.js'
import { checkRuntime } from './runtime.js'

export default {
  name: 'html',
  label: 'Web components (HTML)',
  langs: ['html'],
  defaultLang: 'html',
  configDefaults: HTML_DEFAULTS,
  configKeys: HTML_CONFIG_KEYS,
  /** Besides `target`, what a config must name before a catalog can be built. */
  requiredConfig: ['manifest'],

  recognizes: recognizesHtml,
  detect: detectHtmlConfig,
  extractCatalog: extractHtmlCatalog,
  /** After ingest: does the library's script define every element its manifest lists? */
  checkRuntime,

  createValidator: createHtmlValidator,
  prompts: { buildSystemPrompt, buildUserPrompt, buildFeedbackPrompt, buildBaselinePrompt },
  render: renderHtmlScreen,
  /** Setup problems to report before any model call. */
  checkSetup: checkHtmlSetup,
  preview: previewHtmlScreen,
  gallery: galleryHtmlScreens,
  /** Console errors while rendering: from the elements, not a framework. Not worth a retry. */
  renderWarning: { rule: 'browser-warning', label: 'The browser console reported while rendering', retry: false },
}
