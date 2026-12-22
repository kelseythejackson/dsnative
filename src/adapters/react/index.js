// The React adapter: everything dsnative does that depends on the design system being a React
// library. The shared core (catalog builder, generation loop, studio, eval) calls only these.
import { REACT_DEFAULTS, REACT_CONFIG_KEYS, detectReactConfig } from './config.js'
import { extractReactCatalog } from './catalog.js'
import { createValidator } from './validate/index.js'
import { checkReactValidator } from './validate/selfcheck.js'
import { buildSystemPrompt, buildUserPrompt, buildFeedbackPrompt } from './prompt.js'
import { buildBaselinePrompt } from './baseline.js'
import { bundleScreen, bundleScreenSet } from './bundle.js'
import { renderReactScreen, checkReactSetup } from './render.js'
import { probeReactComponents, checkReactNesting } from './probes.js'

export default {
  name: 'react',
  label: 'React',
  langs: ['jsx', 'tsx'],
  defaultLang: 'jsx',
  configDefaults: REACT_DEFAULTS,
  configKeys: REACT_CONFIG_KEYS,

  /** React is the fallback: it claims any target no other adapter recognized. */
  recognizes: () => true,
  detect: detectReactConfig,

  extractCatalog: extractReactCatalog,
  /** After ingest: do parts need the parents their names suggest? */
  checkNesting: checkReactNesting,
  createValidator,
  prompts: { buildSystemPrompt, buildUserPrompt, buildFeedbackPrompt, buildBaselinePrompt },
  render: renderReactScreen,
  /** Setup problems to report before any model call. */
  checkSetup: checkReactSetup,
  /** Renders every component on its own, for `dsnative doctor`. */
  probeComponents: probeReactComponents,
  /** Tries the validator on screens whose answer is known, for `dsnative doctor`. */
  checkValidator: checkReactValidator,
  /** React's console errors while rendering (bad nesting, missing keys): warnings worth a retry. */
  renderWarning: { rule: 'react-warning', label: 'React reported while rendering', retry: true },

  /**
   * What the studio's preview frame loads: body markup, one script and the bundled CSS.
   * @param {string} code
   * @param {import('../../types.js').ScreenOptions} [options]
   */
  async preview(code, { catalog, projectRoot, lang, providers, setup } = {}) {
    const b = await bundleScreen(code, { catalog, projectRoot, lang, providers, setup })
    return { body: '<div id="root"></div>', js: b.js, css: b.css, errors: b.errors }
  },

  /**
   * Files for a static gallery: one script with every screen (the library once) and its CSS.
   * @param {any[]} screens
   * @param {import('../../types.js').ScreenOptions} [options]
   */
  async gallery(screens, { catalog, projectRoot, providers, setup } = {}) {
    const b = await bundleScreenSet(screens, { catalog, projectRoot, providers, setup })
    return {
      assets: { 'screens.js': b.js, 'styles.css': b.css },
      errors: b.errors,
      inputs: b.inputs,
      failed: b.failed,
      // Primer and similar systems pick their theme from these.
      htmlAttributes: 'data-color-mode="light" data-light-theme="light"',
      body: () => '<div id="root"></div>',
    }
  },
}
