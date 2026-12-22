// One small render per component for `dsnative doctor`: the component with only its required
// props, inside the parent the catalog says it needs. Values come from the library's own
// stories where they are plain literals, and are placeholders otherwise.
import { bundleScreen } from './bundle.js'
import { runProbes } from '../../render/probe.js'

const MAX_DEPTH = 6
const OPEN = /^(is|default)?-?(open|visible|show|shown)$/i

/** The literal the library's stories pass most often, as text, or undefined. */
function commonValue(c, name, accept = _ => true) {
  return Object.entries(c.usage?.propValues?.[name] || {}).filter(([v]) => accept(v)).sort((a, b) => b[1] - a[1])[0]?.[0]
}

/**
 * Source text for a required prop's value: { source, guess } where `guess` means the component
 * may rightly reject it, or null when no sensible value can be made up.
 */
export function placeholder(c, p) {
  const type = p.type || ''
  switch (p.kind) {
    case 'enum': {
      const common = commonValue(c, p.name, v => p.values.some(x => String(x) === v))
      return { source: JSON.stringify(common === undefined ? p.values[0] : p.values.find(x => String(x) === common)) }
    }
    case 'string': return { source: JSON.stringify(commonValue(c, p.name) ?? p.values?.[0] ?? 'Example') }
    case 'number': { const n = Number(commonValue(c, p.name) ?? p.values?.[0] ?? 1); return { source: String(Number.isFinite(n) ? n : 1) } }
    case 'boolean': return { source: String(OPEN.test(p.name)) }
    case 'node': return { source: /ReactElement|JSX\.Element/.test(type) ? '<Example />' : '"Example"' }
    case 'component': return { source: 'Example' }
    case 'function': return { source: '() => null', guess: !/^on[A-Z]/.test(p.name) }
  }
  if (/\|\s*undefined\b/.test(type)) return { source: 'undefined', guess: true }
  if (/\|\s*null\b/.test(type) && !/Ref(Object)?</.test(type)) return { source: 'null', guess: true }
  if (/\bRef(Object)?</.test(type)) return { source: '{ current: null }', guess: true }
  if (/\[\]$|^(readonly\s+)?(Readonly)?Array</.test(type)) return { source: '[]', guess: true }
  return null
}

