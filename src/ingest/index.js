// Build the catalog: components + props + examples + composition rules + tokens.
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import fg from 'fast-glob'
import { resolvePackage, findEntryPoints } from './resolve.js'
import { extractComponents, listExports } from './components.js'
import { extractDocgenComponents } from './docgen.js'
import { extractStories, extractDocs } from './stories.js'
import { extractTokens } from './tokens.js'

export const SCHEMA_VERSION = 2
const PROVIDER_NAME = /(Provider|^(Base|Global)Styles?|^GlobalStyle|^CssBaseline|^ThemeRoot)$/
const SPACING_PROP = /^(gap|rowGap|columnGap|padding\w*|margin\w*|space|spacing|inset|gutter|p[xytblr]?|m[xytblr]?)$/
const SIZE_PROP = /^(size|width|height|minWidth|maxWidth|minHeight|maxHeight)$/

function componentId(c, pkgName) {
  return c.importPath === pkgName ? c.name : `${c.importPath.slice(pkgName.length + 1)}/${c.name}`
}

export async function buildCatalog(config, { projectRoot = config.baseDir, log = () => {} } = {}) {
  const t0 = Date.now()
  const resolved = resolvePackage(config.target, projectRoot)
  const typesPkg = config.typesFrom ? resolvePackage(config.typesFrom, projectRoot) : resolved
  const entries = findEntryPoints(typesPkg)
  log(`Package ${typesPkg.name}@${typesPkg.version}: ${entries.length} entry points`)

  // 1. Components and props
  let { components, hooks, diagnostics, htmlGlobal } = extractComponents({ pkgDir: typesPkg.pkgDir, entries })
  let propSource = 'typescript'
  if (!components.length) {
    const dg = extractDocgenComponents({ pkgDir: resolved.pkgDir, entries: findEntryPoints(resolved) })
    components = dg.components
    diagnostics.push(...dg.diagnostics)
    // Without types we cannot know which DOM props are forwarded; assume global HTML attributes.
    for (const c of components) { c.inheritedProps = htmlGlobal || []; c.openProps = true }
    propSource = 'react-docgen'
  }
  log(`Extracted ${components.length} components (${propSource}), ${hooks.length} hooks`)

  const pkgName = typesPkg.name
  for (const c of components) {
    c.id = componentId(c, pkgName)
    if (c.parent) c.parentId = componentId({ ...c, name: c.parent }, pkgName)
    if (PROVIDER_NAME.test(c.name)) c.role = 'provider'
    for (const p of c.props) {
      if (p.kind === 'enum' && SPACING_PROP.test(p.name)) p.scale = 'spacing'
      else if ((p.kind === 'enum' || p.kind === 'number' || p.kind === 'string') && SPACING_PROP.test(p.name)) p.scale = 'spacing'
      else if (SIZE_PROP.test(p.name) && p.kind !== 'enum') p.scale = 'size'
    }
    c.allowed = c.role !== 'provider' &&
      (c.status === 'stable' || (c.status === 'experimental' && config.includeExperimental) || (c.status === 'deprecated' && config.includeDeprecated))
  }

  // Inherited HTML/ARIA props are shared by many components; store each distinct set once.
  const attributeSets = {}
  for (const c of components) {
    const key = crypto.createHash('sha1').update(c.inheritedProps.join(',')).digest('hex').slice(0, 8)
    if (!attributeSets[key]) attributeSets[key] = c.inheritedProps
    c.inheritedPropsSet = c.inheritedProps.length ? key : null
    delete c.inheritedProps
  }

  // 2. Companion packages (icons etc.)
  const companions = {}
  for (const name of config.companionPackages || []) {
    try {
      const cp = resolvePackage(name, projectRoot)
      const ce = findEntryPoints(cp).find(e => e.subpath === '.' && e.typesFile)
      const exportsList = ce ? listExports(ce.typesFile) : []
      const iconLike = exportsList.filter(n => /Icon$/.test(n)).length
      companions[name] = { version: cp.version, kind: iconLike > exportsList.length / 2 ? 'icons' : 'components', exports: exportsList.filter(n => /^[A-Z]/.test(n)) }
    } catch (e) { diagnostics.push(`companion ${name}: ${e.message}`) }
  }

  // 3. Stories and docs
  const byName = new Map()
  for (const c of components) {
    if (!byName.has(c.name)) byName.set(c.name, [])
    byName.get(c.name).push(c)
  }
  const RANK = { stable: 0, experimental: 1, deprecated: 2 }
  const lookup = (qualified, { file } = {}) => {
    const list = byName.get(qualified)
    if (!list) return null
    const hint = file && /[\\/](experimental|next|labs)[\\/]/i.test(file) ? 'experimental' : file && /[\\/](deprecated|legacy)[\\/]/i.test(file) ? 'deprecated' : null
    const sorted = [...list].sort((a, b) => ((a.status === hint ? -1 : 0) - (b.status === hint ? -1 : 0)) || RANK[a.status] - RANK[b.status])
    return sorted[0].id
  }
  const localRoots = [resolved.pkgDir]
  const classifySource = source => {
    if (source === 'react' || source.startsWith('react/') || source === 'react-dom') return 'react'
    if (source === pkgName || source.startsWith(pkgName + '/') || source === resolved.name) return 'ds'
    if (source.startsWith('.')) return /story-helpers|storybook|\.css$|\.module|utils\/|test|mock|fixture|__/.test(source) ? 'other' : 'ds'
    for (const comp of Object.keys(companions)) if (source === comp || source.startsWith(comp + '/')) return 'companion'
    return 'other'
  }
  const storyFiles = config.stories.length ? fg.sync(config.stories.map(p => p.replace(/\\/g, '/')), { absolute: true, ignore: ['**/node_modules/**'] }) : []
  const { stories, errors: storyErrors } = extractStories({
    files: storyFiles, lookup, classifySource, escapeHatchProps: config.escapeHatchProps, baseDir: localRoots[0],
  })
  const docFiles = config.docs.length ? fg.sync(config.docs.map(p => p.replace(/\\/g, '/')), { absolute: true, ignore: ['**/node_modules/**', '**/CHANGELOG.md'] }) : []
  const docs = extractDocs({ files: docFiles, lookup, classifySource, escapeHatchProps: config.escapeHatchProps, baseDir: localRoots[0] })
  const examples = [...stories, ...docs]
  log(`Parsed ${storyFiles.length} story files -> ${stories.length} stories; ${docs.length} doc snippets`)

  // Re-check examples against prop kinds: open polymorphic props (as={Link}) are off-system.
  const compById = new Map(components.map(c => [c.id, c]))
  const poly = new Set(config.polymorphicProps || [])
  for (const ex of examples) {
    for (const el of ex.elements) {
      const c = el.qualified && compById.get(el.qualified)
      if (!c) continue
      for (const pr of el.props) {
        if (!pr.name || !poly.has(pr.name)) continue
        const def = c.props.find(p => p.name === pr.name)
        if (!def || def.kind !== 'enum' || !pr.known || !def.values.includes(pr.value)) {
          const issue = `open polymorphic prop ${pr.name} on <${el.name}>`
          if (!ex.issues.includes(issue)) ex.issues.push(issue)
          ex.clean = false
        }
      }
      if (c && !c.allowed) {
        const issue = `${c.status === 'deprecated' ? 'deprecated' : c.role || c.status} component <${el.name}>`
        if (!ex.issues.includes(issue)) ex.issues.push(issue)
        ex.clean = false
      }
    }
  }

  // 4. Usage statistics and composition rules from examples
  const usage = new Map(components.map(c => [c.id, { stories: 0, cleanStories: 0, propValues: {}, propPresence: {}, parents: {}, children: {}, ancestorsOk: 0, occurrences: 0 }]))
  const unknownProps = new Map() // id -> Map(prop -> count)
  const valueMismatches = []
  const attrSetOf = c => (c.inheritedPropsSet ? new Set(attributeSets[c.inheritedPropsSet]) : new Set())
  for (const ex of examples) {
    if (ex.kind === 'dev') continue
    for (const id of ex.components) { const u = usage.get(id); if (u) { u.stories++; if (ex.clean) u.cleanStories++ } }
    for (const el of ex.elements) {
      if (el.qualified && usage.has(el.qualified)) {
        const u = usage.get(el.qualified)
        const c = compById.get(el.qualified)
        u.occurrences++
        u.parents[el.parent || '(root)'] = (u.parents[el.parent || '(root)'] || 0) + 1
        // Composition evidence only counts where the surrounding JSX is visible; an element at
        // the root of a helper function or render prop says nothing about where it may sit.
        if (c.parentId && el.ancestors.length) {
          u.contextual = (u.contextual || 0) + 1
          if (el.ancestors.includes(c.parentId)) u.ancestorsOk++
          else (u.counterexamples ||= []).push(ex.id)
        }
        const own = new Map(c.props.map(p => [p.name, p]))
        const inherited = attrSetOf(c)
        for (const pr of el.props) {
          if (pr.spread || !pr.name) continue
          u.propPresence[pr.name] = (u.propPresence[pr.name] || 0) + 1
          if (!own.has(pr.name) && !inherited.has(pr.name) && !/^(data-|aria-)/.test(pr.name) && pr.name !== 'key' && pr.name !== 'ref') {
            if (!unknownProps.has(c.id)) unknownProps.set(c.id, new Map())
            const m = unknownProps.get(c.id); m.set(pr.name, (m.get(pr.name) || 0) + 1)
          }
          if (pr.known && ['string', 'number', 'boolean'].includes(typeof pr.value)) {
            u.propValues[pr.name] ??= {}
            const key = String(pr.value)
            u.propValues[pr.name][key] = (u.propValues[pr.name][key] || 0) + 1
            const def = own.get(pr.name)
            if (def && def.kind === 'enum' && typeof pr.value !== 'boolean' && !def.values.includes(pr.value)) {
              valueMismatches.push({ component: c.id, prop: pr.name, value: pr.value, example: ex.id })
            }
          }
        }
      }
      if (el.parent && usage.has(el.parent)) {
        const key = el.qualified || (el.intrinsic ? `<${el.name}>` : `?${el.name}`)
        const u = usage.get(el.parent)
        u.children[key] = (u.children[key] || 0) + 1
      }
    }
  }

  // Pick a few representative examples per component: clean, focused, varied, short.
  const exampleById = new Map(examples.map(e => [e.id, e]))
  for (const c of components) {
    const u = usage.get(c.id)
    const candidates = examples.filter(e => e.components.includes(c.id) && e.kind !== 'dev')
    const scored = candidates.map(e => {
      let score = 0
      if (e.clean) score += 100
      if (e.metaComponent === c.id) score += 60
      if (e.kind === 'example') score += 10
      if (e.kind === 'feature') score += 6
      if (e.truncated) score -= 40
      score -= Math.min(e.code.length, 3000) / 100
      return { e, score }
    }).sort((a, b) => b.score - a.score)
    const picked = []
    const seenSigs = new Set()
    for (const { e } of scored) {
      if (picked.length >= config.maxExamplesPerComponent) break
      const sig = e.elements.filter(el => el.qualified === c.id).map(el => el.props.map(p => `${p.name}=${p.known ? p.value : '?'}`).sort().join('&')).join('|')
      if (seenSigs.has(sig) && picked.length >= 2) continue
      seenSigs.add(sig)
      picked.push(e.id)
    }
    c.examples = picked
    c.usage = {
      stories: u.stories,
      cleanStories: u.cleanStories,
      occurrences: u.occurrences,
      propValues: u.propValues,
      propPresence: u.propPresence,
      parents: topN(u.parents, 8),
      children: topN(u.children, 12),
    }
    // Composition: subcomponents should sit inside their parent.
    if (c.parentId) {
      const ctx = u.contextual || 0
      if (ctx === 0) c.rules = { requiresAncestor: c.parentId, evidence: 'naming' }
      else if (u.ancestorsOk === ctx) c.rules = { requiresAncestor: c.parentId, evidence: 'stories', observed: ctx }
      else if (ctx >= 20 && u.ancestorsOk / ctx >= 0.95) c.rules = { requiresAncestor: c.parentId, evidence: 'stories-mostly', observed: ctx, insideParent: u.ancestorsOk, counterexamples: [...new Set(u.counterexamples)].slice(0, 3) }
      else c.rules = { requiresAncestor: null, evidence: 'stories', observed: ctx, insideParent: u.ancestorsOk, counterexamples: [...new Set(u.counterexamples)].slice(0, 3), note: `Used outside ${c.parentId} in ${ctx - u.ancestorsOk} of ${ctx} uses` }
    }
    // Props the examples (nearly) always pass, though the types call them optional: often a
    // component only works or lays out properly with them (a grid's column template, say).
    const declared = new Map(c.props.map(p => [p.name, p]))
    const usually = u.occurrences >= 3 ? Object.entries(u.propPresence).filter(([n, k]) => {
      const def = declared.get(n)
      // Enum and boolean values in examples are stylistic choices, not requirements.
      return def && !def.required && !def.deprecated && !['enum', 'boolean'].includes(def.kind) && k / u.occurrences >= 0.8 && n !== 'children' && !/^(on[A-Z]|key$|ref$|id$|data-)/.test(n)
    }).map(([n, k]) => ({ prop: n, uses: Math.min(k, u.occurrences), of: u.occurrences })) : []
    if (usually.length) c.usuallySet = usually
    if (unknownProps.has(c.id)) c.propsSeenInStoriesButNotInTypes = Object.fromEntries(unknownProps.get(c.id))
  }

  // Only keep examples someone references, to keep the catalog compact.
  const referenced = new Set(components.flatMap(c => c.examples))
  const exampleList = examples.filter(e => referenced.has(e.id)).map(({ elements, ...rest }) => rest)

  // 5. Tokens
  const tokenFiles = config.tokens.length ? fg.sync(config.tokens.map(p => p.replace(/\\/g, '/')), { absolute: true, ignore: config.tokensExclude }) : []
  const tokenResult = extractTokens({ files: tokenFiles, defaultTheme: config.defaultTheme })
  log(`Extracted ${tokenResult.tokens.length} tokens from ${tokenFiles.length} files`)

  const allowed = components.filter(c => c.allowed)
  const catalog = {
    schemaVersion: SCHEMA_VERSION,
    generatedAt: new Date().toISOString(),
    designSystem: {
      name: pkgName,
      version: typesPkg.version,
      source: path.relative(projectRoot, resolved.pkgDir) || '.',
      typesDir: path.relative(projectRoot, typesPkg.pkgDir) || '.',
      propSource,
      entryPoints: entries.map(e => ({ importPath: e.importPath, status: e.status })),
    },
    policy: {
      escapeHatchProps: config.escapeHatchProps,
      polymorphicProps: config.polymorphicProps,
      allowedHtmlElements: config.allowedHtmlElements,
      polymorphicAllowedValues: config.polymorphicAllowedValues,
      allowStoryPolymorphicValues: config.allowStoryPolymorphicValues,
      allowRawSizesOnSizeProps: config.allowRawSizesOnSizeProps,
      allowDynamicComponents: config.allowDynamicComponents,
      allowStoryPropsOnOpenTypes: config.allowStoryPropsOnOpenTypes,
      propOverrides: config.propOverrides,
      includeExperimental: config.includeExperimental,
      includeDeprecated: config.includeDeprecated,
    },
    components: Object.fromEntries(components.map(c => [c.id, c])),
    hooks,
    companions,
    attributeSets,
    examples: Object.fromEntries(exampleList.map(e => [e.id, e])),
    tokens: tokenResult.tokens,
    tokenThemes: { themes: tokenResult.themes, default: tokenResult.defaultTheme },
    quality: {
      components: components.length,
      allowedComponents: allowed.length,
      byStatus: countBy(components, c => (c.role === 'provider' ? 'provider' : c.status)),
      propsTotal: allowed.reduce((n, c) => n + c.props.length, 0),
      propsWithDescription: allowed.reduce((n, c) => n + c.props.filter(p => p.description).length, 0),
      propsByKind: countBy(allowed.flatMap(c => c.props), p => p.kind),
      allowedWithExamples: allowed.filter(c => c.examples.length).length,
      allowedWithCleanExamples: allowed.filter(c => c.examples.some(id => exampleById.get(id)?.clean)).length,
      allowedWithoutExamples: allowed.filter(c => !c.examples.length).map(c => c.id),
      storyFiles: storyFiles.length,
      stories: stories.length,
      cleanStories: stories.filter(s => s.clean).length,
      docSnippets: docs.length,
      storyValueMismatches: valueMismatches.slice(0, 200),
      storyValueMismatchCount: valueMismatches.length,
      tokens: tokenResult.tokens.length,
      tokensByCategory: countBy(tokenResult.tokens, t => t.category),
      diagnostics: [...diagnostics, ...storyErrors, ...tokenResult.errors].slice(0, 100),
      buildMs: Date.now() - t0,
    },
  }
  return catalog
}

function topN(obj, n) {
  return Object.fromEntries(Object.entries(obj).sort((a, b) => b[1] - a[1]).slice(0, n))
}
function countBy(list, fn) {
  const out = {}
  for (const x of list) { const k = fn(x); out[k] = (out[k] || 0) + 1 }
  return out
}

export function writeCatalog(catalog, outPath) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, JSON.stringify(catalog, null, 2))
}
