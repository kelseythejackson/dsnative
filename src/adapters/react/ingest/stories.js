// Extract usage examples from Storybook stories (CSF2 and CSF3) and Markdown/MDX docs.
import fs from 'node:fs'
import path from 'node:path'
import { parseCode, traverse, collectImports, analyzeJsx, literalValue, jsxName } from './jsx-analysis.js'

const MAX_EXAMPLE_CHARS = 4000

/**
 * @param {object} opts
 * @param {string[]} opts.files absolute story file paths
 * @param {(qualified:string, ctx:{file:string})=>string|null} opts.lookup map "ActionList.Item" to a component id
 * @param {(source:string)=>('ds'|'companion'|'react'|'other')} opts.classifySource
 * @param {string[]} opts.escapeHatchProps
 * @param {string} opts.baseDir for relative ids
 */
export function extractStories({ files, lookup, classifySource, escapeHatchProps = [], baseDir }) {
  const stories = []
  const errors = []
  for (const file of files) {
    let code
    try { code = fs.readFileSync(file, 'utf8') } catch { continue }
    let ast
    try { ast = parseCode(code, file) } catch (e) { errors.push(`${file}: ${e.message}`); continue }
    const rel = path.relative(baseDir, file)
    try {
      stories.push(...storiesFromFile({ file, rel, code, ast, lookup, classifySource, escapeHatchProps }))
    } catch (e) {
      errors.push(`${rel}: ${e.message}`)
    }
  }
  return { stories, errors }
}

function makeResolver(imports, lookup, classifySource, file) {
  return name => {
    const [root, ...rest] = name.split('.')
    const imp = imports.get(root)
    if (!imp) return null
    const kind = classifySource(imp.source)
    if (kind === 'companion') return `companion:${imp.source}#${imp.imported === 'default' || imp.imported === '*' ? name : [imp.imported, ...rest].join('.')}`
    if (kind !== 'ds') return null
    let qualified
    if (imp.imported === '*') qualified = rest.join('.')
    else if (imp.imported === 'default') qualified = [root, ...rest].join('.')
    else qualified = [imp.imported, ...rest].join('.')
    return lookup(qualified, { file }) || (imp.imported === 'default' ? null : null)
  }
}

