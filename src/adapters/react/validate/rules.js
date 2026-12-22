// Static compliance rules. Every check here reads the catalog; nothing is specific to one
// design system. Input is a single generated module (JSX or TSX source).
import { closest } from '../../../validate/closest.js'
export { closest }
import { parseCode, traverse, jsxName, literalValue, collectImports, moduleName } from '../ingest/jsx-analysis.js'

// React APIs generated screens may use. Anything else from 'react' (createElement,
// cloneElement, ...) could build UI the JSX checks never see.
const REACT_VALUES = new Set([
  'Fragment', 'useState', 'useEffect', 'useLayoutEffect', 'useMemo', 'useCallback', 'useRef', 'useReducer',
  'useId', 'useContext', 'createContext', 'useTransition', 'useDeferredValue', 'useImperativeHandle',
  'useSyncExternalStore', 'memo', 'forwardRef', 'Children', 'startTransition',
])
const REACT_TYPES = new Set([
  'ReactNode', 'ReactElement', 'FC', 'FunctionComponent', 'PropsWithChildren', 'ComponentProps',
  'ComponentPropsWithoutRef', 'ChangeEvent', 'MouseEvent', 'FormEvent', 'KeyboardEvent', 'FocusEvent',
  'Dispatch', 'SetStateAction', 'RefObject', 'MutableRefObject', 'JSX', 'Key',
])
const REACT_SOURCES = new Set(['react'])

