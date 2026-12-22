// Bundle a generated screen with esbuild: the screen module, wrapped in the design system's
// providers, mounted with react-dom. Used by the headless render check and the preview.
import fs from 'node:fs'
import path from 'node:path'
import * as esbuild from 'esbuild'
import { metafileInputs } from '../../gallery/licenses.js'
import { buildIndex } from './validate/rules.js'

// What the screen module itself may import: the catalog's entry points, its companion packages
// (icons) and React. Everything else, including relative and absolute paths, is refused here
// as well as by the validator, so code that never passed validation (an edited screen sent to
// the studio's re-check) still cannot pull files off disk into the bundle.
const REACT_SPECIFIERS = ['react', 'react/jsx-runtime', 'react/jsx-dev-runtime']
const UNRESOLVED = /^Could not resolve "([^"]+)"/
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
    .filter(c => c.role === 'provider' && c.status === 'stable' && !c.parent && !c.group && !c.props.some(p => p.required))
    .sort((a, b) => (/theme/i.test(b.name) ? 1 : 0) - (/theme/i.test(a.name) ? 1 : 0) || a.name.localeCompare(b.name))
}

/**
 * The project's setup module: a file the user writes that exports `Wrapper`, for providers that
 * need props (a theme object, say). It is the user's own code, so unlike a screen it may import
 * anything. Returns its absolute path, or null when there is none.
 */
const setupFile = (setup, projectRoot) => (setup ? path.resolve(projectRoot, setup) : null)

const ENTRY = 'dsnative-entry.jsx'

/** A build that failed because of the setup module, not the screen: a setup problem. */
function setupFailure(setup, projectRoot, errors) {
  if (!setup) return null
  const fail = message => ({ js: '', css: '', environment: true, errors: [{ kind: 'build', message, line: null }], providers: [] })
  if (!fs.existsSync(setupFile(setup, projectRoot))) return fail(`The setup module ${setup} does not exist ("setup" in dsnative.config.json, looked for in ${projectRoot}).`)
  if (errors.some(e => /^No matching export .* for import "Wrapper"/.test(e.text))) return fail(`The setup module ${setup} must export a component named Wrapper: export function Wrapper({ children }) { … }`)
  // Errors in the screen are its own fault; ones in the entry or an installed package are
  // reported as they are without a setup module. esbuild names a virtual file 'dsnative:<path>'.
  const inScreen = e => !!e.location?.file.startsWith('dsnative:')
  const own = errors.filter(e => e.location && !inScreen(e) && path.basename(e.location.file) !== ENTRY && !/(^|[\\/])node_modules[\\/]/.test(e.location.file))
  if (!own.length || errors.some(inScreen)) return null
  return fail(`The setup module ${setup} did not bundle:\n${own.map(e => `  ${path.basename(e.location.file)}:${e.location.line}: ${e.text}`).join('\n')}`)
}

/** Import lines for what wraps a screen, and the JSX that opens and closes it. */
function providerParts(providers, setupPath) {
  if (setupPath) return { imports: [`import { Wrapper as SetupWrapper } from ${JSON.stringify(setupPath)}`], open: '<SetupWrapper>', close: '</SetupWrapper>' }
  const byPath = new Map()
  for (const p of providers) {
    if (!byPath.has(p.importPath)) byPath.set(p.importPath, [])
    byPath.get(p.importPath).push(p.exportName || p.name)
  }
  const imports = [...byPath].map(([src, names], i) => `import { ${names.map((n, j) => `${n} as P${i}_${j}`).join(', ')} } from ${JSON.stringify(src)}`)
  const aliases = [...byPath].flatMap(([, names], i) => names.map((_, j) => `P${i}_${j}`))
  return { imports, open: aliases.map(a => `<${a}>`).join(''), close: [...aliases].reverse().map(a => `</${a}>`).join('') }
}