/** probeSource(component, catalog, moduleOf) -> { source, guesses } or { skipped: reason }. */
export function probeSource(c, catalog, moduleOf, child = null, depth = 0) {
  const props = []
  const guesses = []
  const needs = []
  let children = child
  for (const p of c.props) {
    if (!p.required || (p.name === 'children' && child)) continue
    const value = placeholder(c, p)
    if (!value) { needs.push(`${p.name} (${(p.type || p.kind).slice(0, 60)})`); continue }
    if (value.guess) guesses.push(p.name)
    if (p.name === 'children') children = value.source
    else props.push(`${JSON.stringify(p.name)}: ${value.source}`)
  }
  if (needs.length) return { skipped: `needs a real value for ${child ? `its parent <${c.name}>'s ` : ''}${needs.join(', ')}` }
  const access = moduleOf(c.importPath) + c.name.split('.').map(part => `?.[${JSON.stringify(part)}]`).join('')
  const source = `el(${access}, ${JSON.stringify(c.name)}, { ${props.join(', ')} }${children ? `, ${children}` : ''})`
  const parent = c.rules?.requiresAncestor && catalog.components[c.rules.requiresAncestor]
  if (!parent || depth >= MAX_DEPTH) return { source, guesses }
  const outer = probeSource(parent, catalog, moduleOf, source, depth + 1)
  return outer.skipped ? outer : { source: outer.source, guesses: [...guesses, ...outer.guesses] }
}

function moduleSource(probes, modules) {
  return `import { createElement } from 'react'
${[...modules].map(([src, name]) => `import * as ${name} from ${JSON.stringify(src)}`).join('\n')}
const Example = () => <span>Example</span>
const el = (C, name, props, ...children) => {
  if (!C) throw new Error('The types declare ' + name + ', but the package does not export it when the code runs.')
  return createElement(C, props, ...children)
}
export default {
${probes.map(p => `  ${JSON.stringify(p.id)}: () => ${p.source},`).join('\n')}
}`
}

/**
 * Render each entry on its own: { id, importPath, make(moduleOf) -> { source, guesses } }.
 * -> Map(id -> { status: 'rendered' | 'empty' | 'failed' | 'unbundled', message?, guesses }).
 * @param {{ id: string, importPath: string, make: (moduleOf: (src: string) => string) => any }[]} entries
 * @param {{ catalog: import('../../types.js').Catalog, projectRoot?: string, providers?: string[], setup?: string, retryFailed?: boolean }} options
 */
async function renderEach(entries, { catalog, projectRoot, providers, setup, retryFailed }) {
  const results = new Map()
  const bundle = async list => {
    const modules = new Map()
    const moduleOf = src => { if (!modules.has(src)) modules.set(src, `M${modules.size}`); return modules.get(src) }
    const probes = list.map(e => ({ id: e.id, ...e.make(moduleOf) }))
    const b = await bundleScreen(moduleSource(probes, modules), { catalog, projectRoot, providers, setup, cssMode: 'empty', probes: true })
    return { ...b, probes }
  }
  const run = async b => {
    const done = await runProbes({ ids: b.probes.map(p => p.id), scripts: [b.js], retryFailed })
    for (const p of b.probes) results.set(p.id, { ...done.get(p.id), guesses: p.guesses })
  }
  // Everything in one bundle; if an entry point doesn't bundle, each on its own, so only its
  // components are lost.
  const byPath = new Map()
  for (const e of entries) byPath.set(e.importPath, [...(byPath.get(e.importPath) || []), e])
  const all = [...byPath.values()]
  if (!all.length) return results
  const whole = await bundle(all.flat())
  if (!whole.errors.length) { await run(whole); return results }
  for (const list of all) {
    const b = all.length > 1 ? await bundle(list) : whole
    if (!b.errors.length) await run(b)
    else for (const e of list) results.set(e.id, { status: 'unbundled', message: `${e.importPath} does not bundle: ${b.errors[0].message}`, guesses: [] })
  }
  return results
}

/**
 * probeReactComponents(catalog, options) -> [{ id, status, message? }], one per usable component.
 * 'untested' means no fair test was possible: a value nobody can make up, or a throw that the
 * placeholder data may have caused.
 * @param {import('../../types.js').Catalog} catalog
 * @param {import('../../types.js').ScreenOptions} [options]
 */
export async function probeReactComponents(catalog, { projectRoot = process.cwd(), providers, setup } = {}) {
  const usable = Object.values(catalog.components).filter(c => c.allowed)
  const results = new Map()
  const entries = []
  for (const c of usable) {
    const make = moduleOf => probeSource(c, catalog, moduleOf)
    const { skipped } = make(() => 'M0')
    if (skipped) results.set(c.id, { status: 'untested', message: skipped })
    else entries.push({ id: c.id, importPath: c.importPath, make })
  }
  for (const [id, { guesses, ...r }] of await renderEach(entries, { catalog, projectRoot, providers, setup })) {
    results.set(id, r.status === 'unbundled' ? { ...r, status: 'failed' }
      : r.status === 'failed' && guesses.length ? { status: 'untested', message: `threw with placeholder data for ${guesses.join(', ')}: ${r.message}` } : r)
  }
  // A part that fails inside a parent that fails too says nothing about the part.
  for (const c of usable) {
    const parent = c.rules?.requiresAncestor
    if (results.get(c.id)?.status === 'failed' && ['failed', 'untested'].includes(results.get(parent)?.status)) results.set(c.id, { status: 'untested', message: `its parent <${catalog.components[parent].name}> does not render on its own` })
  }
  return usable.map(c => ({ id: c.id, ...results.get(c.id) }))
}

/**
 * Does a part need the parent its name suggests? Renders each on its own and inside that parent.
 * checkReactNesting(catalog, ids, options) -> Map(id -> { needed: boolean | null, message? }), or
 * { skipped: reason }. null: it can't tell. A part that shows nothing on its own may still need
 * its parent (a table's column), so only one that renders is known not to.
 * @param {import('../../types.js').Catalog} catalog
 * @param {string[]} ids
 * @param {import('../../types.js').ScreenOptions} [options]
 */
export async function checkReactNesting(catalog, ids, { projectRoot = process.cwd(), providers, setup } = {}) {
  // Each pair sits side by side on one page. Whatever an earlier component broke there breaks
  // both, which reads as "can't tell", so failures need no second try.
  const NO_PARENTS = { components: {} }
  const entries = ids.flatMap(id => {
    const c = catalog.components[id]
    return [['alone', NO_PARENTS], ['inside', catalog]].map(([where, within]) => ({ id: `${where} ${id}`, importPath: c.importPath, make: moduleOf => probeSource(c, within, moduleOf) }))
  }).filter(e => !e.make(() => 'M0').skipped)
  let rendered
  try { rendered = await renderEach(entries, { catalog, projectRoot, providers, setup, retryFailed: false }) } catch (e) {
    if (e.name !== 'EnvironmentError') throw e
    return { skipped: e.message.split('\n')[0] }
  }
  const unbundled = [...rendered.values()].filter(r => r.status === 'unbundled')
  if (rendered.size && unbundled.length === rendered.size) return { skipped: unbundled[0].message }
  return new Map(ids.map(id => {
    const alone = rendered.get(`alone ${id}`), inside = rendered.get(`inside ${id}`)
    if (alone?.status === 'rendered') return [id, { needed: false }]
    if (alone?.status === 'failed' && inside?.status === 'rendered') return [id, { needed: true, message: alone.message }]
    return [id, { needed: null }]
  }))
}
