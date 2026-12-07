// Find or build everything a command needs: config, catalog, policy. Rebuilds the catalog
// when it is missing, was built for another target, predates the config, or the installed
// design system's version changed.
import fs from 'node:fs'
import path from 'node:path'
import { detectConfig, loadConfig } from './config.js'
import { buildCatalog, writeCatalog, SCHEMA_VERSION } from './ingest/index.js'
import { writeCatalogReport } from './report/catalog-report.js'
import { resolvePackage } from './ingest/resolve.js'
import { workspaceDir, configFile } from './names.js'

export function staleReason({ catalogPath, configPath, config, projectRoot }) {
  if (!fs.existsSync(catalogPath)) return 'no catalog yet'
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
  if (catalog.schemaVersion !== SCHEMA_VERSION) return 'catalog format changed'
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
  if (same) for (const k of Object.keys(previous)) if (!DETECTED_FIELDS.includes(k)) toWrite[k] = previous[k]
  const replaced = previous && !same ? previous.target || '(no target)' : null
  if (replaced) fs.copyFileSync(configPath, configPath + '.bak')
  fs.writeFileSync(configPath, JSON.stringify(toWrite, null, 2) + '\n')
  return { raw: toWrite, replaced }
}

/**
 * ensureWorkspace({ target, cwd, outDir, configPath, force, log })
 * -> { catalog, catalogPath, policy, projectRoot, rebuilt }
 */
export async function ensureWorkspace({ target, cwd = process.cwd(), outDir = workspaceDir(cwd), configPath = configFile(cwd), force = false, log = () => {} }) {
  const projectRoot = path.dirname(configPath)
  let raw = fs.existsSync(configPath) ? JSON.parse(fs.readFileSync(configPath, 'utf8')) : null
  if (!raw || (target && !sameTarget(raw.target, target, projectRoot)) || force) {
    if (!target) throw new Error('No dsnative.config.json here. Pass the design system to use: a package name or path.')
    log(`Detecting settings for ${target}…`)
    const detected = detectConfig(target, projectRoot)
    for (const n of detected.notes) log(`  · ${n}`)
    const written = writeDetectedConfig({ configPath, detected, previous: raw, projectRoot })
    log(`  · Wrote ${path.relative(cwd, configPath)}${written.replaced ? ` (it was for ${written.replaced}; the old one is in ${path.basename(configPath)}.bak)` : ''}`)
    raw = written.raw
  }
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
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
  return { catalog, catalogPath, policy: raw, projectRoot, outDir, rebuilt }
}
