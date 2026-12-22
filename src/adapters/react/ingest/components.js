// Extract components, subcomponents, hooks and prop types from a design system's
// TypeScript declarations using the TypeScript compiler. Nothing here knows about any
// particular library: components are found by asking the type checker whether an
// export is a valid JSX element constructor, and props come from React.ComponentProps.
import path from 'node:path'
import ts from 'typescript'

const NON_COMPONENT_MEMBERS = new Set(['Provider', 'Consumer', 'displayName', 'propTypes', 'defaultProps', 'contextType', 'prototype', '$$typeof'])
const INHERITED_DECL = /[\\/]node_modules[\\/](@types[\\/](react|react-dom|prop-types)|typescript[\\/]lib|csstype)[\\/]|[\\/]typescript[\\/]lib[\\/]/
const NODE_ALIASES = new Set(['ReactNode', 'ReactElement', 'ReactChild', 'ReactFragment', 'ReactPortal', 'Element', 'JSX.Element', 'ReactNodeLike'])
const COMPONENT_ALIASES = new Set(['ElementType', 'ComponentType', 'FC', 'FunctionComponent', 'ComponentClass', 'JSXElementConstructor', 'ExoticComponent', 'ForwardRefExoticComponent', 'MemoExoticComponent', 'Icon'])
const MAX_TYPE_TEXT = 240

function compilerOptions() {
  return {
    jsx: ts.JsxEmit.ReactJSX,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    target: ts.ScriptTarget.ES2022,
    allowJs: true,
    skipLibCheck: true,
    noEmit: true,
    strict: true,
    esModuleInterop: true,
    allowSyntheticDefaultImports: true,
    resolveJsonModule: true,
  }
}

function createProgram(rootFiles, virtualFiles = {}, oldProgram) {
  const options = compilerOptions()
  const host = ts.createCompilerHost(options, true)
  const origGetSourceFile = host.getSourceFile.bind(host)
  const origFileExists = host.fileExists.bind(host)
  const origReadFile = host.readFile.bind(host)
  host.getSourceFile = (fileName, lang, onError, shouldCreate) => {
    if (virtualFiles[fileName] != null) return ts.createSourceFile(fileName, virtualFiles[fileName], lang, true, ts.ScriptKind.TSX)
    return origGetSourceFile(fileName, lang, onError, shouldCreate)
  }
  host.fileExists = f => virtualFiles[f] != null || origFileExists(f)
  host.readFile = f => (virtualFiles[f] != null ? virtualFiles[f] : origReadFile(f))
  return ts.createProgram({ rootNames: [...rootFiles, ...Object.keys(virtualFiles)], options, host, oldProgram })
}

function moduleSpecifierFor(file) {
  // Absolute import of a declaration or source file, without its extension.
  return file.replace(/\\/g, '/').replace(/(\.d)?\.[cm]?[jt]sx?$/, '')
}

function isUpper(name) { return /^[A-Z]/.test(name) }

function resolveAlias(checker, sym) {
  return sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym
}

function docOf(checker, sym) {
  if (!sym) return { description: '', tags: {} }
  const description = ts.displayPartsToString(sym.getDocumentationComment(checker)).trim()
  const tags = {}
  for (const t of sym.getJsDocTags(checker)) tags[t.name] = ts.displayPartsToString(t.text || []).trim() || true
  return { description, tags }
}