const HEX = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i
const HEX_IN_TEXT = /(?:^|[\s(,:])(#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4}))(?![\w-])/i
const COLOR_FN = /\b(rgba?|hsla?|oklch|oklab|lab|lch|hwb|color-mix)\(/i
const UNIT_IN_TEXT = /(?:^|[^\w.#-])(-?\d*\.?\d+(?:px|rem|em|vh|vw|vmin|vmax|pt))(?![\w-])/i
const UNIT_ONLY = /^\s*(?:-?\d*\.?\d+(?:px|rem|em|vh|vw|vmin|vmax|pt)\s*)+$/i
const VAR_REF = /var\(\s*--([\w-]+)/g
// Props and data keys that hold a dimension. Raw sizes may go here when policy allows;
// spacing (gap, padding, margin) never takes raw values.
const SIZE_NAME = /(width|height|size)$/i
const CSS_TYPE = /CSSProperties|csstype|\bProperty\.\w/
// Names that read as CSS properties: never accepted as undeclared props, even on open types.
const INTERACTIVE_TAGS = new Set(['a', 'button', 'input', 'select', 'textarea', 'summary', 'details', 'label', 'form', 'option', 'dialog', 'iframe', 'video', 'audio', 'img', 'area', 'embed', 'object'])
const CSS_LIKE = /^(margin|padding|color|bg|background|border|font|display|position|top|left|right|bottom|zIndex|opacity|width|height|min[A-Z]|max[A-Z]|overflow|gap|boxShadow|lineHeight|letterSpacing|textAlign|transform)/

// Policy defaults, used when the catalog or config does not set a value.
export const POLICY_DEFAULTS = {
  escapeHatchProps: [],
  polymorphicProps: [],
  allowedHtmlElements: [],
  // Values an open polymorphic prop may take anyway: a heading level changes semantics,
  // not styling.
  polymorphicAllowedValues: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
  // Also any intrinsic element the library's own stories pass to that component's open
  // polymorphic prop (Text as="p"), except elements that change behavior (a, button, ...).
  allowStoryPolymorphicValues: true,
  // px/rem/... on props and data keys named *width, *height, *size.
  allowRawSizesOnSizeProps: true,
  // <item.icon />, <Icon /> where Icon is a variable: allowed (info); props checked by types only.
  allowDynamicComponents: true,
  // Props the library's own stories use on components whose types accept any prop.
  allowStoryPropsOnOpenTypes: true,
  // Explicit extra props per component id: { "Stack.Item": ["grow"] }.
  propOverrides: {},
}

// When raw HTML shows up, point at catalog components whose names carry the same meaning.
const HTML_HINT_WORDS = {
  a: ['link'], button: ['button'], input: ['input', 'textfield', 'field'], textarea: ['textarea'],
  select: ['select'], label: ['label'], form: ['form'], img: ['image', 'avatar'], table: ['table'],
  ul: ['list'], ol: ['list'], li: ['list', 'item'], nav: ['nav'], p: ['text'], span: ['text'],
  h1: ['heading', 'title'], h2: ['heading', 'title'], h3: ['heading', 'title'], h4: ['heading'], h5: ['heading'], h6: ['heading'],
  div: ['stack', 'box', 'layout', 'grid', 'flex', 'card'], section: ['stack', 'layout', 'section'],
  header: ['header', 'layout'], footer: ['footer', 'layout'], main: ['layout', 'page'], hr: ['divider'],
  svg: ['icon'], code: ['code'], pre: ['code'], dialog: ['dialog', 'modal'], details: ['details', 'disclosure'],
}

export function buildIndex(catalog) {
  const components = Object.values(catalog.components)
  const byPathName = new Map()
  const exportsByPath = new Map()
  const entryPaths = new Set((catalog.designSystem.entryPoints || []).map(e => e.importPath))
  const exportsOf = src => { if (!exportsByPath.has(src)) exportsByPath.set(src, new Map()); return exportsByPath.get(src) }
  for (const c of components) {
    entryPaths.add(c.importPath)
    byPathName.set(`${c.importPath}::${c.name}`, c)
    const names = c.group || c.parent ? [] : [{ name: c.exportName || c.name, importPath: c.importPath }]
    // The same component under a flat name (DialogContent for Dialog.Content).
    for (const a of c.aliases || []) { names.push(a); byPathName.set(`${a.importPath}::${a.name}`, c) }
    for (const n of names) exportsOf(n.importPath).set(n.name, { kind: 'component', comp: c })
    if (c.group) exportsOf(c.importPath).set(c.exportName, { kind: 'group', name: c.exportName })
  }
  for (const h of catalog.hooks || []) {
    exportsOf(h.importPath).set(h.name, { kind: 'hook', hook: h })
  }
  const companions = new Map(Object.entries(catalog.companions || {}).map(([name, c]) => [name, new Set(c.exports)]))
  const tokenNames = new Set((catalog.tokens || []).map(t => t.name))
  return { catalog, components, byPathName, exportsByPath, entryPaths, companions, tokenNames,
    pkgName: catalog.designSystem.name, attributeSets: catalog.attributeSets || {} }
}

function isDsSource(index, src) {
  return index.entryPaths.has(src) || src === index.pkgName || src.startsWith(index.pkgName + '/')
}

function companionOf(index, src) {
  for (const name of index.companions.keys()) if (src === name || src.startsWith(name + '/')) return name
  return null
}

function htmlHint(index, tag) {
  const words = HTML_HINT_WORDS[tag] || [tag]
  const hits = []
  for (const c of index.components) {
    if (!c.allowed || c.parent) continue
    const parts = c.name.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().split(/[\s.]+/)
    if (words.some(w => parts.includes(w))) hits.push(c.group ? c.name : c.exportName || c.name)
  }
  return [...new Set(hits)].sort((a, b) => a.length - b.length).slice(0, 4)
}

/** Possible literal values of a prop expression; `null` when it cannot be known statically. */
function valueCandidates(node, scope) {
  const vals = resolveValues(node, scope, 0)
  return vals && !vals.some(hasUnknown) ? vals : null
}

// Every value an expression can take when it only reads constants defined in this file:
// literals, ternaries, a const (`const tone = 'danger'`), a lookup in a const object
// (`STATUS[s]`, `STATUS[s].variant`), an element of a const array reached through a callback
// (`rows.map(r => r.status)`), or a call to a local function whose every return is one of
// these. null when any part depends on something else (props, state, input).
const UNKNOWN = Symbol('unknown')
const hasUnknown = v => v === UNKNOWN || (v && typeof v === 'object' && Object.values(v).some(hasUnknown))
const ITERATORS = new Set(['map', 'forEach', 'filter', 'flatMap', 'find', 'findLast', 'some', 'every', 'sort', 'toSorted'])
// Array methods whose result holds (some of) the same elements.
const SUBSET = new Set(['filter', 'slice', 'toSorted', 'toReversed', 'sort', 'reverse', 'concat'])

function resolveValues(node, scope, depth) {
  if (!node || depth > 24) return node ? null : [true] // <X disabled />
  switch (node.type) {
    case 'JSXExpressionContainer': case 'TSAsExpression': case 'TSSatisfiesExpression': case 'TSNonNullExpression': case 'ParenthesizedExpression':
      return resolveValues(node.expression, scope, depth)
    case 'ConditionalExpression': {
      const a = resolveValues(node.consequent, scope, depth + 1), b = resolveValues(node.alternate, scope, depth + 1)
      return a && b ? [...a, ...b] : null
    }
    case 'LogicalExpression': {
      if (node.operator === '&&') return null
      const a = resolveValues(node.left, scope, depth + 1), b = resolveValues(node.right, scope, depth + 1)
      return a && b ? [...a, ...b] : null
    }
    case 'ObjectExpression': case 'ArrayExpression': return [constValue(node)]
  }
  const lv = literalValue(node)
  if (lv.known) return [lv.value]
  if (node.type === 'Identifier' && node.name === 'undefined' && !scope?.getBinding('undefined')) return [undefined]
  if (!scope) return null
  if (node.type === 'Identifier') {
    const binding = scope.getBinding(node.name)
    if (!binding || !binding.constant) return null
    const bp = binding.path
    if (bp.isVariableDeclarator() && bp.node.id.type === 'Identifier' && bp.node.init) return resolveValues(bp.node.init, bp.scope, depth + 1)
    if (binding.kind === 'param') return callbackElements(binding, node.name, depth)
    return null
  }
  if (node.type === 'MemberExpression' || node.type === 'OptionalMemberExpression') {
    const bases = resolveValues(node.object, scope, depth + 1)
    if (!bases) return null
    let keys = null
    if (!node.computed && node.property.type === 'Identifier') keys = [node.property.name]
    else if (node.computed) { const k = literalValue(node.property); if (k.known) keys = [String(k.value)] }
    const out = []
    for (const b of bases) {
      if (!b || typeof b !== 'object' || b === UNKNOWN) return null
      if (keys) { for (const k of keys) { if (!(k in b)) return null; out.push(b[k]) } } else out.push(...Object.values(b))
    }
    return out
  }
  if (node.type === 'CallExpression' && node.callee.type === 'MemberExpression' && !node.callee.computed && SUBSET.has(node.callee.property.name)) {
    const arrays = resolveValues(node.callee.object, scope, depth + 1)
    if (!arrays || arrays.some(a => !Array.isArray(a))) return null
    if (node.callee.property.name !== 'concat') return arrays
    const more = node.arguments.map(a => resolveValues(a, scope, depth + 1))
    if (more.some(m => !m || m.some(a => !Array.isArray(a)))) return null
    return [[...arrays.flat(), ...more.flat().flat()]]
  }
  // useMemo(() => value, deps) is the value.
  const calleeName = node.type === 'CallExpression' && (node.callee.type === 'Identifier' ? node.callee.name : node.callee.type === 'MemberExpression' && !node.callee.computed ? node.callee.property.name : null)
  if (calleeName === 'useMemo') {
    const fn = node.arguments[0]
    return fn && fn.type === 'ArrowFunctionExpression' && fn.body.type !== 'BlockStatement' ? resolveValues(fn.body, scope, depth + 1) : null
  }
  if (node.type === 'CallExpression' && node.callee.type === 'Identifier') {
    const binding = scope.getBinding(node.callee.name)
    if (!binding || !binding.constant) return null
    let fn = binding.path
    if (fn.isVariableDeclarator()) fn = fn.get('init')
    if (!fn.node || !(fn.isFunctionDeclaration() || fn.isArrowFunctionExpression() || fn.isFunctionExpression())) return null
    if (fn.node.body.type !== 'BlockStatement') return resolveValues(fn.node.body, fn.get('body').scope, depth + 1)
    const out = []
    let failed = false
    fn.get('body').traverse({
      Function(p) { p.skip() },
      ReturnStatement(p) {
        if (failed) return
        const v = p.node.argument ? resolveValues(p.node.argument, p.scope, depth + 1) : [undefined]
        if (v) out.push(...v); else failed = true
      },
    })
    return failed || !out.length ? null : out
  }
  return null
}

// A callback parameter of rows.map(r => ...) or rows.map(({ status }) => ...) over a const array.
function callbackElements(binding, name, depth) {
  const param = binding.path
  const fn = param.parentPath
  if (!fn || !(fn.isArrowFunctionExpression() || fn.isFunctionExpression()) || fn.node.params[0] !== param.node) return null
  const call = fn.parentPath
  if (!call?.isCallExpression() || call.node.arguments[0] !== fn.node) return null
  const callee = call.node.callee
  if (callee.type !== 'MemberExpression' || callee.computed || !ITERATORS.has(callee.property.name)) return null
  const arrays = resolveValues(callee.object, call.scope, depth + 1)
  if (!arrays || arrays.some(a => !Array.isArray(a))) return null
  const elements = arrays.flat()
  if (param.node.type === 'Identifier') return elements
  if (param.node.type === 'ObjectPattern') {
    const prop = param.node.properties.find(p => p.type === 'ObjectProperty' && p.value.type === 'Identifier' && p.value.name === name && !p.computed)
    if (!prop) return null
    const key = prop.key.type === 'Identifier' ? prop.key.name : prop.key.value
    return elements.map(e => (e && typeof e === 'object' && key in e ? e[key] : UNKNOWN))
  }
  return null
}

// Like literalValue, but keeps the known parts of an object or array: { variant: 'open',
// icon: GitPullRequestIcon } becomes { variant: 'open', icon: UNKNOWN }.
function constValue(node) {
  const lv = literalValue(node)
  if (lv.known) return lv.value
  if (node?.type === 'ObjectExpression') {
    const value = {}
    for (const p of node.properties) {
      if (p.type !== 'ObjectProperty' || p.computed) return UNKNOWN
      value[p.key.type === 'Identifier' ? p.key.name : String(p.key.value)] = constValue(p.value)
    }
    return value
  }
  if (node?.type === 'ArrayExpression') return node.elements.map(e => (!e || e.type === 'SpreadElement' ? UNKNOWN : constValue(e)))
  if (node?.type === 'TSAsExpression' || node?.type === 'TSSatisfiesExpression') return constValue(node.expression)
  if (node?.type === 'Identifier' && node.name === 'undefined') return undefined
  return UNKNOWN
}

function hasChildren(el) {
  return el.children.some(ch =>
    (ch.type === 'JSXText' && ch.value.trim()) ||
    ch.type === 'JSXElement' || ch.type === 'JSXFragment' ||
    (ch.type === 'JSXExpressionContainer' && ch.expression.type !== 'JSXEmptyExpression'))
}

function localComponentName(fnPath) {
  // function Foo() {} | const Foo = () => {} | const Foo = memo(() => {}) | forwardRef(...)
  if (fnPath.isFunctionDeclaration() && fnPath.node.id && /^[A-Z]/.test(fnPath.node.id.name)) return fnPath.node.id.name
  let p = fnPath.parentPath
  while (p && p.isCallExpression()) p = p.parentPath
  if (p && p.isVariableDeclarator() && p.node.id.type === 'Identifier' && /^[A-Z]/.test(p.node.id.name)) return p.node.id.name
  if (p && p.isExportDefaultDeclaration()) return '(default export)'
  return null
}

/**
 * Run all static rules. Returns an array of violations:
 * {rule, severity: 'error'|'warning'|'info', message, line, column, component?, prop?, hint?}
 */
export function checkStatic(code, index, opts = {}) {
  const out = []
  try {
    return runStatic(code, index, opts, out)
  } catch (e) {
    // Babel's scope analysis throws on some invalid programs (duplicate declarations, ...).
    // Report it as a violation; the validator itself must never fail.
    const loc = e.loc || (e.node && e.node.loc && e.node.loc.start)
    out.push({ rule: 'syntax-error', severity: 'error', message: String(e.message).replace(/^[^:]*:\s*/, '').split('\n')[0], line: loc?.line ?? null, column: loc ? loc.column + 1 : null })
    return out
  }
}

export function resolvePolicy(catalog, override = {}) {
  const policy = { ...POLICY_DEFAULTS }
  for (const src of [catalog.policy || {}, override || {}]) for (const [k, v] of Object.entries(src)) if (v !== undefined && k in POLICY_DEFAULTS) policy[k] = v
  return policy
}

/**
 * @param {string} code
 * @param {any} index
 * @param {{ requireDefaultExport?: boolean, policy?: import('../../../types.js').Policy, computedValueLines?: any }} options
 * @param {any} out
 */
function runStatic(code, index, { requireDefaultExport = true, policy: policyOverride, computedValueLines: lineSink } = {}, out) {
  const { catalog } = index
  const policy = resolvePolicy(catalog, policyOverride)
  const polyAllowed = new Set(policy.polymorphicAllowedValues || [])
  const escape = new Set(policy.escapeHatchProps || [])
  const poly = new Set(policy.polymorphicProps || [])
  const allowedHtml = new Set(policy.allowedHtmlElements || [])
  const seen = new Set()
  const add = (v, node) => {
    const loc = node?.loc?.start
    const item = { severity: 'error', ...v, line: loc?.line ?? null, column: loc ? loc.column + 1 : null }
    const key = `${item.rule}|${item.line}|${item.column}|${item.message}`
    if (!seen.has(key)) { seen.add(key); out.push(item) }
  }

  let ast
  try { ast = parseCode(code, 'generated.tsx') } catch (e) {
    add({ rule: 'syntax-error', message: e.message.replace(/\s*\(\d+:\d+\)$/, '') }, { loc: { start: e.loc ? { line: e.loc.line, column: e.loc.column } : null } })
    return out
  }
  for (const e of ast.errors || []) {
    add({ rule: 'syntax-error', message: e.message || String(e.reasonCode) }, { loc: { start: e.loc } })
  }

  // ---- Imports ----
  const imports = collectImports(ast)
  const reactBindings = new Set() // local names bound to the react module (default / namespace)
  const flaggedLocals = new Set() // import bindings already reported; don't repeat at each use
  const computedValueLines = lineSink || [] // lines where a prop value is computed, for the type-check filter
  const experimentalSeen = new Set() // say once per component that it is experimental
  for (const stmt of ast.program.body) {
    if (stmt.type !== 'ImportDeclaration') continue
    const src = stmt.source.value
    if (stmt.importKind === 'type') continue
    if (!stmt.specifiers.length) {
      add({ rule: 'import-not-in-catalog', message: `Side-effect import '${src}' is not allowed (no CSS files or global setup).` }, stmt)
      continue
    }
    if (REACT_SOURCES.has(src)) {
      for (const s of stmt.specifiers) {
        if (s.type !== 'ImportSpecifier') { reactBindings.add(s.local.name); continue }
        if (s.importKind === 'type') continue
        const name = moduleName(s.imported)
        if (!REACT_VALUES.has(name) && !REACT_TYPES.has(name)) {
          add({ rule: 'disallowed-react-api', message: `'${name}' from react is not allowed; render UI with JSX using catalog components.` }, s)
        }
      }
      continue
    }
    if (isDsSource(index, src)) {
      const exp = index.exportsByPath.get(src)
      for (const s of stmt.specifiers) {
        if (s.type !== 'ImportSpecifier') continue // namespace/default resolved at use sites
        if (s.importKind === 'type') continue
        const name = moduleName(s.imported)
        const hit = exp?.get(name)
        if (!hit) {
          flaggedLocals.add(s.local.name)
          const elsewhere = [...index.exportsByPath.entries()].find(([, m]) => m.has(name))
          if (elsewhere) {
            add({ rule: 'import-not-in-catalog', message: `'${name}' is not in the catalog at '${src}'.`, hint: `Import it from '${elsewhere[0]}'.` }, s)
          } else if (/^[a-z]/.test(name) && !/^use[A-Z]/.test(name)) {
            add({ rule: 'import-not-in-catalog', message: `'${name}' from '${src}' is not a catalog component or hook.` }, s)
          } else {
            const sugg = closest(name, [...(exp?.keys() || [])])
            add({ rule: 'import-not-in-catalog', message: `'${name}' is not in the ${index.pkgName} catalog.`, hint: sugg.length ? `Did you mean ${sugg.join(', ')}? If nothing fits, report it as a gap.` : 'If nothing in the catalog fits, report it as a gap instead of building it.' }, s)
          }
          continue
        }
        if (hit.kind === 'component' && !hit.comp.allowed) {
          flaggedLocals.add(s.local.name)
          add({ rule: 'disallowed-component', message: disallowedReason(hit.comp), component: hit.comp.id }, s)
        }
      }
      continue
    }
    const comp = companionOf(index, src)
    if (comp) {
      const names = index.companions.get(comp)
      for (const s of stmt.specifiers) {
        if (s.type !== 'ImportSpecifier' || s.importKind === 'type') continue
        const name = moduleName(s.imported)
        if (!names.has(name)) {
          flaggedLocals.add(s.local.name)
          const sugg = closest(name, [...names])
          add({ rule: 'import-not-in-catalog', message: `'${name}' is not exported by ${comp}.`, hint: sugg.length ? `Did you mean ${sugg.join(', ')}?` : undefined }, s)
        }
      }
      continue
    }
    for (const s of stmt.specifiers) flaggedLocals.add(s.local.name)
    add({ rule: 'import-not-in-catalog', message: `Import from '${src}' is outside the catalog. Only ${index.pkgName}${index.companions.size ? `, ${[...index.companions.keys()].join(', ')}` : ''} and React hooks may be imported.` }, stmt)
  }

  // ---- Local components ----
  const localComponents = new Map() // name -> function path
  let hasDefaultExport = false
  traverse(ast, {
    Function(path) {
      const name = localComponentName(path)
      if (name) localComponents.set(name, path)
    },
    ExportDefaultDeclaration() { hasDefaultExport = true },
    ExportNamedDeclaration(path) {
      if (path.node.specifiers.some(s => moduleName(s.exported) === 'default')) hasDefaultExport = true
    },
    ImportExpression(path) { add({ rule: 'import-not-in-catalog', message: 'Dynamic import() is not allowed.' }, path.node) },
    CallExpression(path) {
      const callee = path.node.callee
      if (callee.type === 'Import') add({ rule: 'import-not-in-catalog', message: 'Dynamic import() is not allowed.' }, path.node)
      else if (callee.type === 'Identifier' && callee.name === 'require' && !path.scope.hasBinding('require')) add({ rule: 'import-not-in-catalog', message: 'require() is not allowed; use catalog imports.' }, path.node)
    },
    MemberExpression(path) {
      const { object, property, computed } = path.node
      if (object.type === 'Identifier' && reactBindings.has(object.name) && !computed && property.type === 'Identifier') {
        if (!REACT_VALUES.has(property.name) && !REACT_TYPES.has(property.name)) {
          add({ rule: 'disallowed-react-api', message: `React.${property.name} is not allowed; render UI with JSX using catalog components.` }, path.node)
        }
      }
    },
  })
  if (requireDefaultExport && !hasDefaultExport) {
    add({ rule: 'missing-default-export', message: 'The screen must be the module\'s default export.' }, { loc: { start: { line: 1, column: 0 } } })
  }

  // ---- Tag resolution ----
  const resolveTag = name => {
    if (/^[a-z]/.test(name) && !name.includes('.') && !name.includes(':')) return { kind: 'html', name }
    const [base, ...rest] = name.split('.')
    const imp = imports.get(base)
    if (imp) {
      if (REACT_SOURCES.has(imp.source)) {
        const member = imp.imported === 'default' || imp.imported === '*' ? rest.join('.') : [imp.imported, ...rest].join('.')
        return member === 'Fragment' ? { kind: 'fragment' } : { kind: 'unknown', name, why: `<${name}> is not a catalog component.` }
      }
      if (isDsSource(index, imp.source)) {
        const full = imp.imported === '*' || imp.imported === 'default' ? rest.join('.') : [imp.imported, ...rest].join('.')
        const comp = index.byPathName.get(`${imp.source}::${full}`)
        if (comp) return { kind: 'component', comp }
        // An experimental entry point may re-export something the catalog lists under a stable path.
        const anyPath = index.components.find(c => c.name === full)
        if (anyPath) return { kind: 'component', comp: anyPath }
        const parts = index.components.filter(c => c.group === full && c.allowed).map(c => c.name)
        if (parts.length) return { kind: 'unknown', name, why: `<${name}> is a group of components, not a component itself.`, hint: `Its parts: ${parts.slice(0, 12).join(', ')}.` }
        const parent = full.split('.').slice(0, -1).join('.')
        const siblings = index.components.filter(c => c.importPath === imp.source && c.name.startsWith(parent + '.') && c.name.split('.').length === full.split('.').length).map(c => c.name)
        return { kind: 'unknown', name, why: `<${name}> is not in the catalog.`, hint: siblings.length ? `Available: ${siblings.slice(0, 12).join(', ')}.` : undefined }
      }
      const comp = companionOf(index, imp.source)
      if (comp && !rest.length) return { kind: 'companion', name }
      return { kind: 'unknown', name, why: `<${name}> comes from outside the catalog.` }
    }
    if (localComponents.has(base) && !rest.length) return { kind: 'local', name }
    return { kind: 'unknown', name, why: `<${name}> is not imported from the catalog or defined in this file.` }
  }

  // ---- JSX ancestry, resolved through local components ----
  const tagCache = new Map()
  const tagOf = n => { if (!tagCache.has(n)) tagCache.set(n, resolveTag(n)); return tagCache.get(n) }
  const labelOf = node => {
    const n = jsxName(node.openingElement.name)
    const t = tagOf(n)
    return t.kind === 'component' ? t.comp.id : t.kind === 'html' ? `<${n}>` : t.kind === 'local' ? `local:${n}` : `?${n}`
  }
  const usageCache = new Map()
  // Returns a list of possible ancestor chains (nearest first), or null when the context is unknown.
  const ancestorChains = (path, depth = 0) => {
    const chain = []
    let p = path.parentPath, top = path
    while (p) {
      if (p.node.type === 'JSXElement') { chain.push(labelOf(p.node)); top = p }
      p = p.parentPath
    }
    const fn = top.getFunctionParent()
    if (!fn) return [{ labels: chain, via: [] }]
    const name = localComponentName(fn)
    if (!name) return null
    if (depth > 8) return null
    if (name === '(default export)') return [{ labels: chain, via: [] }]
    const binding = fn.parentPath.scope.getBinding(name)
    // Babel counts an export as a reference, but exporting the screen doesn't move it anywhere.
    const exported = r => r.isExportDeclaration() || r.parentPath.isExportDeclaration() || r.parentPath.isExportSpecifier()
    const asValue = (binding?.referencePaths || []).some(r => !exported(r) && !r.parentPath.isJSXOpeningElement() && !r.parentPath.isJSXClosingElement())
    if (asValue) return null // passed around as a value (renderItem={Item}): where it renders is unknown
    const uses = usagesOf(name)
    if (!uses.length) return [{ labels: chain, via: [] }] // never rendered here: it is a root (the screen itself)
    const result = []
    for (const u of uses) {
      const outer = ancestorChains(u, depth + 1)
      if (!outer) return null
      for (const o of outer) result.push({ labels: [...chain, `local:${name}`, ...o.labels], via: [`<${name}> at line ${u.node.loc?.start.line}`, ...o.via] })
    }
    return result
  }
  const usagesOf = name => {
    if (!usageCache.has(name)) {
      const list = []
      traverse(ast, { JSXElement(p) { if (jsxName(p.node.openingElement.name) === name) list.push(p) } })
      usageCache.set(name, list)
    }
    return usageCache.get(name)
  }

  // ---- JSX elements and props ----
  traverse(ast, {
    JSXElement(path) {
      const opening = path.node.openingElement
      const name = jsxName(opening.name)
      const tag = tagOf(name)
      if (tag.kind === 'html') {
        if (!allowedHtml.has(name)) {
          const hint = htmlHint(index, name)
          add({ rule: 'raw-html', message: `Raw HTML element <${name}> is not allowed.`, hint: hint.length ? `Use a catalog component such as ${hint.join(', ')}.` : 'Use a catalog component, or report a gap if none fits.' }, opening)
        }
        return
      }
      const base = name.split('.')[0]
      if (tag.kind === 'unknown') {
        if (flaggedLocals.has(base) && !name.includes('.')) return
        const binding = path.scope.getBinding(base)
        if (binding && binding.kind !== 'module' && !localComponents.has(base)) {
          const init = binding.path.isVariableDeclarator() ? binding.path.node.init : null
          if (!name.includes('.') && init && (init.type === 'StringLiteral' || init.type === 'TemplateLiteral')) {
            add({ rule: 'raw-html', message: `<${name}> renders an HTML element named by a string.`, hint: 'Use a catalog component.' }, opening)
            return
          }
          // A value built from an import that is already outside the catalog (styled.div, ...)
          // is that import in disguise.
          const tainted = init && (init.type === 'Identifier' ? flaggedLocals.has(init.name) : (() => {
            let hit = false
            binding.path.traverse({ Identifier(ip) { if (flaggedLocals.has(ip.node.name)) { hit = true; ip.stop() } } })
            return hit
          })())
          if (tainted) {
            add({ rule: 'unknown-component', message: `<${name}> is built from an import outside the catalog.`, hint: 'Use catalog components directly.' }, opening)
            return
          }
          if (policy.allowDynamicComponents) {
            add({ rule: 'dynamic-component', severity: 'info', message: `<${name}> is chosen at runtime; its props are checked by the type check only.` }, opening)
            return
          }
          add({ rule: 'unknown-component', message: `<${name}> is chosen at runtime, so it cannot be checked against the catalog.`, hint: 'Render a specific catalog component, or pass the value to a prop such as an icon prop.' }, opening)
          return
        }
        add({ rule: 'unknown-component', message: tag.why, hint: tag.hint || 'Never invent components. If the catalog lacks one, report it as a gap.' }, opening)
        return
      }
      if (tag.kind !== 'component') return // fragments, companions (icons), local components

      const comp = tag.comp
      if (!comp.allowed) { if (!flaggedLocals.has(base)) add({ rule: 'disallowed-component', message: disallowedReason(comp), component: comp.id }, opening) }
      else if (comp.status === 'experimental' && !experimentalSeen.has(comp.id) && experimentalSeen.add(comp.id)) add({ rule: 'experimental-component', severity: 'info', message: `<${name}> is experimental.`, component: comp.id }, opening)

      const own = new Map(comp.props.map(p => [p.name, p]))
      const inheritedList = comp.inheritedPropsSet ? index.attributeSets[comp.inheritedPropsSet] || [] : []
      const inherited = new Set(inheritedList)
      const given = new Set()
      let spread = false
      for (const attr of opening.attributes) {
        if (attr.type === 'JSXSpreadAttribute') {
          spread = true
          add({ rule: 'prop-spread', message: `Spreading props onto <${name}> hides them from validation; pass each prop explicitly.`, component: comp.id }, attr)
          continue
        }
        const pname = attr.name.type === 'JSXNamespacedName' ? `${attr.name.namespace.name}:${attr.name.name.name}` : attr.name.name
        given.add(pname)
        if (pname === 'key' || pname === 'ref') continue
        if (escape.has(pname)) {
          add(pname === 'style'
            ? { rule: 'inline-style', message: `Inline style on <${name}> is not allowed; use the component's props and tokens.`, component: comp.id, prop: pname }
            : { rule: 'escape-hatch-prop', message: `'${pname}' on <${name}> bypasses the design system.`, hint: 'Use the component\'s own props instead.', component: comp.id, prop: pname }, attr)
          continue
        }
        const def = own.get(pname)
        if (poly.has(pname)) {
          const cands = valueCandidates(attr.value, path.scope)
          const closed = def && def.kind === 'enum'
          const fromStories = policy.allowStoryPolymorphicValues && !closed
            ? Object.keys(comp.usage?.propValues?.[pname] || {}).filter(x => /^[a-z][a-z0-9]*$/.test(x) && !INTERACTIVE_TAGS.has(x))
            : []
          const openOk = new Set([...polyAllowed, ...fromStories])
          const ok = def && cands && cands.every(v => (closed && def.values.includes(v)) || (!closed && typeof v === 'string' && openOk.has(v)))
          if (!ok) {
            const allowed = closed ? def.values : def ? [...openOk] : []
            add({ rule: 'open-polymorphic-prop', message: `'${pname}' on <${name}> swaps the rendered element.`, hint: allowed.length ? `Allowed values: ${allowed.map(v => JSON.stringify(v)).join(', ')}.` : `Not allowed on <${name}>; pick a catalog component that renders what you need.`, component: comp.id, prop: pname }, attr)
          }
          continue
        }
        if (!def) {
          if (inherited.has(pname) || /^(aria|data)-/.test(pname)) continue
          if ((policy.propOverrides?.[comp.id] || []).includes(pname)) continue
          if (policy.allowStoryPropsOnOpenTypes && comp.openProps && comp.propsSeenInStoriesButNotInTypes?.[pname] && !CSS_LIKE.test(pname)) {
            add({ rule: 'undeclared-prop', severity: 'info', message: `'${pname}' on <${name}> is not in the published types; allowed because the library's stories use it and the types accept any prop.`, component: comp.id, prop: pname }, attr)
            continue
          }
          const sugg = closest(pname, [...own.keys()])
          add({ rule: 'unknown-prop', message: `<${name}> has no prop '${pname}'.`, hint: sugg.length ? `Did you mean ${sugg.join(', ')}?` : `Its props: ${comp.props.filter(p => !escape.has(p.name) && !(poly.has(p.name) && p.kind !== 'enum')).map(p => p.name).slice(0, 20).join(', ')}.`, component: comp.id, prop: pname }, attr)
          continue
        }
        if (def.deprecated) add({ rule: 'deprecated-prop', severity: 'warning', message: `'${pname}' on <${name}> is deprecated${typeof def.deprecated === 'string' ? `: ${def.deprecated}` : '.'}`, component: comp.id, prop: pname }, attr)
        if (attr.value?.type === 'JSXExpressionContainer' && !literalValue(attr.value).known) computedValueLines.push(attr.loc.start.line, opening.loc.start.line)
        checkValue(def, attr, name, comp, add, path.scope)
      }

      // Required props
      if (!spread) {
        for (const u of comp.usuallySet || []) {
          if (given.has(u.prop) || escape.has(u.prop) || poly.has(u.prop)) continue
          const def = comp.props.find(p => p.name === u.prop)
          add({ rule: 'usually-set-prop', severity: u.uses === u.of ? 'warning' : 'info', message: `<${name}> is given '${u.prop}' in ${u.uses === u.of ? 'all' : u.uses + ' of'} ${u.of} examples; it may not lay out or work properly without it.`, hint: def?.type ? `Type: ${def.type}.${u.prop.startsWith('aria-') ? '' : ' Leave it out only on purpose.'}` : undefined, component: comp.id, prop: u.prop }, opening)
        }
        for (const def of comp.props) {
          if (!def.required || given.has(def.name)) continue
          if (def.name === 'children' && hasChildren(path.node)) continue
          add({ rule: 'missing-required-prop', message: `<${name}> requires '${def.name}'.`, hint: def.kind === 'enum' ? `Allowed values: ${def.values.map(v => JSON.stringify(v)).join(', ')}.` : def.type ? `Type: ${def.type}.` : undefined, component: comp.id, prop: def.name }, opening)
        }
      }

      // Composition
      const rule = comp.rules
      if (rule && rule.requiresAncestor) {
        const chains = ancestorChains(path)
        const failing = chains && chains.find(ch => !ch.labels.includes(rule.requiresAncestor))
        if (failing) {
          const parentName = index.catalog.components[rule.requiresAncestor]?.name || rule.requiresAncestor
          const strong = rule.evidence === 'stories'
          add({
            rule: 'composition', severity: strong ? 'error' : 'warning',
            message: `<${name}> ${rule.evidence === 'naming' ? 'usually goes' : 'must be placed'} inside <${parentName}>${failing.via.length ? ` (rendered via ${failing.via.join(', ')})` : ''}.`,
            hint: strong ? `Every one of ${rule.observed} uses in the library's stories is inside <${parentName}>.` : rule.evidence === 'render' ? `It fails to render without it: ${rule.message}` : rule.evidence === 'naming' ? 'Inferred from the component name.' : `${rule.insideParent} of ${rule.observed} uses in stories are inside <${parentName}>.`,
            component: comp.id,
          }, opening)
        }
      }
    },
  })

  // ---- Raw values anywhere in the module: colors, units, token references ----
  traverse(ast, {
    'StringLiteral|TemplateElement'(path) {
      if (path.parentPath.isImportDeclaration() || path.parentPath.isExportDeclaration()) return
      if (path.parentPath.isObjectProperty() && path.parentPath.node.key === path.node) return
      const text = path.node.type === 'StringLiteral' ? path.node.value : path.node.value.cooked ?? ''
      if (!text) return
      // Strict in-text checks apply to a prop's own value; strings nested in data passed to a
      // prop (column headers, labels) are treated like any other data.
      let q = path.parentPath
      while (q && (q.isConditionalExpression() || q.isLogicalExpression() || q.isTemplateLiteral() || q.isJSXExpressionContainer())) q = q.parentPath
      const inAttr = !!q && q.isJSXAttribute()
      const keyName = inAttr ? q.node.name.name : q && q.isObjectProperty() && !q.node.computed ? (q.node.key.name ?? q.node.key.value) : null
      const insideEscape = !!path.findParent(p => p.isJSXAttribute() && escape.has(p.node.name.name))
      // A prop the library itself types as a CSS value (gridTemplateColumns: CSSProperties[...])
      // is part of its API, so CSS lengths are allowed there.
      let cssTyped = false
      if (inAttr && q.parentPath?.isJSXOpeningElement()) {
        const t = tagOf(jsxName(q.parentPath.node.name))
        const def = t.kind === 'component' && t.comp.props.find(d => d.name === keyName)
        cssTyped = !!def && CSS_TYPE.test(def.type || '')
      }
      const sizeSlot = !insideEscape && (cssTyped || (policy.allowRawSizesOnSizeProps && typeof keyName === 'string' && SIZE_NAME.test(keyName)))
      checkRawValue(text, inAttr, index, add, path.node, { allowUnits: sizeSlot })
    },
  })

  return out
}

function disallowedReason(comp) {
  if (comp.role === 'provider') return `<${comp.name}> is a provider; the app shell supplies it, so screens must not render it.`
  if (comp.status === 'deprecated') return `<${comp.name}> is deprecated${typeof comp.deprecatedMessage === 'string' && comp.deprecatedMessage ? `: ${comp.deprecatedMessage}` : '.'}`
  return `<${comp.name}> (${comp.status}) is excluded by this project's policy.`
}

function checkValue(def, attr, name, comp, add, scope) {
  const cands = valueCandidates(attr.value, scope)
  if (!cands) return // not statically known: left to the type check
  const bad = msg => add({ rule: 'invalid-prop-value', message: msg, component: comp.id, prop: def.name }, attr)
  // A literal spelled out in the declared type ('short' | 'long' | number) is always valid.
  const declared = v => typeof v === 'string' && def.type && (def.type.includes(`'${v}'`) || def.type.includes(`"${v}"`))
  const expand = []
  for (const v of cands) {
    if (v && typeof v === 'object' && !Array.isArray(v) && def.kind !== 'object' && def.kind !== 'other' && def.kind !== 'node') {
      if (!def.responsive) { bad(`'${def.name}' on <${name}> does not take a responsive object.`); continue }
      for (const [k, kv] of Object.entries(v)) {
        if (def.responsiveKeys && !def.responsiveKeys.includes(k)) bad(`'${def.name}' on <${name}>: '${k}' is not a breakpoint. Use ${def.responsiveKeys.join(', ')}.`)
        expand.push(kv)
      }
    } else expand.push(v)
  }
  for (const v of expand) {
    if (v === null || v === undefined || declared(v)) continue
    if (def.kind === 'enum') {
      if (typeof v === 'boolean' && (def.allowsBoolean || v === true && def.values.includes(true))) continue
      if (!def.values.includes(v)) {
        bad(`'${def.name}' on <${name}> has value ${JSON.stringify(v)}. Allowed: ${def.values.map(x => JSON.stringify(x)).join(', ')}.`)
      }
    } else if (def.kind === 'boolean') {
      if (typeof v !== 'boolean') bad(`'${def.name}' on <${name}> must be true or false, got ${JSON.stringify(v)}.`)
    } else if (def.kind === 'number') {
      if (typeof v !== 'number') bad(`'${def.name}' on <${name}> must be a number, got ${JSON.stringify(v)}.`)
    } else if (def.kind === 'function') {
      bad(`'${def.name}' on <${name}> must be a function, got ${JSON.stringify(v)}.`)
    }
  }
}

function checkRawValue(text, inAttr, index, add, node, { allowUnits = false } = {}) {
  if (COLOR_FN.test(text) || HEX.test(text.trim()) && (inAttr || /[a-f]/i.test(text)) || inAttr && HEX_IN_TEXT.test(text) && /[a-f]/i.test(text.match(HEX_IN_TEXT)[1])) {
    add({ rule: 'raw-color', message: `Raw color value ${JSON.stringify(text.length > 60 ? text.slice(0, 57) + '...' : text)}.`, hint: 'Use component props (variant, tone, status) or a color token instead.' }, node)
  }
  if (!allowUnits && (UNIT_ONLY.test(text) || inAttr && UNIT_IN_TEXT.test(text))) {
    add({ rule: 'hard-coded-size', message: `Hard-coded size ${JSON.stringify(text.length > 60 ? text.slice(0, 57) + '...' : text)}.`, hint: 'Use the component\'s spacing and size props or a token instead.' }, node)
  }
  for (const m of text.matchAll(VAR_REF)) {
    if (!index.tokenNames.has(m[1])) {
      const sugg = closest(m[1], [...index.tokenNames], 3)
      add({ rule: 'unknown-token', message: `Token '--${m[1]}' does not exist.`, hint: sugg.length ? `Did you mean ${sugg.map(s => `--${s}`).join(', ')}?` : undefined }, node)
    }
  }
}
