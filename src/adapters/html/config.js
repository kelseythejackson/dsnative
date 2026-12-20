// Config detection for web component libraries: a package that ships a Custom Elements Manifest
// (custom-elements.json). Screens are plain HTML built from the library's custom elements, the
// native content elements around them, and the library's own utility classes.
import fs from 'node:fs'
import path from 'node:path'
import fg from 'fast-glob'
import { resolvePackage } from '../../ingest/resolve.js'
import { findTokenFilesIn, IGNORE } from '../../ingest/files.js'

export const HTML_DEFAULTS = {
  // Native elements a screen may use around the custom elements: text, structure, lists, tables,
  // media, links, and form for grouping fields that submit together. span is allowed as an inline
  // wrapper (libraries put text in slots with it: <span slot="summary">); div is left out on
  // purpose: layout comes from the library's components and utility classes.
  allowedHtmlElements: [
    'p', 'span', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'section', 'article', 'header', 'footer', 'nav', 'main', 'aside',
    'ul', 'ol', 'li', 'dl', 'dt', 'dd', 'figure', 'figcaption', 'blockquote', 'hr', 'br',
    'strong', 'em', 'b', 'i', 'small', 'code', 'kbd', 'pre', 'abbr', 'time', 'mark', 'sub', 'sup',
    'a', 'img', 'picture', 'source', 'table', 'caption', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'colgroup', 'col',
  ],
  // `class` is allowed only with the library's utility classes; `style` never.
  escapeHatchAttributes: ['style'],
  // Inline SVG icons inside the library's elements (a button's start slot, say), drawn with plain
  // shape elements. An <svg> outside a component, or one with <foreignObject> or <script>, is not.
  inlineSvgIcons: true,
  includeExperimental: true,
  includeDeprecated: false,
  maxExamplesPerComponent: 6,
}

/** Config keys only web component libraries have, with their types (see src/config-schema.js). */
export const HTML_CONFIG_KEYS = {
  manifest: 'string',
  types: 'strings',
  utilities: 'strings',
  script: 'string',
  escapeHatchAttributes: 'strings',
  inlineSvgIcons: 'boolean',
  allowedClasses: 'strings',
}

// Prose about how to work on the library, or specs that show what not to do, is not usage.
const DOC_IGNORE = [...IGNORE, '**/CHANGELOG.md', '**/CLAUDE.md', '**/AGENTS.md', '**/*.spec.md', '**/.changeset/**', '**/.claude/**', '**/.github/**']

/** The manifest path a package declares (package.json "customElements"), or the conventional one. */
export function findManifest(pkgDir, pkg) {
  for (const rel of [pkg.customElements, 'custom-elements.json', 'dist/custom-elements.json'].filter(Boolean)) {
    const abs = path.join(pkgDir, rel)
    if (fs.existsSync(abs)) return abs
  }
  return null
}

export function recognizesHtml(target, projectRoot) {
  try {
    const { pkgDir, pkg } = resolvePackage(target, projectRoot)
    return !!findManifest(pkgDir, pkg)
  } catch { return false }
}

// CSS files the package exports, by what their export path says they are.
function exportedCss(pkgDir, pkg, pattern) {
  const out = []
  for (const [key, value] of Object.entries(pkg.exports || {})) {
    if (!pattern.test(key)) continue
    const file = typeof value === 'string' ? value : value?.default || value?.style || value?.import
    if (file && /\.css$/.test(file) && fs.existsSync(path.join(pkgDir, file))) out.push(path.join(pkgDir, file))
  }
  return out
}

export function detectHtmlConfig(target, projectRoot = process.cwd()) {
  const notes = []
  const resolved = resolvePackage(target, projectRoot)
  const { pkgDir, pkg } = resolved
  const rel = f => path.relative(projectRoot, f) || '.'
  const manifest = findManifest(pkgDir, pkg)
  /** @type {Record<string, any>} */
  const cfg = { target, framework: 'html', ...HTML_DEFAULTS, manifest: rel(manifest) }
  notes.push(`Custom Elements Manifest: ${rel(manifest)}.`)

  // Type declarations resolve named attribute types (variant: MinnowButtonVariant) to their values.
  const typesEntry = pkg.types || pkg.typings
  if (typesEntry && fs.existsSync(path.join(pkgDir, typesEntry))) {
    cfg.types = [path.join(rel(path.dirname(path.join(pkgDir, typesEntry))), '**/*.d.ts')]
    notes.push(`Type declarations: ${cfg.types[0]} (for named attribute types).`)
  } else {
    cfg.types = []
    notes.push('No type declarations; named attribute types will be treated as free text.')
  }

  // Docs: Markdown and MDX with html code blocks.
  const docs = fg.sync(['**/*.{md,mdx}'], { cwd: pkgDir, ignore: DOC_IGNORE })
  cfg.docs = docs.map(f => rel(path.join(pkgDir, f)))
  notes.push(`Docs: ${docs.length} Markdown/MDX files (html code blocks become examples).`)

  // Tokens: a tokens stylesheet the package exports, else token-like CSS in the source.
  let tokenFiles = exportedCss(pkgDir, pkg, /token/i)
  if (!tokenFiles.length) tokenFiles = findTokenFilesIn(pkgDir).filter(f => !/(^|[\\/])(node_modules|dist)[\\/]/.test(path.relative(pkgDir, f)))
  cfg.tokens = tokenFiles.map(rel)
  notes.push(`Token sources: ${tokenFiles.length} files.`)

  // Utility classes: stylesheets the package exports as utilities, else any utilities folder.
  let utilityFiles = exportedCss(pkgDir, pkg, /utilit/i)
  if (!utilityFiles.length) utilityFiles = fg.sync(['**/utilities/*.css', '**/utilities.css'], { cwd: pkgDir, absolute: true, ignore: [...IGNORE] })
  cfg.utilities = utilityFiles.map(rel)
  notes.push(utilityFiles.length ? `Utility classes from: ${cfg.utilities.join(', ')}.` : 'No utility stylesheets; the class attribute will not be allowed.')

  return { raw: cfg, notes }
}
