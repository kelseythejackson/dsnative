// Framework adapters. Each one supplies the framework-specific parts of dsnative: config detection
// and policy defaults, catalog extraction, the validator, the prompt text, the render check and
// the studio preview. Catalogs and configs record their framework; one without is React, the
// only framework dsnative supported before adapters existed.
import react from './react/index.js'
import html from './html/index.js'

// Checked in order by detectAdapter; React recognizes everything, so it goes last.
const ADAPTERS = [html, react]
const BY_NAME = new Map(ADAPTERS.map(a => [a.name, a]))

export function getAdapter(name = 'react') {
  const adapter = BY_NAME.get(name)
  if (!adapter) throw new Error(`Unknown framework '${name}'. Known: ${[...BY_NAME.keys()].join(', ')}.`)
  return adapter
}

export const adapterForConfig = config => getAdapter(config?.framework || 'react')
export const adapterForCatalog = catalog => getAdapter(catalog?.designSystem?.framework || 'react')

/** The first adapter that recognizes a target (a package name, package directory or repo). */
export function detectAdapter(target, projectRoot) {
  return ADAPTERS.find(a => a.recognizes(target, projectRoot))
}

export function listAdapters() {
  return ADAPTERS.map(a => ({ name: a.name, label: a.label, langs: a.langs }))
}
