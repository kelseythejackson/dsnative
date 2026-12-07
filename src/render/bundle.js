// Bundle a generated screen with esbuild: the screen module, wrapped in the design system's
// providers, mounted with react-dom. Used by the headless render check and the preview.
import path from 'node:path'
import * as esbuild from 'esbuild'
import { buildIndex } from '../validate/rules.js'

// What the screen module itself may import: the catalog's entry points, its companion packages
// (icons) and React. Everything else, including relative and absolute paths, is refused here
// as well as by the validator, so code that never passed validation (an edited screen sent to
// the studio's re-check) still cannot pull files off disk into the bundle.
const REACT_SPECIFIERS = ['react', 'react/jsx-runtime', 'react/jsx-dev-runtime']
const allowedCache = new WeakMap()
export function allowedImports(catalog) {
  if (!allowedCache.has(catalog)) {
    const index = buildIndex(catalog)
    allowedCache.set(catalog, new Set([...REACT_SPECIFIERS, ...index.exportsByPath.keys(), ...index.companions.keys()]))
  }
  return allowedCache.get(catalog)
}

/**
 * Providers the app shell would supply. Taken from the catalog: stable provider components
 * with no required props, theme providers outermost. `override` (ids) wins when given.
 */
export function pickProviders(catalog, override) {
  const comps = Object.values(catalog.components)
  if (override) return override.map(id => catalog.components[id]).filter(Boolean)
  return comps
    .filter(c => c.role === 'provider' && c.status === 'stable' && !c.parent && !c.props.some(p => p.required))
    .sort((a, b) => (/theme/i.test(b.name) ? 1 : 0) - (/theme/i.test(a.name) ? 1 : 0) || a.name.localeCompare(b.name))
}

function entrySource(providers, { mountId = 'root', hooks = true } = {}) {
  const byPath = new Map()
  for (const p of providers) {
    if (!byPath.has(p.importPath)) byPath.set(p.importPath, [])
    byPath.get(p.importPath).push(p.exportName || p.name)
  }
  const imports = [...byPath].map(([src, names], i) => `import { ${names.map((n, j) => `${n} as P${i}_${j}`).join(', ')} } from ${JSON.stringify(src)}`)
  const aliases = [...byPath].flatMap(([, names], i) => names.map((_, j) => `P${i}_${j}`))
  const open = aliases.map(a => `<${a}>`).join('')
  const close = [...aliases].reverse().map(a => `</${a}>`).join('')
  return `
import * as React from 'react'
import { createRoot } from 'react-dom/client'
${imports.join('\n')}
import Screen from 'dsgen:screen'
const report = (kind, error) => { const r = (window.__dsgen ||= { errors: [] }); r.errors.push({ kind, message: String(error && error.message || error), stack: String(error && error.stack || '').split('\\n').slice(0, 6).join('\\n') }) }
${hooks ? '' : '/* no hooks */'}
const root = createRoot(document.getElementById(${JSON.stringify(mountId)}), {
  onUncaughtError: e => report('uncaught', e),
  onCaughtError: e => report('caught', e),
  onRecoverableError: e => report('recoverable', e),
})
root.render(${open}<Screen />${close})
window.__dsgen ||= { errors: [] }
window.__dsgen.mounted = true
`
}

/**
 * Returns { js, css, errors }. `platform`: 'browser'. `cssMode`: 'bundle' keeps the CSS,
 * 'empty' drops it (headless check).
 */
export async function bundleScreen(code, { catalog, projectRoot = process.cwd(), lang = 'jsx', providers, cssMode = 'bundle', minify = false } = {}) {
  const provs = pickProviders(catalog, providers)
  const allowed = allowedImports(catalog)
  const screenPlugin = {
    name: 'dsgen-screen',
    setup(build) {
      build.onResolve({ filter: /^dsgen:screen$/ }, () => ({ path: 'screen', namespace: 'dsgen' }))
      build.onResolve({ filter: /.*/, namespace: 'dsgen' }, args => {
        if (allowed.has(args.path)) return undefined // resolved normally from projectRoot
        return { errors: [{ text: `Import '${args.path}' is outside the catalog and was not bundled.` }] }
      })
      build.onLoad({ filter: /.*/, namespace: 'dsgen' }, () => ({ contents: code, loader: lang === 'tsx' ? 'tsx' : 'jsx', resolveDir: projectRoot }))
    },
  }
  try {
    const result = await esbuild.build({
      stdin: { contents: entrySource(provs), loader: 'jsx', resolveDir: projectRoot, sourcefile: 'dsgen-entry.jsx' },
      bundle: true,
      write: false,
      outdir: path.join(projectRoot, '.dsgen', 'out'),
      format: 'iife',
      platform: 'browser',
      jsx: 'automatic',
      minify,
      sourcemap: false,
      logLevel: 'silent',
      define: { 'process.env.NODE_ENV': '"development"' },
      loader: { '.css': cssMode === 'empty' ? 'empty' : 'css', '.svg': 'dataurl', '.png': 'dataurl', '.woff': 'dataurl', '.woff2': 'dataurl' },
      plugins: [screenPlugin],
    })
    const js = result.outputFiles.find(f => f.path.endsWith('.js'))?.text || ''
    const css = result.outputFiles.find(f => f.path.endsWith('.css'))?.text || ''
    return { js, css, errors: [], providers: provs.map(p => p.id) }
  } catch (e) {
    const errors = (e.errors || [{ text: e.message }]).map(x => ({ kind: 'build', message: x.text, line: x.location?.line ?? null }))
    return { js: '', css: '', errors, providers: provs.map(p => p.id) }
  }
}
