// Find or build everything a command needs: config, catalog, policy. Rebuilds the catalog
// when it is missing, was built for another target, predates the config, or the installed
// design system's version changed.
import fs from 'node:fs'
import path from 'node:path'
import { assertConfig, detectConfig, loadConfig } from './config.js'
import { configKeysFor } from './config-schema.js'
import { buildCatalog, writeCatalog } from './ingest/index.js'
import { SCHEMA_VERSION, catalogProblem, readCatalog } from './catalog.js'
import { readJsonFile } from './json-file.js'
import { writeCatalogReport } from './report/catalog-report.js'
import { resolvePackage } from './ingest/resolve.js'
import { workspaceDir, configFile } from './names.js'

export function staleReason({ catalogPath, configPath, config, projectRoot }) {
  if (!fs.existsSync(catalogPath)) return 'no catalog yet'
  // A catalog is generated, so a damaged one is rebuilt rather than reported.
  let catalog
  try { catalog = readJsonFile(catalogPath) } catch { return 'the catalog file is damaged' }
  if (catalog?.schemaVersion !== undefined && catalog.schemaVersion !== SCHEMA_VERSION) return 'catalog format changed'
  if (catalogProblem(catalog)) return 'the catalog file is damaged'
  if (fs.existsSync(configPath) && fs.statSync(configPath).mtimeMs > fs.statSync(catalogPath).mtimeMs) return 'config changed since the catalog was built'
  if (config?.target) {
    const src = path.relative(projectRoot, path.resolve(projectRoot, config.target)) || '.'
    const fromName = !fs.existsSync(path.resolve(projectRoot, config.target))
    if (!fromName && catalog.designSystem.source !== src) return `catalog was built for ${catalog.designSystem.source}`
  }
  try {
    const installed = resolvePackage(path.resolve(projectRoot, catalog.designSystem.typesDir || catalog.designSystem.name), projectRoot)
    if (installed.version !== catalog.designSystem.version) return `${catalog.designSystem.name} changed from ${catalog.designSystem.version} to ${installed.version}`
  } catch { /* cannot tell; keep it */ }
  return null
}

/** Whether two targets name the same design system: the same string, or the same path. */
/**
 * A design system named on the command line, as the config file should hold it. A path is
 * relative to where the command runs, but the config's paths are relative to the config's own
 * folder, which --config can put elsewhere: rebase it. An absolute path and a package name are
 * kept as they are.
 * @param {string} target
 * @param {string} cwd
 * @param {string} projectRoot the config file's folder
 */
export function targetFor(target, cwd, projectRoot) {
  const abs = path.resolve(cwd, target)
  if (!fs.existsSync(abs) || path.isAbsolute(target)) return target
  const rel = path.relative(projectRoot, abs) || '.'
  if (path.isAbsolute(rel)) return rel // another drive (Windows)
  return rel.startsWith('.') ? rel : `./${rel}`
}

export function sameTarget(a, b, projectRoot) {
  if (!a || !b) return false
  return a === b || path.resolve(projectRoot, a) === path.resolve(projectRoot, b)
}

// Fields detection owns; everything else in a config is policy the user may have edited.
const DETECTED_FIELDS = ['framework', 'stories', 'docs', 'tokens', 'companionPackages', 'typesFrom', 'target']

/**
 * Write a freshly detected config. Re-detecting the same target keeps the user's policy edits;
 * a different target starts from that design system's defaults, and the old file is kept
 * beside it as <name>.bak. Returns { raw, replaced }.
 */
export function writeDetectedConfig({ configPath, detected, previous, projectRoot }) {
  const { baseDir, ...toWrite } = detected.raw
  const same = previous && sameTarget(previous.target, toWrite.target, projectRoot)
  if (same) {
    // Edits about to be carried over must be sound; nothing is written otherwise.
    assertConfig(previous, configPath)
    // A design system that changed framework leaves the old framework's settings behind.
    const keys = configKeysFor(toWrite.framework)
    for (const k of Object.keys(previous)) if (!DETECTED_FIELDS.includes(k) && Object.hasOwn(keys, k)) toWrite[k] = previous[k]
  }
  const replaced = previous && !same ? previous.target || '(no target)' : null
  if (replaced) fs.copyFileSync(configPath, configPath + '.bak')
  fs.mkdirSync(path.dirname(configPath), { recursive: true })
  fs.writeFileSync(configPath, JSON.stringify(toWrite, null, 2) + '\n')
  return { raw: toWrite, replaced }
}

/**
 * ensureWorkspace({ target, cwd, outDir, configPath, force, log })
 * -> { catalog, catalogPath, policy, projectRoot, rebuilt }
 */
export async function ensureWorkspace({ target, cwd = process.cwd(), outDir = workspaceDir(cwd), configPath = configFile(cwd), force = false, log = _ => {} }) {
  const projectRoot = path.dirname(configPath)
  if (target) target = targetFor(target, cwd, projectRoot)
  let raw = fs.existsSync(configPath) ? readJsonFile(configPath) : null
  if (!raw || (target && !sameTarget(raw.target, target, projectRoot)) || force) {
    if (!target) throw new Error('No dsnative.config.json here. Pass the design system to use: a package name or path.')
    log(`Detecting settings for ${target}…`)
    const detected = detectConfig(target, projectRoot)
    for (const n of detected.notes) log(`  · ${n}`)
    const written = writeDetectedConfig({ configPath, detected, previous: raw, projectRoot })
    log(`  · Wrote ${path.relative(cwd, configPath)}${written.replaced ? ` (it was for ${written.replaced}; the old one is in ${path.basename(configPath)}.bak)` : ''}`)
    raw = written.raw
  }
  assertConfig(raw, configPath)
  const catalogPath = path.join(outDir, 'catalog.json')
  const reason = force ? 'rebuild requested' : staleReason({ catalogPath, configPath, config: raw, projectRoot })
  let rebuilt = false
  if (reason) {
    log(`Building the catalog (${reason})…`)
    const config = loadConfig(configPath)
    const catalog = await buildCatalog(config, { projectRoot, log: m => log(`  · ${m}`) })
    writeCatalog(catalog, catalogPath)
    writeCatalogReport(catalog, path.join(outDir, 'catalog.html'))
    rebuilt = true
  }
  const catalog = readCatalog(catalogPath)
  return { catalog, catalogPath, policy: raw, projectRoot, outDir, rebuilt }
}
