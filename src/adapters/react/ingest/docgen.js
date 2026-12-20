// Fallback extractor for libraries without TypeScript declarations: react-docgen over
// source files (PropTypes, Flow or inline TS types).
import fs from 'node:fs'
import path from 'node:path'
import fg from 'fast-glob'
import { parse as docgenParse, builtinResolvers } from 'react-docgen'
import { parseCode, traverse, moduleName } from './jsx-analysis.js'

function stripQuotes(v) { return typeof v === 'string' ? v.replace(/^['"`]|['"`]$/g, '') : v }

function kindFromDocgen(type) {
  if (!type) return { kind: 'other' }
  const name = type.name
  if (name === 'enum' && Array.isArray(type.value)) {
    const vals = type.value.map(v => v.value).filter(v => v != null)
    if (vals.every(v => /^['"`]/.test(v))) return { kind: 'enum', values: vals.map(stripQuotes) }
    if (vals.every(v => /^-?\d+(\.\d+)?$/.test(v))) return { kind: 'enum', values: vals.map(Number) }
    return { kind: 'other' }
  }
  if (name === 'union' && Array.isArray(type.elements)) {
    const lits = type.elements.filter(e => e.name === 'literal').map(e => stripQuotes(e.value))
    if (lits.length === type.elements.length) return { kind: 'enum', values: lits }
  }
  if (name === 'union' && Array.isArray(type.value)) {
    const inner = type.value.map(kindFromDocgen)
    if (inner.every(i => i.kind === 'enum')) return { kind: 'enum', values: inner.flatMap(i => i.values) }
    return { kind: 'other' }
  }
  const map = {
    bool: 'boolean', boolean: 'boolean', string: 'string', number: 'number', func: 'function', node: 'node', element: 'node',
    elementType: 'component', ReactNode: 'node', 'ReactReactNode': 'node', symbol: 'other', object: 'object', shape: 'object', exact: 'object',
    arrayOf: 'object', objectOf: 'object', instanceOf: 'object', any: 'other', signature: 'function', literal: 'enum',
  }
  if (name === 'literal') return { kind: 'enum', values: [stripQuotes(type.value)] }
  if (name === 'signature' && type.type === 'object') return { kind: 'object' }
  if (/ReactNode|ReactElement|JSX\.Element/.test(name || '')) return { kind: 'node' }
  if (/ComponentType|ElementType/.test(name || '')) return { kind: 'component' }
  return { kind: map[name] || 'other' }
}

function typeText(type) {
  if (!type) return 'unknown'
  if (type.raw) return type.raw.length > 240 ? type.raw.slice(0, 240) + '…' : type.raw
  if (type.name === 'enum' && Array.isArray(type.value)) return type.value.map(v => v.value).join(' | ')
  return type.name
}

/** Names exported from an entry file, following re-exports. */
function exportedNames(entryFile, seen = new Set()) {
  if (!entryFile || seen.has(entryFile) || !fs.existsSync(entryFile)) return new Set()
  seen.add(entryFile)
  const names = new Set()
  const ast = parseCode(fs.readFileSync(entryFile, 'utf8'), entryFile)
  const resolveRel = spec => {
    const base = path.resolve(path.dirname(entryFile), spec)
    for (const ext of ['', '.js', '.jsx', '.ts', '.tsx', '/index.js', '/index.jsx', '/index.ts', '/index.tsx']) {
      if (fs.existsSync(base + ext) && fs.statSync(base + ext).isFile()) return base + ext
    }
    return null
  }
  for (const stmt of ast.program.body) {
    if (stmt.type === 'ExportNamedDeclaration') {
      const decl = /** @type {any} */ (stmt.declaration)
      if (decl?.declarations) for (const d of decl.declarations) if (d.id.name) names.add(d.id.name)
      if (decl?.id) names.add(decl.id.name)
      for (const s of stmt.specifiers || []) names.add(moduleName(s.exported))
    }
    if (stmt.type === 'ExportAllDeclaration' && stmt.source.value.startsWith('.')) {
      for (const n of exportedNames(resolveRel(stmt.source.value), seen)) names.add(n)
    }
  }
  return names
}

export function extractDocgenComponents({ pkgDir, entries }) {
  const diagnostics = []
  const files = fg.sync(['**/*.{js,jsx,ts,tsx}'], {
    cwd: pkgDir, absolute: true,
    ignore: ['**/node_modules/**', '**/*.stories.*', '**/*.test.*', '**/*.spec.*', '**/__tests__/**', '**/*.d.ts', '**/dist/**', '**/build/**'],
  })
  const docs = new Map() // displayName -> doc
  const assignments = [] // [parent, member, componentName]
  for (const file of files) {
    const code = fs.readFileSync(file, 'utf8')
    try {
      const result = docgenParse(code, { filename: file, resolver: new builtinResolvers.FindAllDefinitionsResolver(), babelOptions: { babelrc: false, configFile: false } })
      for (const d of result) if (d.displayName) docs.set(d.displayName, { ...d, file })
    } catch (e) {
      if (!/No suitable component definition found/.test(e.message)) diagnostics.push(`${path.relative(pkgDir, file)}: ${e.message.split('\n')[0]}`)
    }
    // Compound components: Card.Header = CardHeader, or Object.assign(Card, { Header: CardHeader })
    try {
      const ast = parseCode(code, file)
      traverse(ast, {
        AssignmentExpression(p) {
          const { left, right } = p.node
          if (left.type === 'MemberExpression' && left.object.type === 'Identifier' && left.property.type === 'Identifier' && right.type === 'Identifier' && /^[A-Z]/.test(left.property.name)) {
            assignments.push([left.object.name, left.property.name, right.name])
          }
        },
        CallExpression(p) {
          const { callee, arguments: args } = p.node
          if (callee.type === 'MemberExpression' && callee.object.name === 'Object' && callee.property.name === 'assign' && args.length === 2 && args[0].type === 'Identifier' && args[1].type === 'ObjectExpression') {
            const declName = p.parentPath.node.type === 'VariableDeclarator' ? p.parentPath.node.id.name : args[0].name
            for (const prop of args[1].properties) {
              if (prop.type === 'ObjectProperty' && prop.value.type === 'Identifier' && /^[A-Z]/.test(prop.key.name || '')) {
                assignments.push([declName, prop.key.name, prop.value.name])
                assignments.push([args[0].name, prop.key.name, prop.value.name])
              }
            }
          }
        },
      })
    } catch { /* ignore */ }
  }

  const components = []
  for (const entry of entries) {
    const entryFile = entry.jsFile || entry.typesFile
    const names = exportedNames(entryFile)
    for (const name of names) {
      if (!/^[A-Z]/.test(name)) continue
      const doc = docs.get(name)
      if (!doc) continue
      components.push(toComponent(name, null, doc, entry))
      for (const [parent, member, compName] of assignments) {
        if (parent !== name) continue
        const sub = docs.get(compName)
        if (sub && !components.some(c => c.name === `${name}.${member}` && c.importPath === entry.importPath)) components.push(toComponent(`${name}.${member}`, name, sub, entry))
      }
    }
  }
  return { components, hooks: [], diagnostics }
}

function toComponent(name, parent, doc, entry) {
  const props = Object.entries(doc.props || {}).map(([pname, p]) => {
    const type = p.type || p.tsType || p.flowType
    const k = kindFromDocgen(type)
    const prop = { name: pname, required: !!p.required, kind: k.kind, type: typeText(type) }
    if (k.values) prop.values = k.values
    if (p.description) prop.description = p.description
    if (p.defaultValue?.value != null) prop.default = stripQuotes(p.defaultValue.value)
    if (/@deprecated/.test(p.description || '')) prop.deprecated = true
    return prop
  }).filter(p => !p.name.startsWith('_'))
  const deprecated = /@deprecated/.test(doc.description || '')
  return {
    name,
    exportName: name.split('.')[0],
    importPath: entry.importPath,
    status: deprecated ? 'deprecated' : entry.status,
    parent,
    description: (doc.description || '').replace(/@deprecated.*/s, '').trim() || undefined,
    props,
    inheritedProps: [],
  }
}