/** Collect exported value names per entry point, with nested uppercase members as candidate subcomponents. */
function collectCandidates(program, entries) {
  const checker = program.getTypeChecker()
  const out = []
  for (const entry of entries) {
    const file = entry.typesFile || entry.jsFile
    const sf = file && program.getSourceFile(file)
    if (!sf) { out.push({ entry, exports: [] }); continue }
    const modSym = checker.getSymbolAtLocation(sf)
    if (!modSym) { out.push({ entry, exports: [] }); continue }
    const exports = []
    for (const exp of checker.getExportsOfModule(modSym)) {
      const target = resolveAlias(checker, exp)
      if (!(target.flags & ts.SymbolFlags.Value)) continue
      const name = exp.escapedName === 'default' ? null : String(exp.escapedName)
      if (!name) continue
      const type = checker.getTypeOfSymbol(target)
      const members = []
      if (isUpper(name)) {
        for (const p of checker.getPropertiesOfType(type)) {
          const pn = String(p.escapedName)
          if (!isUpper(pn) || NON_COMPONENT_MEMBERS.has(pn) || /Context$/.test(pn)) continue
          const sub = { name: pn, members: [] }
          const ptype = checker.getTypeOfSymbol(p)
          for (const p2 of checker.getPropertiesOfType(ptype)) {
            const pn2 = String(p2.escapedName)
            if (isUpper(pn2) && !NON_COMPONENT_MEMBERS.has(pn2) && !/Context$/.test(pn2)) sub.members.push(pn2)
          }
          members.push(sub)
        }
      }
      exports.push({ name, symbol: target, exportSymbol: exp, members, isFunction: checker.getSignaturesOfType(type, ts.SignatureKind.Call).length > 0 })
    }
    out.push({ entry, exports })
  }
  return out
}

function stripNullish(types) {
  return types.filter(t => !(t.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null | ts.TypeFlags.Void)))
}

function aliasName(t) {
  return t.aliasSymbol ? String(t.aliasSymbol.escapedName) : null
}

