// Verification only (not used by the tool): compare our extracted catalog with Primer's
// own hand-maintained docs metadata, @primer/react/generated/components.json.
import fs from 'node:fs'
import path from 'node:path'
import { workspaceDir } from '../src/names.js'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const catalog = JSON.parse(fs.readFileSync(process.argv[2] || path.join(workspaceDir(process.cwd()), 'catalog.json'), 'utf8'))
/** @type {Record<string, any>} */
const oracle = require('@primer/react/generated/components.json').components

const ours = new Map()
for (const c of Object.values(catalog.components)) ours.set(`${c.importPath}|${c.name}`, c)
const IGNORE_PROPS = new Set(['sx', 'ref', 'className', 'as', 'children', 'style'])
const lits = t => { const m = (t || '').match(/'[^']*'|"[^"]*"/g); return m && /^\s*('[^']*'|"[^"]*")(\s*\|\s*('[^']*'|"[^"]*"))*\s*$/s.test(t.replace(/\n/g, ' ')) ? m.map(x => x.slice(1, -1)).sort() : null }

let compTotal = 0, compFound = 0, propTotal = 0, propFound = 0, enumTotal = 0, enumMatch = 0, reqTotal = 0, reqMatch = 0
const missingComps = [], missingProps = [], enumDiffs = [], reqDiffs = []
for (const o of Object.values(oracle)) {
  if (o.status === 'deprecated' || o.status === 'draft') continue
  const entries = [{ name: o.name, props: o.props || [] }, ...(o.subcomponents || []).map(s => ({ name: s.name, props: s.props || [] }))]
  for (const e of entries) {
    compTotal++
    const importPath = o.importPath || '@primer/react'
    const c = ours.get(`${importPath}|${e.name}`) || [...ours.values()].find(x => x.name === e.name)
    if (!c) { missingComps.push(`${importPath} ${e.name}`); continue }
    compFound++
    const inherited = new Set(c.inheritedPropsSet ? catalog.attributeSets[c.inheritedPropsSet] : [])
    for (const p of e.props) {
      if (IGNORE_PROPS.has(p.name) || p.deprecated) continue
      propTotal++
      const mine = c.props.find(x => x.name === p.name)
      if (mine || inherited.has(p.name)) propFound++
      else { missingProps.push(`${e.name}.${p.name} (${p.type})`); continue }
      const ov = lits(p.type)
      if (ov && mine) {
        enumTotal++
        const mv = (mine.values || []).map(String).sort()
        if (JSON.stringify(ov) === JSON.stringify(mv)) enumMatch++
        else enumDiffs.push(`${e.name}.${p.name}: docs=[${ov}] types=[${mv}]`)
      }
      if (p.required && mine) { reqTotal++; if (mine.required) reqMatch++; else reqDiffs.push(`${e.name}.${p.name}`) }
    }
  }
}
const pct = (a, b) => `${a}/${b} (${(100 * a / b).toFixed(1)}%)`
console.log(`Components & subcomponents found: ${pct(compFound, compTotal)}`)
console.log(`Documented props found:          ${pct(propFound, propTotal)}`)
console.log(`Literal-union values identical:   ${pct(enumMatch, enumTotal)}`)
console.log(`Required flags agree:             ${pct(reqMatch, reqTotal)}`)
const show = (title, list) => { if (list.length) console.log(`\n${title} (${list.length}):\n  ` + list.slice(0, 60).join('\n  ')) }
show('Missing components', missingComps)
show('Missing props', missingProps)
show('Value differences', enumDiffs)
show('Required in docs, optional in types', reqDiffs)
