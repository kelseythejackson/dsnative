// Shapes shared across modules, for JSDoc annotations and `npm run typecheck`. Nothing here runs.

/**
 * A catalog as `dsnative ingest` writes it (catalog.json). Only the fields read across modules
 * are spelled out; see src/catalog.js for the checks a catalog has to pass.
 * @typedef {{
 *   schemaVersion: number,
 *   designSystem: Record<string, any>,
 *   components: Record<string, any>,
 *   policy?: Record<string, any>,
 * } & Record<string, any>} Catalog
 */

/** @typedef {Record<string, any>} Policy */

/** @typedef {(message: string) => void} Log */

/**
 * Options for bundling, rendering or previewing a screen.
 * @typedef {object} ScreenOptions
 * @property {Catalog} [catalog]
 * @property {string} [projectRoot] where the design system's packages resolve from
 * @property {string} [lang] 'jsx' or 'tsx'
 * @property {string[]} [providers] components to wrap a React screen in
 * @property {string} [setup] a module whose Wrapper wraps a React screen instead, relative to projectRoot
 * @property {number} [waitMs]
 * @property {number} [timeoutMs]
 */

/**
 * What generating screens needs: the design system, the model, and how hard to try.
 * @typedef {object} PipelineOptions
 * @property {Catalog} catalog
 * @property {string} projectRoot
 * @property {Policy} [policy]
 * @property {string} [lang]
 * @property {string} [model]
 * @property {string} [effort]
 * @property {number} [maxRetries]
 * @property {boolean} [render] check that screens render (default true)
 * @property {(request: any) => Promise<any>} [callModel] stands in for the Claude API in tests
 * @property {boolean} [baseline] generate without the catalog, for comparison
 */

/**
 * @typedef {object} PromptOptions
 * @property {Policy} [policy]
 * @property {string} [lang]
 */

export {}
