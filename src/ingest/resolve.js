// Locate a design system package and work out its public entry points.
// Works for an installed npm package name or a path to a package directory.
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const SKIP_SUBPATH = /(test|helper|internal|private|mock|fixture|codemod|generated|\.json$|\.css$|package\.json)/i
const DEPRECATED_SUBPATH = /(deprecated|legacy)/i
const EXPERIMENTAL_SUBPATH = /(experimental|next|unstable|labs|alpha|beta|canary|preview|drafts?)/i

export function resolvePackage(target, projectRoot = process.cwd()) {
  let pkgDir
  const asPath = path.resolve(projectRoot, target)
  if (fs.existsSync(path.join(asPath, 'package.json'))) {
    pkgDir = asPath
  } else {
    const require = createRequire(path.join(projectRoot, 'noop.js'))
    // Find package.json even when it is not listed in "exports".
    let dir = null
    for (const base of require.resolve.paths(target) || []) {
      const candidate = path.join(base, target)
      if (fs.existsSync(path.join(candidate, 'package.json'))) { dir = candidate; break }
    }
    if (!dir) throw new Error(`Cannot find package "${target}" from ${projectRoot}. Install it or pass a path.`)
    pkgDir = dir
  }
  const pkg = JSON.parse(fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8'))
  return { pkgDir: fs.realpathSync(pkgDir), pkg, name: pkg.name, version: pkg.version }
}

function typesFromCondition(value) {
  if (!value) return null
  if (typeof value === 'string') return /\.d\.[cm]?ts$/.test(value) ? value : null
  if (Array.isArray(value)) { for (const v of value) { const t = typesFromCondition(v); if (t) return t } return null }
  if (typeof value === 'object') {
    if (value.types) return typesFromCondition(value.types)
    for (const key of ['import', 'module', 'default', 'require', 'node', 'browser']) {
      const t = typesFromCondition(value[key]); if (t) return t
    }
  }
  return null
}

function sourceFromCondition(value) {
  if (!value) return null
  if (typeof value === 'string') return /\.(m?jsx?|tsx?)$/.test(value) && !/\.d\.ts$/.test(value) ? value : null
  if (Array.isArray(value)) { for (const v of value) { const t = sourceFromCondition(v); if (t) return t } return null }
  if (typeof value === 'object') {
    for (const key of ['import', 'module', 'default', 'require', 'browser', 'node']) {
      const t = sourceFromCondition(value[key]); if (t) return t
    }
  }
  return null
}

export function classifySubpath(subpath) {
  if (subpath === '.') return 'stable'
  if (DEPRECATED_SUBPATH.test(subpath)) return 'deprecated'
  if (EXPERIMENTAL_SUBPATH.test(subpath)) return 'experimental'
  return 'stable'
}

/**
 * Returns [{ importPath, subpath, status, typesFile|null, jsFile|null }]
 */
export function findEntryPoints({ pkgDir, pkg }) {
  const entries = []
  const exp = pkg.exports
  if (exp && typeof exp === 'object' && !Array.isArray(exp) && Object.keys(exp).some(k => k.startsWith('.'))) {
    for (const [subpath, value] of Object.entries(exp)) {
      if (subpath.includes('*') || SKIP_SUBPATH.test(subpath)) continue
      const types = typesFromCondition(value)
      const js = sourceFromCondition(value)
      if (!types && !js) continue
      entries.push(makeEntry(pkgDir, pkg, subpath, types, js))
    }
  } else {
    const types = pkg.types || pkg.typings || null
    const js = pkg.module || pkg.main || (typeof exp === 'string' ? exp : null) || 'index.js'
    entries.push(makeEntry(pkgDir, pkg, '.', types, js))
  }
  // Source-only packages (a repo checkout): fall back to src/index.*
  for (const e of entries) {
    if (!e.typesFile && !e.jsFile) {
      for (const f of ['src/index.ts', 'src/index.tsx', 'src/index.js', 'src/index.jsx', 'index.ts', 'index.js']) {
        const p = path.join(pkgDir, f)
        if (fs.existsSync(p)) { e.jsFile = p; break }
      }
    }
  }
  return entries
}

function makeEntry(pkgDir, pkg, subpath, types, js) {
  const abs = f => {
    if (!f) return null
    const p = path.join(pkgDir, f)
    return fs.existsSync(p) ? p : null
  }
  return {
    subpath,
    importPath: subpath === '.' ? pkg.name : `${pkg.name}/${subpath.replace(/^\.\//, '')}`,
    status: classifySubpath(subpath),
    typesFile: abs(types),
    jsFile: abs(js),
  }
}