function entrySource(providers, { mountId = 'root', hooks = true, setupPath = null } = {}) {
  const { imports, open, close } = providerParts(providers, setupPath)
  return `
import * as React from 'react'
import { createRoot } from 'react-dom/client'
${imports.join('\n')}
import Screen from 'dsnative:screen'
const report = (kind, error) => { const r = (window.__dsnative ||= { errors: [] }); r.errors.push({ kind, message: String(error && error.message || error), stack: String(error && error.stack || '').split('\\n').slice(0, 6).join('\\n') }) }
${hooks ? '' : '/* no hooks */'}
const root = createRoot(document.getElementById(${JSON.stringify(mountId)}), {
  onUncaughtError: e => report('uncaught', e),
  onCaughtError: e => report('caught', e),
  onRecoverableError: e => report('recoverable', e),
})
root.render(${open}<Screen />${close})
window.__dsnative ||= { errors: [] }
window.__dsnative.mounted = true
`
}

// For `dsnative doctor`: the module's default export is { id: () => element }, and the page mounts
// them one by one, each in its own root inside the providers.
function probeEntrySource(providers, setupPath) {
  const { imports, open, close } = providerParts(providers, setupPath)
  return `
import * as React from 'react'
import { createRoot } from 'react-dom/client'
${imports.join('\n')}
import probes from 'dsnative:screen'
window.__dsnativeProbe = { mount(id, host, report) {
  const Probe = id === null ? () => null : probes[id]
  const root = createRoot(host, { onUncaughtError: report, onCaughtError: report, onRecoverableError: () => {} })
  root.render(${open}<Probe />${close})
  return () => root.unmount()
} }
`
}

/**
 * Returns { js, css, errors }. `platform`: 'browser'. `cssMode`: 'bundle' keeps the CSS,
 * 'empty' drops it (headless check). `environment` is true when a package could not be found:
 * a setup problem, since the screen's own imports are limited to the catalog's.
 * @param {string} code
 * @param {import('../../types.js').ScreenOptions & { cssMode?: string, minify?: boolean, probes?: boolean }} [options]
 */
