// React config detection: type declarations (or JS sources for react-docgen), Storybook stories
// and docs next to the source, token files, and companion packages such as icon sets. Also the
// React policy defaults that dsnative.config.json can override.
import fs from 'node:fs'
import path from 'node:path'
import fg from 'fast-glob'
import { resolvePackage, findEntryPoints } from '../../ingest/resolve.js'
import { findTokenFilesIn, IGNORE } from '../../ingest/files.js'
import { listExports } from './ingest/components.js'

export const REACT_DEFAULTS = {
  // Props that let callers bypass the system's styling. Violations by default.
  escapeHatchProps: ['className', 'style', 'sx', 'css', 'styles', 'classNames', 'dangerouslySetInnerHTML', 'UNSAFE_className', 'UNSAFE_style'],
  // Polymorphic props are allowed only where the catalog types them as a closed enum
  // (e.g. a Heading's as="h2"); open element/component types are escape hatches.
  polymorphicProps: ['as', 'forwardedAs', 'component'],
  allowedHtmlElements: [],
  // Open polymorphic props may still take these values (a heading level changes semantics only).
  polymorphicAllowedValues: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
  // ...and any non-interactive element the library's stories pass to that component (Text as="p").
  allowStoryPolymorphicValues: true,
  // Raw px/rem values are allowed on props and data keys named *width, *height, *size.
  allowRawSizesOnSizeProps: true,
  // <item.icon /> and other components chosen at runtime are allowed; types check their props.
  allowDynamicComponents: true,
  // On components whose types accept any prop, accept props the library's own stories use.
  allowStoryPropsOnOpenTypes: true,
  // Extra props to allow per component id, e.g. { "Stack.Item": ["grow"] }.
  propOverrides: {},
  includeExperimental: true,
  includeDeprecated: false,
  maxExamplesPerComponent: 6,
}

/** Config keys only React design systems have, with their types (see src/config-schema.js). */
export const REACT_CONFIG_KEYS = {
  typesFrom: 'string',
  setup: 'string',
  companionPackages: 'strings',
  escapeHatchProps: 'strings',
  polymorphicProps: 'strings',
  polymorphicAllowedValues: 'strings',
  allowStoryPolymorphicValues: 'boolean',
  allowRawSizesOnSizeProps: 'boolean',
  allowDynamicComponents: 'boolean',
  allowStoryPropsOnOpenTypes: 'boolean',
}

/**
 * Detect a config for a target (npm package name, package directory or repo checkout).
 * projectRoot is where node_modules are resolved from.
 */
export function detectReactConfig(target, projectRoot = process.cwd()) {
  const notes = []
  const resolved = resolvePackage(target, projectRoot)
  /** @type {Record<string, any>} */
  const cfg = { target, framework: 'react', ...REACT_DEFAULTS }

  // Declarations: a repo checkout often has no built types. Fall back to the installed
  // package of the same name.
  const entries = findEntryPoints(resolved)
  if (!entries.some(e => e.typesFile)) {
    try {
      const installed = resolvePackage(resolved.name, projectRoot)
      if (installed.pkgDir !== resolved.pkgDir && findEntryPoints(installed).some(e => e.typesFile)) {
        cfg.typesFrom = resolved.name
        notes.push(`No built type declarations in ${target}; using installed ${resolved.name}@${installed.version} for types.`)
        if (installed.version !== resolved.version) notes.push(`WARNING: source version ${resolved.version} differs from installed ${installed.version}.`)
      }
    } catch {
      notes.push(`No type declarations found; prop types will be read from source with react-docgen.`)
    }
  }

  // Stories and docs live next to the source.
  const storyGlob = '**/*.stories.{tsx,jsx,ts,js,mdx}'
  const stories = fg.sync([storyGlob], { cwd: resolved.pkgDir, ignore: IGNORE })
  cfg.stories = stories.length ? [path.join(path.relative(projectRoot, resolved.pkgDir) || '.', '**/*.stories.{tsx,jsx,ts,js}')] : []
  notes.push(stories.length ? `Found ${stories.length} story files.` : 'No Storybook stories found; examples will come from docs only.')
  const docs = fg.sync(['**/*.{md,mdx}'], { cwd: resolved.pkgDir, ignore: [...IGNORE, '**/CHANGELOG.md'] })
  cfg.docs = docs.length ? [path.join(path.relative(projectRoot, resolved.pkgDir) || '.', '**/*.{md,mdx}')] : []

  // Tokens: own files first, then token packages among dependencies.
  const tokenFiles = findTokenFilesIn(resolved.pkgDir).filter(f => !path.relative(resolved.pkgDir, f).split(path.sep).includes('node_modules'))
  const deps = Object.keys({ ...(resolved.pkg.dependencies || {}), ...(resolved.pkg.peerDependencies || {}) })
  const typesPkg = cfg.typesFrom ? resolvePackage(cfg.typesFrom, projectRoot) : resolved
  const allDeps = new Set([...deps, ...Object.keys(typesPkg.pkg.dependencies || {})])
  const tokenPkgs = []
  for (const dep of allDeps) {
    if (!/(token|primitive|theme|design|foundation|style-dictionary)/i.test(dep)) continue
    try {
      const d = resolvePackage(dep, projectRoot)
      const files = findTokenFilesIn(d.pkgDir)
      if (files.length) { tokenPkgs.push(dep); tokenFiles.push(...files) }
    } catch { notes.push(`Token package ${dep} is a dependency but not installed.`) }
  }
  cfg.tokens = [...new Set(tokenFiles)].map(f => path.relative(projectRoot, f))
  notes.push(`Token sources: ${tokenFiles.length} files${tokenPkgs.length ? ` (from ${tokenPkgs.join(', ')})` : ''}.`)

  // Companion packages: dependencies the stories import (e.g. icon sets).
  const companions = new Set()
  const depSet = new Set([...allDeps].filter(d => !/^(react|react-dom|react-is)$/.test(d) && !d.startsWith('@types/')))
  for (const f of stories.slice(0, 400)) {
    const text = fs.readFileSync(path.join(resolved.pkgDir, f), 'utf8')
    for (const m of text.matchAll(/from\s+['"]([^'"]+)['"]/g)) {
      const src = m[1]
      const pkgName = src.startsWith('@') ? src.split('/').slice(0, 2).join('/') : src.split('/')[0]
      if (depSet.has(pkgName) && pkgName !== resolved.name) companions.add(pkgName)
    }
  }
  // Keep only packages that mostly export components (icon sets, illustration sets);
  // utility libraries used inside stories are not part of the design system surface.
  const companionCandidates = [...companions]
  cfg.companionPackages = companionCandidates.filter(name => {
    try {
      const cp = resolvePackage(name, projectRoot)
      const entry = findEntryPoints(cp).find(e => e.subpath === '.' && e.typesFile)
      if (!entry) return false
      const names = listExports(entry.typesFile)
      const upper = names.filter(n => /^[A-Z]/.test(n))
      return upper.length >= 5 && upper.length / Math.max(names.length, 1) >= 0.6
    } catch { return false }
  })
  if (cfg.companionPackages.length) notes.push(`Companion packages (component sets used by stories): ${cfg.companionPackages.join(', ')}.`)
  const skipped = companionCandidates.filter(c => !cfg.companionPackages.includes(c))
  if (skipped.length) notes.push(`Ignored utility packages imported by stories: ${skipped.join(', ')}.`)

  return { raw: cfg, notes }
}