/** Classify a prop type into a kind usable by the generator and validator. */
export function classifyType(checker, type, depth = 0) {
  const result = { kind: 'other', values: [], responsive: false, responsiveKeys: [] }
  const alias = aliasName(type)
  if (alias && NODE_ALIASES.has(alias)) return { ...result, kind: 'node' }
  if (alias && COMPONENT_ALIASES.has(alias)) return { ...result, kind: 'component' }

  const parts = stripNullish(type.isUnion() ? type.types : [type])
  const strLits = [], numLits = []
  const flags = { boolean: false, string: false, number: false, func: false, node: false, component: false, object: false }
  for (const p of parts) {
    const pa = aliasName(p)
    if (pa && NODE_ALIASES.has(pa)) { flags.node = true; continue }
    if (pa && COMPONENT_ALIASES.has(pa)) { flags.component = true; continue }
    if (p.flags & ts.TypeFlags.StringLiteral) { strLits.push(p.value); continue }
    if (p.flags & ts.TypeFlags.NumberLiteral) { numLits.push(p.value); continue }
    if (p.flags & ts.TypeFlags.BooleanLiteral || p.flags & ts.TypeFlags.Boolean) { flags.boolean = true; continue }
    if (p.flags & (ts.TypeFlags.String | ts.TypeFlags.TemplateLiteral)) { flags.string = true; continue }
    if (p.flags & (ts.TypeFlags.Number | ts.TypeFlags.BigInt | ts.TypeFlags.BigIntLiteral)) { flags.number = true; continue }
    if (p.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown)) { flags.object = true; continue }
    // Branded primitives such as `string & {}` (used by CSS types to keep autocomplete).
    if (p.flags & ts.TypeFlags.Intersection && p.types.some(t => t.flags & ts.TypeFlags.String)) { flags.string = true; continue }
    if (p.flags & ts.TypeFlags.Intersection && p.types.some(t => t.flags & ts.TypeFlags.Number)) { flags.number = true; continue }
    const text = checker.typeToString(p)
    if (/^(React\.)?(ReactElement|ReactPortal|JSX\.Element|Iterable<ReactNode>|Promise<AwaitedReactNode>)/.test(text)) { flags.node = true; continue }
    if (/(ComponentClass|FunctionComponent|ExoticComponent|ForwardRefExoticComponent|MemoExoticComponent|ComponentType|ElementType)/.test(text)) { flags.component = true; continue }
    if (checker.getSignaturesOfType(p, ts.SignatureKind.Construct).length) { flags.component = true; continue }
    if (checker.getSignaturesOfType(p, ts.SignatureKind.Call).length) {
      // A function returning JSX is a component slot; anything else is a callback.
      const sig = checker.getSignaturesOfType(p, ts.SignatureKind.Call)[0]
      const ret = checker.typeToString(checker.getReturnTypeOfSignature(sig))
      if (/ReactNode|ReactElement|JSX\.Element/.test(ret) && sig.parameters.length <= 1 && isUpperParam(sig)) flags.component = true
      else flags.func = true
      continue
    }
    if (p.flags & ts.TypeFlags.Object) {
      // Responsive-value objects: { narrow?: X, regular?: X, wide?: X } whose members are literals.
      const props = checker.getPropertiesOfType(p)
      if (depth === 0 && props.length && props.length <= 6) {
        const inner = props.map(pr => classifyType(checker, checker.getTypeOfSymbol(pr), depth + 1))
        if (inner.every(i => i.kind === 'enum' || i.kind === 'boolean')) {
          result.responsive = true
          result.responsiveKeys = props.map(pr => String(pr.escapedName))
          for (const i of inner) for (const v of i.values) if (!strLits.includes(v)) strLits.push(v)
          if (inner.some(i => i.kind === 'boolean')) flags.boolean = true
          continue
        }
      }
      flags.object = true
      continue
    }
    flags.object = true
  }
  // Intrinsic element names (from ElementType that was flattened into a larger union).
  if (strLits.length > 60 && strLits.includes('div') && strLits.includes('span')) { flags.component = true; strLits.length = 0 }
  if (flags.node && strLits.length === 0 && !flags.func) return { ...result, kind: 'node', responsive: false }
  if (flags.component && !flags.node && !flags.func && strLits.length === 0) return { ...result, kind: 'component' }
  if (flags.component && flags.node) return { ...result, kind: 'node' }
  if (strLits.length && !flags.string && !flags.number && !flags.func && !flags.object && !flags.node && !flags.component) {
    return { ...result, kind: 'enum', values: strLits, responsive: result.responsive, responsiveKeys: result.responsiveKeys, allowsBoolean: flags.boolean || undefined }
  }
  if (numLits.length && !strLits.length && !flags.string && !flags.number && !flags.object && !flags.func) {
    return { ...result, kind: 'enum', values: numLits }
  }
  if (flags.boolean && !strLits.length && !flags.string && !flags.number && !flags.func && !flags.object && !flags.node && !flags.component) return { ...result, kind: 'boolean', responsive: result.responsive, responsiveKeys: result.responsiveKeys }
  if (flags.func && !flags.string && !flags.number && !flags.object && !strLits.length) return { ...result, kind: 'function' }
  if (flags.string && !flags.number && !flags.func && !flags.object && !flags.node) return { ...result, kind: 'string', values: strLits }
  if (flags.number && !flags.string && !flags.func && !flags.object && !flags.node) return { ...result, kind: 'number', values: numLits }
  if ((flags.string || flags.number) && !flags.func && !flags.object && !flags.node && !flags.component) return { ...result, kind: 'string', values: strLits }
  if (flags.node) return { ...result, kind: 'node' }
  return { ...result, kind: flags.object && !flags.func ? 'object' : 'other', values: strLits }
}

function isUpperParam(sig) {
  // Heuristic: a component-like signature takes a single props object.
  const p = sig.parameters[0]
  return !p || /props/i.test(String(p.escapedName))
}

function typeText(checker, sym, type) {
  const decl = sym.valueDeclaration || (sym.declarations || [])[0]
  if (decl && decl.type && ts.isTypeNode(decl.type)) {
    const t = decl.type.getText().replace(/\s+/g, ' ').trim()
    if (t.length <= MAX_TYPE_TEXT) return t
  }
  let t = checker.typeToString(type, undefined, ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope)
  if (t.length > MAX_TYPE_TEXT) t = t.slice(0, MAX_TYPE_TEXT) + '…'
  return t
}

function isInherited(sym) {
  const decls = sym.declarations || []
  if (!decls.length) return false
  return decls.every(d => INHERITED_DECL.test(d.getSourceFile().fileName))
}

/**
 * Read a component's props. `propsTypes` has one type per way to call it (its overloads): like the
 * members of a union, a prop is required only when every one of them requires it.
 */
