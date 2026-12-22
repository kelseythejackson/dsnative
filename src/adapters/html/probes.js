// One small render per element for `dsnative doctor`: the element with no attributes, sample
// text if it has a default slot, inside the parent the catalog says it needs.
import { buildRuntime } from './runtime.js'
import { runProbes } from '../../render/probe.js'

const MAX_DEPTH = 6

export function probeMarkup(c, catalog, inner = null, depth = 0) {
  const slot = Object.entries(c.usage?.propValues?.slot || {}).sort((a, b) => b[1] - a[1])[0]?.[0]
  const parent = c.rules?.requiresAncestor && catalog.components[c.rules.requiresAncestor]
  const text = inner ?? ((c.slots || []).some(s => !s.name) ? 'Example' : '')
  const html = `<${c.tag}${parent && /^[\w-]+$/.test(slot || '') ? ` slot="${slot}"` : ''}>${text}</${c.tag}>`
  return parent && depth < MAX_DEPTH ? probeMarkup(parent, catalog, html, depth + 1) : html
}

// An element has rendered when it has content of its own: something other than styles in its
// shadow root, or children it added itself. A closed shadow root shows only as a box on the page.
const MOUNT = markup => `window.__dsnativeProbe = { mount(id, host) {
  const markup = ${JSON.stringify(markup).replace(/</g, '\\u003c')}
  if (!customElements.get(id)) throw new Error('The design system\\'s script never defines <' + id + '>.')
  host.innerHTML = markup[id]
  this.before = host.innerHTML
  return () => { host.innerHTML = '' }
}, shown(id, host) {
  const el = host.querySelector(id)
  if (!el) return host.innerHTML.length > 0
  const inShadow = [...(el.shadowRoot?.children || [])].some(n => n.localName !== 'style' && n.localName !== 'link')
  const box = el.getBoundingClientRect()
  return inShadow || host.innerHTML !== this.before || box.width * box.height > 0
} }`

/**
 * probeHtmlComponents(catalog, options) -> [{ id, status, message? }], one per usable element.
 * @param {import('../../types.js').Catalog} catalog
 * @param {import('../../types.js').ScreenOptions} [options]
 */
export async function probeHtmlComponents(catalog, { projectRoot = process.cwd() } = {}) {
  const usable = Object.values(catalog.components).filter(c => c.allowed)
  const runtime = await buildRuntime(catalog, projectRoot)
  if (runtime.errors.length) return usable.map(c => ({ id: c.id, status: 'failed', message: runtime.errors[0].message }))
  const markup = Object.fromEntries(usable.map(c => [c.id, probeMarkup(c, catalog)]))
  const results = await runProbes({ ids: usable.map(c => c.id), scripts: [runtime.js, MOUNT(markup)] })
  return usable.map(c => ({ id: c.id, ...results.get(c.id) }))
}
