// Web component catalog extraction: components from the Custom Elements Manifest (attribute
// types resolved through the package's declarations), examples from the html code blocks in its
// docs, the utility classes its stylesheets define, and the runtime assets a page loads to use
// the elements (script and stylesheets). The shared builder (src/ingest/index.js) does the rest.
import fs from 'node:fs'
import path from 'node:path'
import { globFiles } from '../../ingest/files.js'
import { resolvePackage } from '../../ingest/resolve.js'
import { readTypeAliases } from './types.js'
import { readManifest, commonPrefix, GLOBAL_ATTRIBUTES } from './manifest.js'
import { extractHtmlDocs } from './examples.js'
import { shippedModule } from './runtime.js'

/** Class names a stylesheet defines, with CSS escapes undone (mn-text--lg\@md -> mn-text--lg@md). */
export function utilityClasses(css) {
  const out = new Set()
  const text = css.replace(/\/\*[\s\S]*?\*\//g, '')
  for (const m of text.matchAll(/([^{}]+)\{/g)) {
    const selector = m[1]
    if (/^\s*@/.test(selector)) continue // @media, @layer, @supports preludes
    for (const c of selector.matchAll(/\.((?:[A-Za-z_-]|\\.)(?:[\w-]|\\.)*)/g)) out.add(c[1].replace(/\\(.)/g, '$1'))
  }
  return out
}


/**
 * Slots a partial manifest leaves out, read from each element's shipped module: the
 * <slot> and <slot name="…"> its template renders. A slot a base class renders is still
 * missed, so the list stays partial. -> how many slots were added.
 */
export function recoverSlots(components, pkgDir) {
  let added = 0
  for (const c of components) {
    if (!c.slotsPartial) continue
    const file = shippedModule(c.modulePath, pkgDir)
    if (!file) continue
    const source = fs.readFileSync(file, 'utf8')
    const have = new Set(c.slots.map(s => s.name))
    for (const m of source.matchAll(/<slot(?:\s+[^>]*?\bname=["']([\w-]+)["'])?[^>]*>/g)) {
      const name = m[1] || ''
      if (have.has(name)) continue
      have.add(name)
      c.slots.push({ name, description: name ? '' : 'Default slot.', fromSource: true })
      added++
    }
  }
  return added
}

// What a page loads to use the elements: the package's browser bundle and its stylesheets.
// `script` in the config names the file instead, for a library whose elements are defined by a
// script it doesn't ship in the package (one loaded from the vendor's CDN, saved locally).
function runtimeAssets(pkgDir, pkg, projectRoot, cssFiles, configured) {
  const rel = f => path.relative(projectRoot, f)
  const candidates = [pkg.unpkg, pkg.jsdelivr, pkg.browser, pkg.module, pkg.exports?.['.']?.default, pkg.main].filter(v => typeof v === 'string')
  const script = configured || candidates.map(c => path.join(pkgDir, c)).find(f => fs.existsSync(f))
  let module = false
  if (script && fs.existsSync(script)) {
    const text = fs.readFileSync(script, 'utf8')
    module = /(^|[;\s}])(export\s*[{*]|export\s+(default|const|class|function)|import\s*[{*"'])/m.test(text.slice(-4000)) || /^\s*import\s/m.test(text.slice(0, 4000))
  }
  return { script: script ? rel(script) : null, module, styles: cssFiles.map(rel) }
}

/**
 * @param {Record<string, any>} config
 * @param {{ projectRoot?: string, log?: import('../../types.js').Log }} [options]
 */
export async function extractHtmlCatalog(config, { projectRoot = config.baseDir, log = _ => {} } = {}) {
  const abs = p => (path.isAbsolute(p) ? p : path.join(config.baseDir, p))
  const resolved = resolvePackage(config.target, projectRoot)
  const { pkgDir, pkg } = resolved
  const diagnostics = []

  // 1. Components from the manifest, attribute types through the declarations.
  const dtsFiles = (config.types || []).length ? globFiles(config.types.map(abs), { ignore: ['**/node_modules/**'] }) : []
  const aliases = readTypeAliases(dtsFiles)
  const manifestPath = abs(config.manifest)
  const { components, tags, schemaVersion, diagnostics: manifestDiagnostics } = readManifest(manifestPath, aliases)
  diagnostics.push(...manifestDiagnostics)
  for (const c of components) {
    c.allowed = c.status === 'stable' || (c.status === 'experimental' && config.includeExperimental) || (c.status === 'deprecated' && config.includeDeprecated)
  }
  const recovered = recoverSlots(components, pkgDir)
  if (recovered) log(`Slots: ${recovered} found in the shipped modules that the manifest does not list`)
  log(`Manifest ${path.relative(projectRoot, manifestPath)} (schema ${schemaVersion}): ${components.length} custom elements; ${aliases.size} named types from ${dtsFiles.length} declaration files`)

  // 2. Utility classes.
  const utilityFiles = (config.utilities || []).map(abs).filter(f => fs.existsSync(f))
  const utilities = new Map() // class -> file
  for (const f of utilityFiles) for (const cls of utilityClasses(fs.readFileSync(f, 'utf8'))) if (!utilities.has(cls)) utilities.set(cls, path.relative(projectRoot, f))
  log(`Utility classes: ${utilities.size} from ${utilityFiles.length} stylesheets`)

  // 3. Examples from docs.
  const byTag = new Map(components.map(c => [c.tag, c]))
  const prefix = commonPrefix(tags)
  const policy = {
    allowedHtmlElements: config.allowedHtmlElements,
    escapeHatchAttributes: config.escapeHatchAttributes,
    inlineSvgIcons: config.inlineSvgIcons,
    includeExperimental: config.includeExperimental,
    includeDeprecated: config.includeDeprecated,
  }
  const { examples, errors } = extractHtmlDocs({ files: config.docs, baseDir: pkgDir, components: byTag, utilities: new Set(utilities.keys()), policy, tagPrefix: prefix })
  diagnostics.push(...errors)
  log(`Parsed ${config.docs.length} docs files -> ${examples.length} html examples (${examples.filter(e => e.clean).length} on-system)`)

  const tokenFiles = (config.tokens || []).map(abs).filter(f => fs.existsSync(f))
  return {
    designSystem: {
      name: pkg.name,
      version: pkg.version,
      source: path.relative(projectRoot, pkgDir) || '.',
      typesDir: path.relative(projectRoot, pkgDir) || '.',
      propSource: 'custom-elements-manifest',
      manifest: path.relative(projectRoot, manifestPath),
      tagPrefix: prefix,
      runtime: runtimeAssets(pkgDir, pkg, projectRoot, [...tokenFiles, ...utilityFiles], config.script && abs(config.script)),
    },
    policy,
    components,
    hooks: [],
    companions: {},
    attributeSets: { global: GLOBAL_ATTRIBUTES },
    examples,
    stats: { storyFiles: 0, stories: 0, docSnippets: examples.length },
    diagnostics,
    extras: {
      utilities: Object.fromEntries([...utilities].sort(([a], [b]) => a.localeCompare(b))),
    },
  }
}
