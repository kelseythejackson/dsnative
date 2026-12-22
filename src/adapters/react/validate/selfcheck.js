// Tests the React validator for `dsnative doctor`. The library's own type declarations say which
// screens are correct: where the compiler accepts one and the catalog's rules reject it, dsnative
// has read the library wrong. Every sample is one line of a single module, so the library's types
// are checked once, and a problem's line says which sample it belongs to.
import { buildIndex, checkStatic, resolvePolicy } from './rules.js'
import { createTypeChecker } from './typecheck.js'
import { typesModuleMap } from './index.js'
import { placeholder } from '../probes.js'
import { WRONG, MADE_UP_PROP, distinctStyleProps } from '../../../validate/selfcheck.js'

const MAX_DEPTH = 6

/**
 * checkReactValidator(catalog, options) -> { tested, rejected, accepted } or { skipped: reason }.
 * tested: components with a sample the library's types accept. rejected: [{ id, message }], correct
 * code the rules refuse. accepted: [{ prop, usedBy }], style props where a wrong value gets through.
 * @param {import('../../../types.js').Catalog} catalog
 * @param {{ projectRoot?: string, policy?: import('../../../types.js').Policy }} [options]
 */
export function checkReactValidator(catalog, { projectRoot = process.cwd(), policy } = {}) {
  if (catalog.designSystem.propSource === 'react-docgen') return { skipped: 'the library has no type declarations to compare with' }
  const usable = Object.values(catalog.components).filter(c => c.allowed)
  const effective = resolvePolicy(catalog, policy)

  const imports = new Map() // "path::name" -> { local, name, line }
  const lines = ['const Example = () => null', 'const Control = (props: { needed: string }) => null']
  const localName = c => {
    const [name, ...rest] = c.name.split('.')
    const key = `${c.importPath}::${name}`
    if (!imports.has(key)) imports.set(key, { local: `Import${imports.size}`, name, path: c.importPath })
    return { key, tag: [imports.get(key).local, ...rest].join('.') }
  }
  /** @type {(c: any, options?: { without?: string, extra?: string }, inner?: string | null, depth?: number) => { code: string, uses: string[] } | null} */
  const element = (c, { without, extra = '' } = {}, inner = null, depth = 0) => {
    const { key, tag } = localName(c)
    let children = inner
    const attrs = []
    for (const p of c.props) {
      if (!p.required || p.name === without || (p.name === 'children' && inner)) continue
      const value = placeholder(c, p)
      if (!value) return null
      if (p.name === 'children') children = `{${value.source}}`
      else attrs.push(` ${p.name}={${value.source}}`)
    }
    const own = `<${tag}${attrs.join('')}${extra}>${children || ''}</${tag}>`
    const parent = c.rules?.requiresAncestor && catalog.components[c.rules.requiresAncestor]
    const outer = parent && depth < MAX_DEPTH ? element(parent, {}, own, depth + 1) : { code: own, uses: [] }
    return outer && { code: outer.code, uses: [key, ...outer.uses] }
  }

  const samples = []
  const add = (kind, c, options, more = {}) => { const e = element(c, options); if (e) samples.push({ kind, id: c.id, ...e, ...more }) }
  for (const c of usable) {
    add('correct', c)
    for (const p of c.props) if (p.required) add('correct', c, { without: p.name })
    add('made-up', c, { extra: ` ${MADE_UP_PROP}="x"` })
  }
  const skip = new Set([...effective.escapeHatchProps, ...effective.polymorphicProps])
  for (const { component, prop, usedBy } of distinctStyleProps(usable, skip)) add('wrong', component, { without: prop.name, extra: ` ${prop.name}="${WRONG}"` }, { prop: prop.name, usedBy })

  for (const i of imports.values()) { i.line = lines.length + 1; lines.push(`import { ${i.name} as ${i.local} } from ${JSON.stringify(i.path)}`) }
  lines.push('export default [', '<Control />,')
  const control = lines.length
  for (const s of samples) { lines.push(`${s.code},`); s.line = lines.length }
  lines.push(']')
  const code = lines.join('\n')

  const byLine = list => { const m = new Map(); for (const v of list) if (v.severity === 'error' && !m.has(v.line)) m.set(v.line, v.message); return m }
  const checker = createTypeChecker({ projectRoot, moduleMap: typesModuleMap(catalog, projectRoot) })
  let types
  try { types = byLine(checker.check(code)) } finally { checker.dispose() }
  if (!types.has(control)) return { skipped: 'the type check does not work here (are @types/react installed?)' }
  const rules = byLine(checkStatic(code, buildIndex(catalog), { requireDefaultExport: false, policy }))
  if (rules.has(null)) throw new Error(`doctor's own samples do not parse: ${rules.get(null)}`)

  const readable = message => { let m = message; for (const i of [...imports.values()].reverse()) m = m.replaceAll(i.local, i.name); return m }
  const refusal = s => rules.get(s.line) ?? s.uses.map(k => rules.get(imports.get(k).line)).find(Boolean)
  const correct = samples.filter(s => s.kind === 'correct' && !types.has(s.line))
  const rejected = new Map()
  for (const s of correct) { const message = refusal(s); if (message && !rejected.has(s.id)) rejected.set(s.id, readable(message)) }
  const caught = s => rules.has(s.line) || types.has(s.line)
  return {
    tested: new Set(correct.map(s => s.id)).size,
    rejected: [...rejected].map(([id, message]) => ({ id, message })),
    accepted: [
      ...samples.filter(s => s.kind === 'wrong' && !caught(s)).map(s => ({ prop: s.prop, usedBy: s.usedBy })),
      ...samples.filter(s => s.kind === 'made-up' && !caught(s)).map(s => ({ prop: MADE_UP_PROP, usedBy: [s.id] })),
    ],
  }
}
