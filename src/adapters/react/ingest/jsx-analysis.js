// Shared JSX analysis: walk JSX in a snippet, resolve element names to catalog components,
// and record props, nesting and off-system usage. Used for stories/docs ingestion.
import { parse } from '@babel/parser'
import _traverse from '@babel/traverse'

// CommonJS from ESM: the function is the module itself or its default, depending on the build.
const traverse = /** @type {any} */ (_traverse).default || _traverse

/**
 * The name in an import or export specifier: an Identifier, or a StringLiteral for
 * `export { x as "a-b" }`.
 * @param {any} node
 * @returns {string}
 */
export const moduleName = node => node.type === 'StringLiteral' ? node.value : node.name

export function parseCode(code, filename = 'snippet.tsx') {
  return parse(code, {
    sourceType: 'module',
    sourceFilename: filename,
    errorRecovery: true,
    plugins: ['typescript', 'jsx', 'decorators-legacy'],
  })
}

export { traverse }

/** Turn a JSXElement name node into a dotted string. */
export function jsxName(node) {
  if (!node) return null
  if (node.type === 'JSXIdentifier') return node.name
  if (node.type === 'JSXMemberExpression') return `${jsxName(node.object)}.${jsxName(node.property)}`
  if (node.type === 'JSXNamespacedName') return `${node.namespace.name}:${node.name.name}`
  return null
}

/** Statically evaluate a literal-ish expression. Returns {known, value} */
export function literalValue(node) {
  if (!node) return { known: true, value: true } // <X disabled />
  if (node.type === 'StringLiteral') return { known: true, value: node.value }
  if (node.type === 'JSXExpressionContainer') return literalValue(node.expression)
  if (node.type === 'NumericLiteral') return { known: true, value: node.value }
  if (node.type === 'BooleanLiteral') return { known: true, value: node.value }
  if (node.type === 'NullLiteral') return { known: true, value: null }
  if (node.type === 'TemplateLiteral' && node.expressions.length === 0) return { known: true, value: node.quasis.map(q => q.value.cooked).join('') }
  if (node.type === 'UnaryExpression' && node.operator === '-' && node.argument.type === 'NumericLiteral') return { known: true, value: -node.argument.value }
  if (node.type === 'TSAsExpression' || node.type === 'TSSatisfiesExpression' || node.type === 'TSNonNullExpression') return literalValue(node.expression)
  if (node.type === 'ObjectExpression') {
    const value = {}
    for (const p of node.properties) {
      if (p.type !== 'ObjectProperty' || p.computed) return { known: false }
      const key = p.key.type === 'Identifier' ? p.key.name : p.key.value
      const v = literalValue(p.value)
      if (!v.known) return { known: false }
      value[key] = v.value
    }
    return { known: true, value }
  }
  if (node.type === 'ArrayExpression') {
    const value = []
    for (const el of node.elements) { const v = literalValue(el); if (!v.known) return { known: false }; value.push(v.value) }
    return { known: true, value }
  }
  return { known: false }
}

/**
 * Collect import bindings: localName -> { source, imported } (imported = 'default' | '*' | name)
 */
export function collectImports(ast) {
  const imports = new Map()
  for (const stmt of ast.program.body) {
    if (stmt.type !== 'ImportDeclaration' || stmt.importKind === 'type') continue
    for (const s of stmt.specifiers) {
      if (s.importKind === 'type') continue
      if (s.type === 'ImportDefaultSpecifier') imports.set(s.local.name, { source: stmt.source.value, imported: 'default' })
      else if (s.type === 'ImportNamespaceSpecifier') imports.set(s.local.name, { source: stmt.source.value, imported: '*' })
      else imports.set(s.local.name, { source: stmt.source.value, imported: moduleName(s.imported) })
    }
  }
  return imports
}

/**
 * Analyze the JSX within `rootPath` (a Babel path) or a whole AST.
 * resolve(name) -> qualified catalog name | null for a JSX tag name like "ActionList.Item".
 */
export function analyzeJsx(rootPathOrAst, resolve, { escapeHatchProps = [] } = {}) {
  const elements = [] // { name, qualified, intrinsic, props: [{name, known, value, spread}], parent }
  const edges = []
  const visitor = {
    JSXElement(path) {
      const opening = path.node.openingElement
      const name = jsxName(opening.name)
      const intrinsic = /^[a-z]/.test(name) && !name.includes('.')
      const qualified = intrinsic ? null : resolve(name)
      const props = []
      for (const attr of opening.attributes) {
        if (attr.type === 'JSXSpreadAttribute') { props.push({ spread: true }); continue }
        const pname = attr.name.type === 'JSXNamespacedName' ? `${attr.name.namespace.name}:${attr.name.name.name}` : attr.name.name
        const lv = literalValue(attr.value)
        props.push({ name: pname, known: lv.known, value: lv.known ? lv.value : undefined })
      }
      // Find nearest JSX element ancestor and all component ancestors.
      const ancestors = []
      let p = path.parentPath
      while (p) {
        if (p.node.type === 'JSXElement') {
          const an = jsxName(p.node.openingElement.name)
          const aIntrinsic = /^[a-z]/.test(an) && !an.includes('.')
          ancestors.push(aIntrinsic ? `<${an}>` : (resolve(an) || `?${an}`))
        }
        p = p.parentPath
      }
      const el = { name, qualified, intrinsic, props, parent: ancestors[0] || null, ancestors, loc: opening.loc?.start }
      elements.push(el)
      if (el.parent && qualified) edges.push([el.parent, qualified])
    },
  }
  if (rootPathOrAst.type === 'File') traverse(rootPathOrAst, visitor)
  else rootPathOrAst.traverse(visitor)
  // Root JSX elements are visited by traverse() only if rootPath is above them; handle a JSXElement root.
  if (rootPathOrAst.node && rootPathOrAst.node.type === 'JSXElement') visitor.JSXElement(rootPathOrAst)

  const issues = []
  for (const el of elements) {
    if (el.intrinsic) issues.push(`raw element <${el.name}>`)
    else if (!el.qualified) issues.push(`non-catalog component <${el.name}>`)
    for (const pr of el.props) if (pr.name && escapeHatchProps.includes(pr.name)) issues.push(`escape-hatch prop ${pr.name} on <${el.name}>`)
  }
  return { elements, edges, issues: [...new Set(issues)] }
}
