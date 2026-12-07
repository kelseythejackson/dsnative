// The HTML adapter: web component libraries described by a Custom Elements Manifest (built with
// Lit, Stencil or by hand). Screens are plain HTML fragments: the library's custom elements,
// native content elements around them, and the library's utility classes.
import { HTML_DEFAULTS, recognizesHtml, detectHtmlConfig } from './config.js'
import { extractHtmlCatalog } from './catalog.js'
import { createHtmlValidator } from './validate.js'

const notYet = what => () => {
  throw new Error(`${what} for web component (HTML) design systems is not built yet. The catalog and validator are; generation and rendering come next.`)
}

export default {
  name: 'html',
  label: 'Web components (HTML)',
  langs: ['html'],
  defaultLang: 'html',
  configDefaults: HTML_DEFAULTS,

  recognizes: recognizesHtml,
  detect: detectHtmlConfig,
  extractCatalog: extractHtmlCatalog,

  createValidator: createHtmlValidator,
  prompts: { buildSystemPrompt: notYet('Generation'), buildUserPrompt: notYet('Generation'), buildFeedbackPrompt: notYet('Generation') },
  render: notYet('Rendering'),
  preview: notYet('The studio preview'),
}