function storiesFromFile({ file, rel, code, ast, lookup, classifySource, escapeHatchProps }) {
  const imports = collectImports(ast)
  const resolve = makeResolver(imports, lookup, classifySource, file)

  // File-level declarations we may need: meta default export, templates, X.args assignments.
  let meta = {}
  const topFns = new Map() // name -> function node path
  const argsAssign = new Map() // storyName -> literal args
  const exportsList = [] // { name, path }

  traverse(ast, {
    ExportDefaultDeclaration(p) {
      let decl = p.node.declaration
      if (decl.type === 'Identifier') {
        const binding = p.scope.getBinding(decl.name)
        decl = binding?.path?.node?.init || decl
      }
      while (decl && (decl.type === 'TSAsExpression' || decl.type === 'TSSatisfiesExpression')) decl = decl.expression
      if (decl && decl.type === 'ObjectExpression') {
        for (const prop of decl.properties) {
          if (prop.type !== 'ObjectProperty') continue
          const key = prop.key.name || prop.key.value
          if (key === 'title') meta.title = literalValue(prop.value).value
          if (key === 'component') meta.component = code.slice(prop.value.start, prop.value.end)
          if (key === 'args') { const lv = literalValue(prop.value); if (lv.known) meta.args = lv.value }
        }
      }
    },
    VariableDeclarator(p) {
      if (p.parentPath.parentPath?.node.type !== 'Program' && p.parentPath.parentPath?.node.type !== 'ExportNamedDeclaration') return
      const init = p.get('init')
      if (init.node && (init.node.type === 'ArrowFunctionExpression' || init.node.type === 'FunctionExpression') && p.node.id.type === 'Identifier') {
        topFns.set(p.node.id.name, init)
      }
    },
    FunctionDeclaration(p) {
      if (p.node.id && (p.parentPath.node.type === 'Program' || p.parentPath.node.type === 'ExportNamedDeclaration')) topFns.set(p.node.id.name, p)
    },
    AssignmentExpression(p) {
      const { left, right } = p.node
      if (left.type === 'MemberExpression' && left.object.type === 'Identifier' && left.property.name === 'args') {
        const lv = literalValue(right)
        if (lv.known) argsAssign.set(left.object.name, lv.value)
      }
    },
    ExportNamedDeclaration(p) {
      const decl = p.get('declaration')
      if (!decl.node) return
      if (decl.node.type === 'VariableDeclaration') {
        for (const d of decl.get('declarations')) if (d.node.id.type === 'Identifier') exportsList.push({ name: d.node.id.name, path: d.get('init'), kind: 'var' })
      } else if (decl.node.type === 'FunctionDeclaration' && decl.node.id) {
        exportsList.push({ name: decl.node.id.name, path: decl, kind: 'fn' })
      }
    },
  })

  const metaComponentId = meta.component ? resolve(meta.component) : null
  const out = []
  for (const exp of exportsList) {
    if (!exp.path?.node) continue
    let node
    let renderPath = null
    let args = { ...(meta.args || {}) }

    const unwrap = p => { while (p.node && (p.node.type === 'TSAsExpression' || p.node.type === 'TSSatisfiesExpression')) p = p.get('expression'); return p }
    let ep = unwrap(exp.path)
    node = ep.node
    if (node.type === 'ArrowFunctionExpression' || node.type === 'FunctionExpression' || node.type === 'FunctionDeclaration') {
      renderPath = ep
    } else if (node.type === 'ObjectExpression') {
      for (const propPath of ep.get('properties')) {
        const prop = propPath.node
        if (prop.type === 'ObjectMethod' && (prop.key.name === 'render')) renderPath = propPath
        if (prop.type !== 'ObjectProperty') continue
        const key = prop.key.name || prop.key.value
        if (key === 'render') renderPath = unwrap(propPath.get('value'))
        if (key === 'args') { const lv = literalValue(prop.value); if (lv.known) Object.assign(args, lv.value) }
      }
      if (renderPath && renderPath.node.type === 'Identifier') renderPath = topFns.get(renderPath.node.name) || null
    } else if (node.type === 'CallExpression' && node.callee.type === 'MemberExpression' && node.callee.property.name === 'bind' && node.callee.object.type === 'Identifier') {
      renderPath = topFns.get(node.callee.object.name) || null
    } else {
      continue // not a story (constants, helpers)
    }
    if (argsAssign.has(exp.name)) Object.assign(args, argsAssign.get(exp.name))

    let snippet
    let analysis
    if (renderPath) {
      if (!containsJsx(renderPath)) continue
      snippet = inlineArgs(code, renderPath, args)
      analysis = analyzeJsx(renderPath, resolve, { escapeHatchProps })
      if (snippet !== code.slice(renderPath.node.start, renderPath.node.end)) {
        // Args were inlined: analyze the inlined code so literal props count.
        try {
          const inlined = analyzeJsx(parseCode(`const X = ${snippet}`), resolve, { escapeHatchProps })
          if (inlined.elements.length) analysis = inlined
        } catch { /* keep template analysis */ }
      }
    } else if (meta.component && Object.keys(args).length) {
      const synthesized = synthesizeFromArgs(meta.component, args)
      snippet = synthesized
      const sub = parseCode(`const X = ${synthesized}`)
      analysis = analyzeJsx(sub, resolve, { escapeHatchProps })
    } else if (meta.component) {
      snippet = `<${meta.component} />`
      analysis = analyzeJsx(parseCode(`const X = ${snippet}`), resolve, { escapeHatchProps })
    } else continue

    // Imports used by the story that are not DS / companion / react make it off-system.
    const importIssues = []
    for (const [local, imp] of imports) {
      const kind = classifySource(imp.source)
      if (kind === 'other' && snippet.includes(local) && !/\.css$/.test(imp.source)) {
        if (new RegExp(`\\b${local}\\b`).test(snippet)) importIssues.push(`uses non-catalog import ${local} from '${imp.source}'`)
      }
    }
    const issues = [...analysis.issues, ...importIssues]
    const components = [...new Set(analysis.elements.map(e => e.qualified).filter(q => q && !q.startsWith('companion:')))]
    if (metaComponentId && !components.includes(metaComponentId) && renderPath) {
      // The story is for meta.component even when it is rendered via a spread template.
    }
    out.push({
      id: `${rel}#${exp.name}`,
      file: rel,
      title: meta.title || null,
      name: exp.name,
      metaComponent: metaComponentId,
      code: snippet.length > MAX_EXAMPLE_CHARS ? snippet.slice(0, MAX_EXAMPLE_CHARS) + '\n/* …truncated */' : snippet,
      truncated: snippet.length > MAX_EXAMPLE_CHARS,
      components,
      icons: [...new Set(analysis.elements.map(e => e.qualified).filter(q => q && q.startsWith('companion:')))],
      clean: issues.length === 0,
      issues,
      elements: analysis.elements.map(e => ({ qualified: e.qualified, name: e.name, intrinsic: e.intrinsic, props: e.props, parent: e.parent, ancestors: e.ancestors })),
      kind: /\.dev\.|stress|\.test\./.test(rel) ? 'dev' : /examples?\./.test(rel) ? 'example' : /features?\./.test(rel) ? 'feature' : 'default',
    })
  }
  return out
}

