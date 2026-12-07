// The design system's runtime, ready for a page: its script bundled into one classic script
// (bare imports such as `lit` resolved from the package's own node_modules) and its stylesheets
// bundled into one. Built once per catalog; every render and preview reuses it. Only the
// library's own files are bundled: a screen is HTML, never part of the bundle.
import fs from 'node:fs'
import path from 'node:path'
import * as esbuild from 'esbuild'
import { probeInBrowser } from '../../render/browser.js'

const cache = new WeakMap() // catalog -> Map(projectRoot -> Promise<runtime>)

// Fonts and images referenced from the stylesheets are left out (every request from a rendered
// page is refused anyway); system fonts stand in.
const ASSET_LOADERS = Object.fromEntries(['.woff', '.woff2', '.ttf', '.otf', '.eot', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.avif', '.svg'].map(e => [e, 'empty']))

/** buildRuntime(catalog, projectRoot) -> Promise<{ js, css, errors, ms }> */
export function buildRuntime(catalog, projectRoot = process.cwd()) {
  if (!cache.has(catalog)) cache.set(catalog, new Map())
  const byRoot = cache.get(catalog)
  if (!byRoot.has(projectRoot)) byRoot.set(projectRoot, build(catalog.designSystem?.runtime || {}, projectRoot))
  return byRoot.get(projectRoot)
}

/** The same, minified and not cached: for files published with a static gallery. */
export function buildRuntimeMinified(catalog, projectRoot = process.cwd()) {
  return build(catalog.designSystem?.runtime || {}, projectRoot, { minify: true })
}

async function build(runtime, projectRoot, { minify = false } = {}) {
  const t0 = Date.now()
  const errors = []
  let js = ''
  let css = ''
  const script = runtime.script && path.resolve(projectRoot, runtime.script)
  if (!script || !fs.existsSync(script)) {
    errors.push({ kind: 'runtime', message: runtime.script ? `The design system's script is missing: ${runtime.script}. Build the library, then re-ingest.` : 'The catalog names no script that defines the elements (package.json main, module or exports).' })
  } else {
    // Importing everything keeps each module, so every element gets defined even where the
    // package marks modules as free of side effects.
    const entry = `import * as lib from ${JSON.stringify('./' + path.basename(script))}\nglobalThis.__dsnativeLibrary = lib\n`
    try {
      const out = await esbuild.build({
        stdin: { contents: entry, resolveDir: path.dirname(script), sourcefile: 'dsnative-runtime.js', loader: 'js' },
        bundle: true, write: false, format: 'iife', platform: 'browser', target: 'es2022',
        minify, legalComments: 'none', logLevel: 'silent', define: { 'process.env.NODE_ENV': '"production"' },
      })
      js = out.outputFiles[0].text
    } catch (e) {
      for (const m of e.errors || [{ text: e.message }]) errors.push({ kind: 'runtime', message: `Bundling the design system's script failed: ${m.text}${m.location ? ` (${m.location.file}:${m.location.line})` : ''}` })
    }
  }
  for (const rel of runtime.styles || []) {
    const file = path.resolve(projectRoot, rel)
    if (!fs.existsSync(file)) { errors.push({ kind: 'runtime', message: `A design system stylesheet is missing: ${rel}` }); continue }
    try {
      const out = await esbuild.build({ entryPoints: [file], bundle: true, write: false, loader: ASSET_LOADERS, logLevel: 'silent', outdir: 'out', minify })
      css += `/* ${rel} */\n${out.outputFiles.find(f => f.path.endsWith('.css'))?.text || ''}\n`
    } catch (e) {
      errors.push({ kind: 'runtime', message: `Bundling ${rel} failed: ${e.errors?.[0]?.text || e.message}` })
    }
  }
  return { js, css, errors, ms: Date.now() - t0 }
}

/**
 * Which of the manifest's elements the library's script never defines: a manifest built from
 * the source while the browser bundle is stale, say. Loads the script once in headless Chromium.
 * -> { checked, defined, undefined: [tag], errors: [message], ms } or { skipped: reason }
 */
export async function checkRuntime(catalog, projectRoot = process.cwd()) {
  const t0 = Date.now()
  const tags = Object.values(catalog.components || {}).map(c => c.tag || c.id).filter(t => t && t.includes('-'))
  if (!tags.length) return { skipped: 'The manifest lists no custom elements.' }
  const runtime = await build(catalog.designSystem?.runtime || {}, projectRoot)
  if (runtime.errors.length) return { skipped: runtime.errors.map(e => e.message).join(' ') }
  let probe
  try {
    probe = await probeInBrowser({ scripts: [runtime.js], evaluate: list => list.filter(t => !customElements.get(t)), arg: tags })
  } catch (e) {
    return { skipped: e.message }
  }
  if (!probe.result) return { skipped: probe.errors.map(e => e.message).join(' ') || 'The check did not run.' }
  const missing = probe.result.sort()
  return {
    checked: tags.length,
    defined: tags.length - missing.length,
    undefined: missing,
    errors: probe.errors.map(e => e.message),
    ms: Date.now() - t0,
  }
}
