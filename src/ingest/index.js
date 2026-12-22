// Build the catalog: components + props + examples + composition rules + tokens.
// Extraction is framework-specific (the adapter reads types, manifests, stories and docs);
// everything after it is shared: usage statistics, composition rules, example selection,
// tokens and the quality summary all work on the adapter's generic shape.
import fs from 'node:fs'
import path from 'node:path'
import { globFiles } from './files.js'
import { extractTokens } from './tokens.js'
import { adapterForConfig } from '../adapters/index.js'
import { SCHEMA_VERSION } from '../catalog.js'
import { renderSettings } from '../config.js'

/**
 * An adapter's extractCatalog(config) returns { designSystem, policy, components, hooks,
 * companions, attributeSets, examples, stats, diagnostics, extras }. Examples taken from docs have
 * kind 'docs'; every other kind is a story. Each example lists its elements as
 * { qualified (component id), name, intrinsic, parent, ancestors, props: [{ name, value, known,
 * spread }] }, which is all the steps below need.
 * @param {Record<string, any>} config
 * @param {{ projectRoot?: string, log?: import('../types.js').Log }} [options]
 */
export async function buildCatalog(config, { projectRoot = config.baseDir, log = _ => {} } = {}) {
  const t0 = Date.now()
  const adapter = adapterForConfig(config)
  const { designSystem, policy, components, hooks = [], companions = {}, attributeSets = {}, examples, stats = /** @type {Record<string, number>} */ ({}), diagnostics = [], extras = {} } =
    await adapter.extractCatalog(config, { projectRoot, log })
  const compById = new Map(components.map(c => /** @type {[string, any]} */ ([c.id, c])))

  // Examples that use a component dsnative will not generate (deprecated, provider) are off-system.
  for (const ex of examples) {
    for (const el of ex.elements) {
      const c = el.qualified && compById.get(el.qualified)
      if (c && !c.allowed) {
        const issue = `${c.status === 'deprecated' ? 'deprecated' : c.role || c.status} component <${el.name}>`
        if (!ex.issues.includes(issue)) ex.issues.push(issue)
        ex.clean = false
      }
    }
  }

  // 4. Usage statistics and composition rules from examples
  const usage = new Map(components.map(c => /** @type {[string, any]} */ ([c.id, { stories: 0, cleanStories: 0, propValues: {}, propPresence: {}, parents: {}, children: {}, ancestorsOk: 0, occurrences: 0 }])))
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
  const exampleById = new Map(examples.map(e => /** @type {[string, any]} */ ([e.id, e])))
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
      // A web component's parent guessed from its name alone (x-button -> x-button-group) is
      // only a suggestion until examples confirm it: groups are often optional.
      if (ctx === 0 && c.parentEvidence === 'naming') c.rules = { requiresAncestor: null, evidence: 'naming', note: `Its name suggests <${c.parentId}>, but no example confirms it` }
      else if (ctx === 0) c.rules = { requiresAncestor: c.parentId, evidence: c.parentEvidence || 'naming' }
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
  const tokenFiles = config.tokens.length ? globFiles(config.tokens, { ignore: config.tokensExclude }) : []
  const tokenResult = extractTokens({ files: tokenFiles, defaultTheme: config.defaultTheme })
  log(`Extracted ${tokenResult.tokens.length} tokens from ${tokenFiles.length} files`)

  const allowed = components.filter(c => c.allowed)
  const catalog = {
    schemaVersion: SCHEMA_VERSION,
    generatedAt: new Date().toISOString(),
    designSystem: { framework: adapter.name, ...designSystem },
    policy,
    components: Object.fromEntries(components.map(c => [c.id, c])),
    hooks,
    companions,
    attributeSets,
    examples: Object.fromEntries(exampleList.map(e => [e.id, e])),
    tokens: tokenResult.tokens,
    // Adapter-specific sections (an HTML design system's utility classes, say).
    ...extras,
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
      storyFiles: stats.storyFiles ?? 0,
      stories: stats.stories ?? 0,
      // Counted here, after examples using disallowed components were marked off-system.
      cleanStories: examples.filter(e => e.kind !== 'docs' && e.clean).length,
      docSnippets: stats.docSnippets ?? 0,
      storyValueMismatches: valueMismatches.slice(0, 200),
      storyValueMismatchCount: valueMismatches.length,
      tokens: tokenResult.tokens.length,
      tokensByCategory: countBy(tokenResult.tokens, t => t.category),
      diagnostics: [...diagnostics, ...tokenResult.errors].slice(0, 100),
      buildMs: Date.now() - t0,
    },
  }
  await checkRuntime(adapter, catalog, { projectRoot, log })
  await checkNesting(adapter, catalog, { projectRoot, log, ...renderSettings(config) })
  catalog.quality.buildMs = Date.now() - t0
  return catalog
}