function containsJsx(p) {
  let found = false
  p.traverse({ JSXElement(q) { found = true; q.stop() }, JSXFragment(q) { found = true; q.stop() } })
  return found
}

function serializeProp(key, value) {
  if (key === 'children') return null
  if (typeof value === 'string') return `${key}=${JSON.stringify(value)}`
  if (value === true) return key
  if (value === false || value === null || value === undefined) return null
  return `${key}={${JSON.stringify(value)}}`
}

function synthesizeFromArgs(component, args) {
  const attrs = Object.entries(args).map(([k, v]) => serializeProp(k, v)).filter(Boolean)
  const children = typeof args.children === 'string' ? args.children : null
  const open = `<${component}${attrs.length ? ' ' + attrs.join(' ') : ''}`
  return children ? `${open}>${children}</${component}>` : `${open} />`
}

/** Replace `{...args}` spreads with literal props when args are statically known. */
function inlineArgs(code, renderPath, args) {
  const node = renderPath.node
  let text = code.slice(node.start, node.end)
  if (!Object.keys(args).length) return text
  const replacements = []
  // Only spreads of the story function's own args parameter carry story args.
  const param = node.params?.[0]
  if (!param || param.type !== 'Identifier') return text
  const argsName = param.name
  renderPath.traverse({
    JSXSpreadAttribute(p) {
      const arg = p.node.argument
      if (arg.type === 'Identifier' && arg.name === argsName && p.scope.getBinding(argsName)?.path.node === param) {
        const attrs = Object.entries(args).map(([k, v]) => serializeProp(k, v)).filter(Boolean).join(' ')
        const opening = p.parentPath.node
        const element = p.parentPath.parentPath.node
        if (opening.selfClosing && typeof args.children === 'string' && element.type === 'JSXElement') {
          // <X {...args} /> with args.children: rebuild the element with its text child.
          const name = code.slice(opening.name.start, opening.name.end)
          const before = code.slice(opening.start + 1 + name.length, p.node.start).trim()
          const after = code.slice(p.node.end, opening.end).replace(/\/?>\s*$/, '').trim()
          const all = [before, attrs, after].filter(Boolean).join(' ')
          replacements.push({ start: element.start - node.start, end: element.end - node.start, text: `<${name}${all ? ' ' + all : ''}>${args.children}</${name}>` })
        } else {
          replacements.push({ start: p.node.start - node.start, end: p.node.end - node.start, text: attrs })
        }
      }
    },
  })
  replacements.sort((a, b) => b.start - a.start)
  for (const r of replacements) text = text.slice(0, r.start) + r.text + text.slice(r.end)
  return text
}

/**
 * Extract ```jsx/tsx code blocks from Markdown/MDX files. Returns { docs, skipped }: docs are written
 * for people, so a block may not be a valid module (two versions of a line side by side, say).
 */
export function extractDocs({ files, lookup, classifySource, escapeHatchProps = [], baseDir }) {
  const docs = []
  const skipped = []
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8')
    const rel = path.relative(baseDir, file)
    const re = /```(jsx|tsx|js|javascript|typescript|ts)[^\n]*\n([\s\S]*?)```/g
    let m, i = 0
    while ((m = re.exec(text))) {
      const block = m[2]
      let ast
      try { ast = parseCode(block, file) } catch {
        try { ast = parseCode(`<>${block}</>`, file) } catch { continue }
      }
      const imports = collectImports(ast)
      const resolve = imports.size
        ? makeResolver(imports, lookup, classifySource, file)
        : name => lookup(name, { file }) // bare snippets: assume catalog names are in scope
      let analysis
      try { analysis = analyzeJsx(ast, resolve, { escapeHatchProps }) } catch (e) {
        skipped.push(`${rel}:${text.slice(0, m.index).split('\n').length} (${String(e.message).split('\n')[0]})`)
        continue
      }
      if (!analysis.elements.length) continue
      const components = [...new Set(analysis.elements.map(e => e.qualified).filter(q => q && !q.startsWith('companion:')))]
      docs.push({
        id: `${rel}#block${i++}`, file: rel, title: null, name: `code block ${i}`, code: block.trim(), components,
        clean: analysis.issues.length === 0, issues: analysis.issues,
        elements: analysis.elements.map(e => ({ qualified: e.qualified, name: e.name, intrinsic: e.intrinsic, props: e.props, parent: e.parent, ancestors: e.ancestors })),
        kind: 'docs',
      })
    }
  }
  return { docs, skipped }
}

export { jsxName }
