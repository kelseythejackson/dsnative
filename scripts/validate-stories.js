// Verification only: run the validator over the library's own stories.
// Stories ingestion marked fully on-system should pass the static rules (false-positive check);
// stories it marked off-system should fail them (recall check).
// Each story becomes a module: imports synthesized from the components it uses + default export.
import fs from 'node:fs'
import path from 'node:path'
import { detectConfig } from '../src/config.js'
import { buildCatalog } from '../src/ingest/index.js'
import { extractStories } from '../src/adapters/react/ingest/stories.js'
import { createValidator } from '../src/validate/index.js'
import fg from 'fast-glob'
import { workspaceDir } from '../src/names.js'

const root = process.cwd()
const target = process.argv[2] || 'vendor/primer-react/packages/react'
const typeCheck = process.argv.includes('--types')
const { config } = detectConfig(target, root)
const catalog = await buildCatalog(config, { projectRoot: root })
const v = createValidator({ catalog, projectRoot: root, typecheck: typeCheck })

// Re-extract every story (the catalog keeps only the picked examples).
const comps = Object.values(catalog.components)
const byName = new Map()
for (const c of comps) { if (!byName.has(c.name)) byName.set(c.name, []); byName.get(c.name).push(c) }
const lookup = name => { const l = byName.get(name); return l ? (l.find(c => c.status === 'stable') || l[0]).id : null }
const pkg = catalog.designSystem.name
const classifySource = s => s === 'react' ? 'react' : s === pkg || s.startsWith(pkg + '/') || s.startsWith('.') ? 'ds' : Object.keys(catalog.companions).some(c => s.startsWith(c)) ? 'companion' : 'other'
const files = fg.sync(config.stories, { absolute: true, ignore: ['**/node_modules/**'] })
const { stories } = extractStories({ files, lookup, classifySource, escapeHatchProps: catalog.policy.escapeHatchProps, baseDir: path.resolve(root, target) })

const companionOf = Object.fromEntries(Object.entries(catalog.companions).flatMap(([p, c]) => c.exports.map(e => [e, p])))
function toModule(story) {
  const byPath = new Map()
  const taken = new Set()
  for (const id of story.components) {
    const c = catalog.components[id]; if (!c) continue
    const top = c.name.split('.')[0]
    if (taken.has(top)) continue
    taken.add(top)
    if (!byPath.has(c.importPath)) byPath.set(c.importPath, new Set())
    byPath.get(c.importPath).add(top)
  }
  for (const icon of story.icons || []) { const p = companionOf[icon]; if (p) { if (!byPath.has(p)) byPath.set(p, new Set()); byPath.get(p).add(icon) } }
  const imports = [...byPath].map(([p, names]) => `import { ${[...names].join(', ')} } from '${p}'`).join('\n')
  return `import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react'\n${imports}\nexport default ${story.code}\n`
}

const rows = { clean: { n: 0, pass: 0, fails: {} }, dirty: { n: 0, flagged: 0, missed: [] } }
const failures = []
for (const s of stories) {
  if (s.kind === 'dev' || s.truncated) continue
  const r = v.validate(toModule(s), { lang: 'tsx' }) // stories are TypeScript
  // Undefined local data (args, helpers defined elsewhere in the story file) is expected here.
  const errs = r.violations.filter(x => x.severity === 'error' && !(x.rule === 'unknown-component' && /not imported from the catalog or defined/.test(x.message)))
    // Story fragments reference args and data defined elsewhere in their file.
    .filter(x => !(x.rule === 'type-error' && [2304, 2552, 2448, 2454, 18004, 2582].includes(x.code)))
  if (s.clean) {
    rows.clean.n++
    if (!errs.length) rows.clean.pass++
    else { for (const e of errs) rows.clean.fails[e.rule] = (rows.clean.fails[e.rule] || 0) + 1; failures.push({ id: s.id, errs: errs.map(e => `${e.rule}: ${e.message}`) }) }
  } else {
    rows.dirty.n++
    if (errs.length) rows.dirty.flagged++
    else rows.dirty.missed.push({ id: s.id, issues: s.issues })
  }
}
v.dispose()
console.log(`On-system stories: ${rows.clean.pass}/${rows.clean.n} pass (${(100 * rows.clean.pass / rows.clean.n).toFixed(1)}%)`)
console.log('  failures by rule:', rows.clean.fails)
console.log(`Off-system stories: ${rows.dirty.flagged}/${rows.dirty.n} flagged (${(100 * rows.dirty.flagged / rows.dirty.n).toFixed(1)}%)`)
const out = path.join(workspaceDir(root), 'story-validation.json')
fs.writeFileSync(out, JSON.stringify({ rows, failures, missed: rows.dirty.missed }, null, 2))
console.log(`Details: ${path.relative(root, out)}`)