function readProps(checker, propsTypes, location) {
  const members = [...new Set(propsTypes.flatMap(t => t.isUnion() ? stripNullish(t.types) : [t]))]
  const byName = new Map()
  for (const m of members) {
    for (const sym of checker.getPropertiesOfType(m)) {
      const name = String(sym.escapedName)
      if (name === 'key' || name.startsWith('_')) continue
      const type = checker.getTypeOfSymbolAtLocation(sym, location)
      const optional = !!(sym.flags & ts.SymbolFlags.Optional)
      const neverType = !!(type.flags & ts.TypeFlags.Never) || stripNullish(type.isUnion() ? type.types : [type]).length === 0
      const existing = byName.get(name)
      if (existing) {
        existing.occurrences++
        existing.optionalSomewhere ||= optional || neverType
        if (!existing.types.length && !neverType) existing.sym = sym // describe it where it can be used
        if (!neverType && !existing.types.includes(type)) existing.types.push(type)
      } else {
        byName.set(name, { sym, types: neverType ? [] : [type], optionalSomewhere: optional || neverType, occurrences: 1 })
      }
    }
  }
  const own = [], inherited = []
  for (const [name, info] of byName) {
    // Present in only some union members => optional overall.
    const required = !info.optionalSomewhere && info.occurrences === members.length
    if (isInherited(info.sym)) { inherited.push(name); continue }
    const type = info.types.length ? info.types[0] : checker.getTypeOfSymbolAtLocation(info.sym, location)
    let cls = info.types.length > 1
      ? mergeClasses(info.types.map(t => classifyType(checker, t)))
      : classifyType(checker, type)
    // A prop declared as a bare type parameter (`as?: E`) is open polymorphism.
    const declNode = info.sym.valueDeclaration || (info.sym.declarations || [])[0]
    if (declNode?.type && ts.isTypeReferenceNode(declNode.type)) {
      const declared = checker.getTypeAtLocation(declNode.type)
      if (declared.flags & ts.TypeFlags.TypeParameter) cls = { kind: 'component', values: [], typeParameter: true }
    }
    const { description, tags } = docOf(checker, info.sym)
    if (tags.private || tags.internal || tags.ignore) continue
    const prop = {
      name,
      required,
      kind: cls.kind,
      type: typeText(checker, info.sym, type),
    }
    // `E`, `As`, `TAs` mean nothing to a reader: say what the type parameter accepts.
    if (cls.typeParameter || (cls.kind === 'component' && /^[A-Z]\w{0,3}( \| undefined)?$/.test(prop.type))) prop.type = 'any element or component'
    // Literal members absorbed into `string` (e.g. 'small' | 'large' | CSSWidth): recover
    // them from the declared type as suggested values.
    if ((cls.kind === 'string' || cls.kind === 'other') && !(cls.values || []).length && declNode?.type) {
      const recovered = declaredLiterals(checker, declNode.type)
      if (recovered.length) cls = { ...cls, kind: 'string', values: recovered }
    }
    if (cls.values && cls.values.length && (cls.kind === 'enum' || cls.kind === 'string' || cls.kind === 'number')) prop.values = cls.values
    if (cls.allowsBoolean) prop.allowsBoolean = true
    if (cls.responsive) { prop.responsive = true; prop.responsiveKeys = cls.responsiveKeys }
    if (description) prop.description = description
    if (tags.default != null && tags.default !== true) prop.default = String(tags.default).replace(/^['"`]|['"`]$/g, '')
    if (tags.defaultValue != null && tags.defaultValue !== true) prop.default = String(tags.defaultValue).replace(/^['"`]|['"`]$/g, '')
    if (tags.deprecated) prop.deprecated = tags.deprecated === true ? true : String(tags.deprecated)
    own.push(prop)
  }
  own.sort((a, b) => (Number(b.required) - Number(a.required)) || a.name.localeCompare(b.name))
  inherited.sort()
  const indexSignature = members.some(m => checker.getIndexInfosOfType(m).some(ii => ii.keyType.flags & ts.TypeFlags.String))
  return { own, inherited, indexSignature }
}

function declaredLiterals(checker, typeNode, depth = 0) {
  if (!typeNode || depth > 4) return []
  if (ts.isUnionTypeNode(typeNode)) return [...new Set(typeNode.types.flatMap(t => declaredLiterals(checker, t, depth + 1)))]
  if (ts.isParenthesizedTypeNode(typeNode)) return declaredLiterals(checker, typeNode.type, depth + 1)
  if (ts.isTypeReferenceNode(typeNode)) {
    const sym = checker.getSymbolAtLocation(typeNode.typeName)
    const target = sym && (sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym)
    const decl = target?.declarations?.find(d => ts.isTypeAliasDeclaration(d))
    if (decl) return declaredLiterals(checker, decl.type, depth + 1)
  }
  const t = checker.getTypeFromTypeNode(typeNode)
  const parts = t.isUnion() ? t.types : [t]
  if (parts.every(p => p.flags & ts.TypeFlags.StringLiteral)) return parts.map(p => p.value)
  return []
}

function mergeClasses(classes) {
  const kinds = new Set(classes.map(c => c.kind))
  if (kinds.size === 1) {
    const values = [...new Set(classes.flatMap(c => c.values || []))]
    return { ...classes[0], values }
  }
  return { kind: 'other', values: [] }
}

// Symbols from two programs are different objects, so compare where they are declared.
function declarationKey(sym) {
  const d = sym.declarations?.[0]
  return d ? `${d.getSourceFile().fileName}:${d.pos}` : null
}

/**
 * Components exported as a group: `export * as Dialog from './dialog'`, or an object of parts. The
 * group (<Dialog>) is not a component, so it can't be a part's parent; its Root is, when it has one.
 * Libraries often export each part under a flat name as well (DialogContent). That is the same
 * component, so it becomes an alias of the grouped one instead of a second entry.
 */
function resolveGroups(components, declarationOf) {
  const key = (c, name) => `${c.importPath}:${name}`
  const byKey = new Map(components.map(c => [key(c, c.name), c]))
  const members = new Map() // declaration -> grouped component
  for (const c of components) {
    if (!c.parent || byKey.has(key(c, c.parent))) continue
    c.group = c.parent
    const root = byKey.get(key(c, `${c.group}.Root`))
    // Root's own variants (RootProvider) stand in for it, not inside it.
    const isRoot = c.name.slice(c.group.length + 1).startsWith('Root')
    c.parent = root && !isRoot ? root.name : null
    const { declaration, exportDoc } = declarationOf.get(c)
    if (exportDoc.deprecated) c.status = 'deprecated'
    if (declaration && !members.has(declaration)) members.set(declaration, c)
  }
  for (let i = components.length - 1; i >= 0; i--) {
    const c = components[i]
    const same = !c.parent && !c.group && members.get(declarationOf.get(c).declaration)
    // A flat name that is deprecated while the grouped one isn't keeps its own entry, to say so.
    if (!same || same.status !== c.status || components.some(o => o.parent === c.name && o.importPath === c.importPath)) continue
    ;(same.aliases ||= []).unshift({ name: c.name, importPath: c.importPath })
    components.splice(i, 1)
  }
}

/**
 * Extract components from declaration files.
 * @returns {{components: object[], hooks: object[], diagnostics: string[], htmlGlobal?: string[]}}
 */
export function extractComponents({ pkgDir, entries }) {
  const diagnostics = []
  const typed = entries.filter(e => e.typesFile)
  if (!typed.length) return { components: [], hooks: [], diagnostics: ['No TypeScript declarations found'], htmlGlobal: htmlGlobalAttributes(pkgDir) }

  const base = createProgram(typed.map(e => e.typesFile))
  const candidates = collectCandidates(base, typed)

  // Build one probe file that asks the checker about every candidate.
  const probePath = path.join(pkgDir, '__dsnative_probe__.tsx')
  const lines = [`import type * as React from 'react'`, `type HTML_GLOBAL = React.HTMLAttributes<HTMLElement>`]
  const probes = []
  // Prefer stable entry points; skip re-exports of a component already seen elsewhere.
  const STATUS_RANK = { stable: 0, experimental: 1, deprecated: 2 }
  const ordered = candidates.map((c, ei) => ({ ...c, ei })).sort((a, b) => STATUS_RANK[a.entry.status] - STATUS_RANK[b.entry.status])
  const seenSymbols = new Set()
  candidates.forEach(({ entry }, ei) => lines.push(`import * as E${ei} from ${JSON.stringify(moduleSpecifierFor(entry.typesFile))}`))
  ordered.forEach(({ entry, exports, ei }) => {
    for (const exp of exports) {
      if (seenSymbols.has(exp.symbol)) continue
      seenSymbols.add(exp.symbol)
      const add = (qualified, access, parent, exportInfo) => {
        const i = probes.length
        probes.push({ i, entry, qualified, parent, exportInfo })
        lines.push(`type C${i} = typeof ${access} extends React.JSXElementConstructor<any> ? true : false`)
        lines.push(`type P${i} = React.ComponentProps<typeof ${access}>`)
      }
      if (!isUpper(exp.name) || /Context$/.test(exp.name)) continue
      add(exp.name, `E${ei}.${exp.name}`, null, exp)
      for (const m of exp.members) {
        add(`${exp.name}.${m.name}`, `E${ei}.${exp.name}.${m.name}`, exp.name, exp)
        for (const m2 of m.members) add(`${exp.name}.${m.name}.${m2}`, `E${ei}.${exp.name}.${m.name}.${m2}`, `${exp.name}.${m.name}`, exp)
      }
    }
  })
  const program = createProgram(typed.map(e => e.typesFile), { [probePath]: lines.join('\n') }, base)
  const checker = program.getTypeChecker()
  const probeSf = program.getSourceFile(probePath)
  const aliases = new Map()
  for (const stmt of probeSf.statements) if (ts.isTypeAliasDeclaration(stmt)) aliases.set(stmt.name.text, stmt)

  const htmlGlobal = checker.getPropertiesOfType(checker.getTypeAtLocation(aliases.get('HTML_GLOBAL').name)).map(p => String(p.escapedName)).sort()
  const components = []
  const declarationOf = new Map() // component -> where it is declared, whatever name it is exported under
  for (const probe of probes) {
    const cDecl = aliases.get(`C${probe.i}`)
    const pDecl = aliases.get(`P${probe.i}`)
    const isComp = checker.typeToString(checker.getTypeAtLocation(cDecl.name)) === 'true'
    if (!isComp) continue
    // React.ComponentProps infers from the *last* overload, which for polymorphic
    // components is the generic `as` overload. Prefer the non-generic call signatures:
    // those are what plain JSX usage (without `as`) is checked against. There can be several,
    // such as a button that is a link when given `href`.
    let propsTypes = [checker.getTypeAtLocation(pDecl.name)]
    {
      let t = checker.getTypeOfSymbol(probe.exportInfo.symbol)
      for (const part of probe.qualified.split('.').slice(1)) {
        const s = checker.getPropertyOfType(t, part)
        t = s ? checker.getTypeOfSymbol(s) : null
        if (!t) break
      }
      const sigs = t ? checker.getSignaturesOfType(t, ts.SignatureKind.Call) : []
      const plain = sigs.filter(s => !s.typeParameters?.length && s.parameters.length >= 1)
      if (plain.length && sigs.length > 1) propsTypes = plain.map(s => checker.getTypeOfSymbolAtLocation(s.parameters[0], s.parameters[0].valueDeclaration || pDecl))
    }
    let props
    try { props = readProps(checker, propsTypes, pDecl) } catch (err) { diagnostics.push(`${probe.qualified}: ${err.message}`); props = { own: [], inherited: [] } }
    // An index signature means the types accept any prop (e.g. polymorphic over ElementType).
    // Fall back to global HTML attributes so validation stays strict but realistic.
    let openProps = false
    if (props.indexSignature && props.inherited.length < htmlGlobal.length) {
      openProps = true
      props.inherited = [...new Set([...props.inherited, ...htmlGlobal])].sort()
    }

    // Docs: subcomponent JSDoc lives on the member symbol; top-level on the export.
    let docSym = probe.exportInfo.symbol
    if (probe.parent) {
      const parts = probe.qualified.split('.').slice(1)
      let t = checker.getTypeOfSymbol(probe.exportInfo.symbol)
      let s = null
      for (const part of parts) { s = checker.getPropertyOfType(t, part); if (!s) break; t = checker.getTypeOfSymbol(s) }
      docSym = s || docSym
    }
    const { description, tags } = docOf(checker, docSym)
    const exportDoc = probe.parent ? docOf(checker, probe.exportInfo.exportSymbol) : { tags: {} }
    let status = probe.entry.status
    let deprecatedMessage
    if (tags.deprecated || (!probe.parent && exportDoc.tags.deprecated)) {
      status = 'deprecated'
      deprecatedMessage = typeof tags.deprecated === 'string' ? tags.deprecated : undefined
    }
    const component = {
      name: probe.qualified,
      exportName: probe.qualified.split('.')[0],
      importPath: probe.entry.importPath,
      status,
      ...(deprecatedMessage ? { deprecatedMessage } : {}),
      parent: probe.parent,
      description: description || undefined,
      props: props.own,
      inheritedProps: props.inherited,
      ...(openProps ? { openProps: true } : {}),
    }
    components.push(component)
    declarationOf.set(component, { declaration: declarationKey(resolveAlias(checker, docSym)), exportDoc: exportDoc.tags })
  }
  resolveGroups(components, declarationOf)

  // Subcomponents of a deprecated component are deprecated too.
  const deprecatedRoots = new Set(components.filter(c => c.status === 'deprecated').map(c => `${c.importPath}:${c.name}`))
  for (const c of components) {
    if (c.parent && c.status !== 'deprecated') {
      const parts = c.name.split('.')
      for (let i = 1; i < parts.length; i++) if (deprecatedRoots.has(`${c.importPath}:${parts.slice(0, i).join('.')}`)) c.status = 'deprecated'
    }
  }

  const hooks = []
  const seenHooks = new Set()
  for (const { entry, exports } of ordered) {
    for (const exp of exports) {
      if (/^use[A-Z]/.test(exp.name) && exp.isFunction) {
        if (seenHooks.has(exp.symbol)) continue
        seenHooks.add(exp.symbol)
        const { description, tags } = docOf(checker, exp.symbol)
        hooks.push({ name: exp.name, importPath: entry.importPath, status: tags.deprecated ? 'deprecated' : entry.status, description: description || undefined })
      }
    }
  }
  return { components, hooks, diagnostics, htmlGlobal }
}

/** Global HTML attribute names (incl. ARIA and event handlers) from @types/react. */
export function htmlGlobalAttributes(dir) {
  const probePath = path.join(dir, '__dsnative_html_probe__.tsx')
  const program = createProgram([], { [probePath]: `import type * as React from 'react'\ntype HTML_GLOBAL = React.HTMLAttributes<HTMLElement>` })
  const checker = program.getTypeChecker()
  const sf = program.getSourceFile(probePath)
  const alias = sf.statements.find(s => ts.isTypeAliasDeclaration(s))
  return checker.getPropertiesOfType(checker.getTypeAtLocation(alias.name)).map(p => String(p.escapedName)).sort()
}

/** List exported value names of a package (used for companion packages such as icon sets). */
export function listExports(typesFile) {
  const program = createProgram([typesFile])
  const checker = program.getTypeChecker()
  const sf = program.getSourceFile(typesFile)
  const mod = sf && checker.getSymbolAtLocation(sf)
  if (!mod) return []
  return checker.getExportsOfModule(mod)
    .filter(e => resolveAlias(checker, e).flags & ts.SymbolFlags.Value)
    .map(e => String(e.escapedName))
    .filter(n => n !== 'default')
}

export { createProgram, compilerOptions }