// Does the library's script define every element the manifest lists? A manifest built from the
// source next to a stale browser bundle passes every static check, then renders unknown elements.
async function checkRuntime(adapter, catalog, { projectRoot, log }) {
  if (!adapter.checkRuntime) return
  const q = catalog.quality
  const result = await adapter.checkRuntime(catalog, projectRoot)
  q.runtime = result
  if (result.modules?.length) {
    catalog.designSystem.runtime.modules = result.modules
  }
  if (result.skipped) {
    log(`Runtime check skipped: ${result.skipped}`)
    q.diagnostics.push(`Runtime check skipped: ${result.skipped}`)
    return
  }
  for (const tag of result.undefined) {
    const c = catalog.components[tag]
    if (c) c.undefinedAtRuntime = true
  }
  const usable = result.undefined.filter(t => catalog.components[t]?.allowed)
  const script = catalog.designSystem.runtime?.script + (result.modules?.length ? ` with ${result.modules.length} added module(s)` : '')
  log(`Runtime check: ${script} defines ${result.defined} of the manifest's ${result.checked} elements${result.undefined.length ? ` (missing: ${result.undefined.map(t => `<${t}>`).join(', ')})` : ''}`)
  if (usable.length) q.diagnostics.push(`${script} never defines ${usable.map(t => `<${t}>`).join(', ')}, though the manifest lists ${usable.length === 1 ? 'it' : 'them'}: screens using ${usable.length === 1 ? 'it' : 'them'} render unknown elements. Is the bundle stale? Rebuild the library, then re-ingest.`)
  const others = result.undefined.filter(t => !usable.includes(t))
  if (others.length) q.diagnostics.push(`${script} never defines ${others.map(t => `<${t}>`).join(', ')} (not used for screens).`)
  for (const e of result.errors) q.diagnostics.push(`Loading ${script} threw: ${e}`)
}

// A part's name puts it in a parent (Form.Item in Form), but that is a guess: many libraries use
// the dot only to group things (Typography.Text, Input.TextArea). Where no example settles it,
// rendering does, for adapters that can.
async function checkNesting(adapter, catalog, { projectRoot, log, providers, setup }) {
  if (!adapter.checkNesting) return
  const guessed = Object.values(catalog.components).filter(c => c.allowed && c.rules?.evidence === 'naming' && c.rules.requiresAncestor)
  if (!guessed.length) return
  const result = await adapter.checkNesting(catalog, guessed.map(c => c.id), { projectRoot, providers, setup })
  if (result.skipped) {
    const note = `${guessed.length} placement rule${guessed.length === 1 ? ' is' : 's are'} guessed from component names and could not be checked: ${result.skipped}`
    log(note)
    catalog.quality.diagnostics.push(note)
    return
  }
  const tally = { wrong: 0, right: 0, unclear: 0 }
  for (const c of guessed) {
    const { needed, message } = result.get(c.id)
    tally[needed === null ? 'unclear' : needed ? 'right' : 'wrong']++
    if (needed) c.rules = { requiresAncestor: c.rules.requiresAncestor, evidence: 'render', message }
    else if (needed === false) c.rules = { requiresAncestor: null, evidence: 'render', note: `Its name suggests <${c.rules.requiresAncestor}>, but it renders without it` }
  }
  log(`Nesting check: of ${guessed.length} parents guessed from names, ${tally.right} needed, ${tally.wrong} not needed, ${tally.unclear} unclear`)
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
