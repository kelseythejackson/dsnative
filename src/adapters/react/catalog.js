// React catalog extraction: components and props from the TypeScript declarations (or
// react-docgen for JS sources), companion packages such as icon sets, and examples parsed from
// Storybook stories and docs with Babel. The shared catalog builder (src/ingest/index.js) turns
// this into usage statistics, composition rules and the final catalog.
import path from 'node:path'
import crypto from 'node:crypto'
import { globFiles } from '../../ingest/files.js'
import { resolvePackage, findEntryPoints } from '../../ingest/resolve.js'
import { extractComponents, listExports } from './ingest/components.js'
import { extractDocgenComponents } from './ingest/docgen.js'
import { extractStories, extractDocs } from './ingest/stories.js'

const PROVIDER_NAME = /(Provider|^(Base|Global)Styles?|^GlobalStyle|^CssBaseline|^ThemeRoot)$/
const SPACING_PROP = /^(gap|rowGap|columnGap|padding\w*|margin\w*|space|spacing|inset|gutter|p[xytblr]?|m[xytblr]?)$/
const SIZE_PROP = /^(size|width|height|minWidth|maxWidth|minHeight|maxHeight)$/

function componentId(c, pkgName) {
  return c.importPath === pkgName ? c.name : `${c.importPath.slice(pkgName.length + 1)}/${c.name}`
}

/**
 * @param {Record<string, any>} config
 * @param {{ projectRoot?: string, log?: import('../../types.js').Log }} [options]
 */
export async function extractReactCatalog(config, { projectRoot = config.baseDir, log = _ => {} } = {}) {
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

  // Providers dsnative can't supply by itself: it has no value for their required props.
  const unsupplied = config.setup || config.previewProviders ? [] : components.filter(c => c.role === 'provider' && c.status === 'stable' && !c.parent && !c.group && c.props.some(p => p.required && p.name !== 'children'))
  if (unsupplied.length) {
    const note = `Screens render without ${unsupplied.map(c => `<${c.name}> (needs ${c.props.filter(p => p.required && p.name !== 'children').map(p => p.name).join(', ')})`).join(', ')}. To supply ${unsupplied.length === 1 ? 'it' : 'them'}, export a Wrapper from a module and name it as "setup" in dsnative.config.json.`
    log(note)
    diagnostics.push(note)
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
    for (const name of [c.name, ...(c.aliases || []).map(a => a.name)]) {
      if (!byName.has(name)) byName.set(name, [])
      byName.get(name).push(c)
    }
  }
  const RANK = { stable: 0, experimental: 1, deprecated: 2 }
  /**
   * @param {string} qualified
   * @param {{ file?: string }} [options]
   */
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
  const storyFiles = config.stories.length ? globFiles(config.stories, { ignore: ['**/node_modules/**'] }) : []
  const { stories, errors: storyErrors } = extractStories({
    files: storyFiles, lookup, classifySource, escapeHatchProps: config.escapeHatchProps, baseDir: localRoots[0],
  })
  const docFiles = config.docs.length ? globFiles(config.docs, { ignore: ['**/node_modules/**', '**/CHANGELOG.md'] }) : []
  const { docs, skipped } = extractDocs({ files: docFiles, lookup, classifySource, escapeHatchProps: config.escapeHatchProps, baseDir: localRoots[0] })
  if (skipped.length) diagnostics.push(`Skipped ${skipped.length} code block${skipped.length === 1 ? '' : 's'} in the docs that ${skipped.length === 1 ? 'is' : 'are'} not valid code: ${skipped.slice(0, 3).join('; ')}${skipped.length > 3 ? '; …' : ''}`)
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
    }
  }

  return {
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
    components, hooks, companions, attributeSets, examples,
    stats: { storyFiles: storyFiles.length, stories: stories.length, docSnippets: docs.length },
    diagnostics: [...diagnostics, ...storyErrors],
  }
}
