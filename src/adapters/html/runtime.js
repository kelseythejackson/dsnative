// The design system's runtime, ready for a page: its script bundled into one classic script
// (bare imports such as `lit` resolved from the package's own node_modules) and its stylesheets
// bundled into one. Built once per catalog; every render and preview reuses it. Only the
// library's own files are bundled: a screen is HTML, never part of the bundle.
import fs from 'node:fs'
import path from 'node:path'
import * as esbuild from 'esbuild'
import { probeInBrowser } from '../../render/browser.js'
import { metafileInputs } from '../../gallery/licenses.js'

const cache = new WeakMap() // catalog -> Map(projectRoot -> Promise<runtime>)

// Fonts and images referenced from the stylesheets are left out (every request from a rendered
// page is refused anyway); system fonts stand in.
/** @type {Record<string, import('esbuild').Loader>} */
const ASSET_LOADERS = Object.fromEntries(['.woff', '.woff2', '.ttf', '.otf', '.eot', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.avif', '.svg'].map(e => [e, 'empty']))

/** buildRuntime(catalog, projectRoot) -> Promise<{ js, css, errors, ms }> */
export function buildRuntime(catalog, projectRoot = process.cwd()) {
  if (!cache.has(catalog)) cache.set(catalog, new Map())
  const byRoot = cache.get(catalog)
  if (!byRoot.has(projectRoot)) {
    const building = build(catalog.designSystem?.runtime || {}, projectRoot)
    byRoot.set(projectRoot, building)
    // A failed build is tried again next time, so a library rebuilt meanwhile is picked up.
    building.then(r => { if (r.errors.length) byRoot.delete(projectRoot) }, () => byRoot.delete(projectRoot))
  }
  return byRoot.get(projectRoot)
}

/**
 * The same, minified and not cached: for files published with a static gallery. Keeps the
 * library's /*! licence comments and returns `inputs`, every file bundled, for its notices.
 */
export function buildRuntimeMinified(catalog, projectRoot = process.cwd()) {
  return build(catalog.designSystem?.runtime || {}, projectRoot, { minify: true })
}

async function build(runtime, projectRoot, { minify = false } = {}) {
  const t0 = Date.now()
  const errors = []
  const inputs = []
  // Published files keep licence comments and point to LICENSES.txt.
  /** @type {import('esbuild').BuildOptions} */
  const publish = minify ? { legalComments: 'eof', metafile: true } : { legalComments: 'none' }
  let js = ''
  let css = ''
  const script = runtime.script && path.resolve(projectRoot, runtime.script)
  if (!script || !fs.existsSync(script)) {
    errors.push({ kind: 'runtime', message: runtime.script ? `The design system's script is missing: ${runtime.script}. Build the library, then re-ingest.` : 'The catalog names no script that defines the elements (package.json main, module or exports).' })
  } else {
    // Importing everything keeps each module, so every element gets defined even where the
    // package marks modules as free of side effects.
    // Modules the entry leaves out (see checkRuntime) are imported after it.
    const extra = (runtime.modules || []).map(rel => `import ${JSON.stringify(path.resolve(projectRoot, rel))}\n`).join('')
    const entry = `import * as lib from ${JSON.stringify('./' + path.basename(script))}\n${extra}globalThis.__dsnativeLibrary = lib\n`
    try {
      const out = await esbuild.build({
        stdin: { contents: entry, resolveDir: path.dirname(script), sourcefile: 'dsnative-runtime.js', loader: 'js' },
        bundle: true, write: false, format: 'iife', platform: 'browser', target: 'es2022',
        minify, ...publish, logLevel: 'silent', define: { 'process.env.NODE_ENV': '"production"' },
        ...(minify && { banner: { js: '/*! Third-party licences: LICENSES.txt beside this file. */' } }),
      })
      js = out.outputFiles[0].text
      inputs.push(...metafileInputs(out.metafile))
    } catch (e) {
      for (const m of e.errors || [{ text: e.message }]) errors.push({ kind: 'runtime', message: `Bundling the design system's script failed: ${m.text}${m.location ? ` (${m.location.file}:${m.location.line})` : ''}` })
    }
  }
  for (const rel of runtime.styles || []) {
    const file = path.resolve(projectRoot, rel)
    if (!fs.existsSync(file)) { errors.push({ kind: 'runtime', message: `A design system stylesheet is missing: ${rel}` }); continue }
    try {
      const out = await esbuild.build({ entryPoints: [file], bundle: true, write: false, loader: ASSET_LOADERS, logLevel: 'silent', outdir: 'out', minify, ...publish })
      inputs.push(...metafileInputs(out.metafile))
      css += `/* ${rel} */\n${out.outputFiles.find(f => f.path.endsWith('.css'))?.text || ''}\n`
    } catch (e) {
      errors.push({ kind: 'runtime', message: `Bundling ${rel} failed: ${e.errors?.[0]?.text || e.message}` })
    }
  }
  return { js, css, errors, inputs, ms: Date.now() - t0 }
}

/**
 * Which of the manifest's elements the library's script never defines: a manifest built from
 * the source while the browser bundle is stale, say. Loads the script in headless Chromium.
 *
 * Some packages define only part of the library from their main entry and ship the rest as
 * modules of their own (Carbon's es/index.js leaves out cds-grid, cds-form and others). When
 * elements are missing and their source modules ship, the check adds those modules and loads
 * the script again; it keeps them if fewer elements are missing and nothing new throws.
 * -> { checked, defined, undefined: [tag], errors: [message], modules?: [path], ms }
 *    or { skipped: reason }
 */
export async function checkRuntime(catalog, projectRoot = process.cwd()) {
  const t0 = Date.now()
  const components = Object.values(catalog.components || {}).filter(c => (c.tag || c.id || '').includes('-'))
  const tags = components.map(c => c.tag || c.id)
  if (!tags.length) return { skipped: 'The manifest lists no custom elements.' }
  const runtime = catalog.designSystem?.runtime || {}
  const first = await probe(runtime, tags, projectRoot)
  if (first.skipped) return first
  let result = first
  let modules
  const pkgDir = catalog.designSystem?.source && path.resolve(projectRoot, catalog.designSystem.source)
  if (first.missing.length && pkgDir && !runtime.modules?.length) {
    const missing = new Set(first.missing)
    const found = [...new Set(components.filter(c => missing.has(c.tag || c.id)).map(c => shippedModule(c.modulePath, pkgDir)).filter(Boolean))]
    if (found.length) {
      const rel = found.map(f => path.relative(projectRoot, f).split(path.sep).join('/'))
      const second = await probe({ ...runtime, modules: rel }, tags, projectRoot)
      const newErrors = second.errors?.filter(e => !first.errors.includes(e)) || []
      if (!second.skipped && second.missing.length < first.missing.length && !newErrors.length) { result = second; modules = rel }
    }
  }
  return {
    checked: tags.length,
    defined: tags.length - result.missing.length,
    undefined: result.missing,
    errors: result.errors,
    ...(modules ? { modules } : {}),
    ms: Date.now() - t0,
  }
}

async function probe(runtime, tags, projectRoot) {
  const built = await build(runtime, projectRoot)
  if (built.errors.length) return { skipped: built.errors.map(e => e.message).join(' ') }
  let out
  try {
    out = await probeInBrowser({ scripts: [built.js], evaluate: list => list.filter(t => !customElements.get(t)), arg: tags })
  } catch (e) {
    return { skipped: e.message }
  }
  if (!out.result) return { skipped: out.errors.map(e => e.message).join(' ') || 'The check did not run.' }
  return { missing: out.result.sort(), errors: out.errors.map(e => e.message) }
}

/**
 * The shipped file for a manifest module path. Manifests often name the source
 * (./src/components/grid/grid.ts); the package ships it built (es/components/grid/grid.js).
 */
export function shippedModule(modulePath, pkgDir) {
  if (!modulePath) return null
  const rel = modulePath.replace(/^\.?\//, '')
  const js = rel.replace(/\.(ts|tsx|mts)$/, '.js')
  const under = js.replace(/^src\//, '')
  const candidates = [rel, js, ...['es', 'esm', 'dist', 'lib', 'build'].flatMap(d => [`${d}/${under}`, `${d}/src/${under}`])]
  for (const c of candidates) {
    const f = path.join(pkgDir, c)
    if (/\.(m?js)$/.test(f) && fs.existsSync(f) && !path.relative(pkgDir, f).startsWith('..')) return f
  }
  return null
}