export async function bundleScreen(code, { catalog, projectRoot = process.cwd(), lang = 'jsx', providers, setup, cssMode = 'bundle', minify = false, probes = false } = {}) {
  const provs = setup ? [] : pickProviders(catalog, providers)
  const setupPath = setupFile(setup, projectRoot)
  const allowed = allowedImports(catalog)
  const screenPlugin = {
    name: 'dsnative-screen',
    setup(build) {
      build.onResolve({ filter: /^dsnative:screen$/ }, () => ({ path: 'screen', namespace: 'dsnative' }))
      build.onResolve({ filter: /.*/, namespace: 'dsnative' }, args => {
        if (allowed.has(args.path)) return undefined // resolved normally from projectRoot
        return { errors: [{ text: `Import '${args.path}' is outside the catalog and was not bundled.` }] }
      })
      build.onLoad({ filter: /.*/, namespace: 'dsnative' }, () => ({ contents: code, loader: lang === 'tsx' ? 'tsx' : 'jsx', resolveDir: projectRoot }))
    },
  }
  try {
    const result = await esbuild.build({
      stdin: { contents: probes ? probeEntrySource(provs, setupPath) : entrySource(provs, { setupPath }), loader: 'jsx', resolveDir: projectRoot, sourcefile: ENTRY },
      bundle: true,
      write: false,
      outdir: path.join(projectRoot, '.dsnative', 'out'),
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
    const broken = setupFailure(setup, projectRoot, e.errors || [])
    if (broken) return broken
    const errors = (e.errors || [{ text: e.message }]).map(x => ({ kind: 'build', message: x.text, line: x.location?.line ?? null }))
    const missing = [...new Set(errors.map(x => x.message.match(UNRESOLVED)?.[1]).filter(Boolean))]
    // An import the bundler refused, or a syntax error, is the code's fault and is reported first.
    if (missing.length && errors.every(x => UNRESOLVED.test(x.message))) {
      return { js: '', css: '', environment: true, errors: [{ kind: 'build', message: `Could not find ${missing.join(', ')} from ${projectRoot}. Install what is missing there, then try again.`, line: null }], providers: provs.map(p => p.id) }
    }
    return { js: '', css: '', errors, providers: provs.map(p => p.id) }
  }
}

/**
 * Several screens in one script, for a static gallery: the library is bundled once, each screen
 * is loaded lazily (a screen whose module throws breaks only itself), and the page picks one with
 * <html data-screen="id">. Minified, production React. Returns { js, css, errors, inputs, failed } where
 * `inputs` are the files bundled (for licence notices) and
 * `failed` maps the ids of screens that did not build to their errors; they are left out.
 * @param {any[]} screens
 * @param {import('../../types.js').ScreenOptions} [options]
 */
export async function bundleScreenSet(screens, { catalog, projectRoot = process.cwd(), providers, setup } = {}) {
  const provs = setup ? [] : pickProviders(catalog, providers)
  const allowed = allowedImports(catalog)
  const failed = {}
  const build = async list => {
    const byId = new Map(list.map(s => [s.id, s]))
    const { imports, open, close } = providerParts(provs, setupFile(setup, projectRoot))
    const entry = `
import * as React from 'react'
import { createRoot } from 'react-dom/client'
${imports.join('\n')}
const screens = {
${list.map(s => `  ${JSON.stringify(s.id)}: () => import(${JSON.stringify('dsnative:screen/' + s.id)}),`).join('\n')}
}
const report = (kind, error) => { const r = (window.__dsnative ||= { errors: [] }); r.errors.push({ kind, message: String(error && error.message || error) }) }
const load = screens[document.documentElement.dataset.screen]
if (!load) report('missing', 'No such screen in this bundle.')
else load().then(m => {
  const Screen = m.default
  createRoot(document.getElementById('root'), { onUncaughtError: e => report('uncaught', e), onCaughtError: e => report('caught', e) })
    .render(${open}<Screen />${close})
}, e => report('uncaught', e))
`
    const plugin = {
      name: 'dsnative-screens',
      setup(b) {
        b.onResolve({ filter: /^dsnative:screen\// }, args => ({ path: args.path.slice('dsnative:screen/'.length), namespace: 'dsnative' }))
        b.onResolve({ filter: /.*/, namespace: 'dsnative' }, args => (allowed.has(args.path) ? undefined : { errors: [{ text: `Import '${args.path}' is outside the catalog and was not bundled.` }] }))
        b.onLoad({ filter: /.*/, namespace: 'dsnative' }, args => { const s = byId.get(args.path); return { contents: s.code, loader: s.lang === 'tsx' ? 'tsx' : 'jsx', resolveDir: projectRoot } })
      },
    }
    const result = await esbuild.build({
      stdin: { contents: entry, loader: 'jsx', resolveDir: projectRoot, sourcefile: 'dsnative-gallery.jsx' },
      bundle: true, write: false, outdir: path.join(projectRoot, '.dsnative', 'out'), format: 'iife', platform: 'browser',
      jsx: 'automatic', minify: true, legalComments: 'eof', metafile: true, logLevel: 'silent',
      banner: { js: '/*! Third-party licences: LICENSES.txt beside this file. */' },
      define: { 'process.env.NODE_ENV': '"production"' },
      loader: { '.css': 'css', '.svg': 'dataurl', '.png': 'dataurl', '.woff': 'dataurl', '.woff2': 'dataurl' },
      plugins: [plugin],
    })
    return { js: result.outputFiles.find(f => f.path.endsWith('.js'))?.text || '', css: result.outputFiles.find(f => f.path.endsWith('.css'))?.text || '', inputs: metafileInputs(result.metafile) }
  }
  // Screens that do not build on their own are left out, so the rest still make a bundle.
  const ok = []
  for (const s of screens) {
    if (!s.code?.trim()) { failed[s.id] = ['No code.']; continue }
    const one = await bundleScreen(s.code, { catalog, projectRoot, lang: s.lang, providers, setup, cssMode: 'empty' })
    // A broken setup module breaks every screen, so there is no gallery to build.
    if (setup && one.environment) return { js: '', css: '', errors: one.errors, inputs: [], failed }
    if (one.errors.length) failed[s.id] = one.errors.map(e => e.message)
    else ok.push(s)
  }
  if (!ok.length) return { js: '', css: '', errors: [], inputs: [], failed }
  try {
    return { ...(await build(ok)), errors: [], failed }
  } catch (e) {
    return { js: '', css: '', errors: (e.errors || [{ text: e.message }]).map(x => ({ kind: 'build', message: x.text })), inputs: [], failed }
  }
}
