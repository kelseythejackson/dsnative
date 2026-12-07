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

/**
 * ensureWorkspace({ target, cwd, outDir, configPath, force, log })
 * -> { catalog, catalogPath, policy, projectRoot, rebuilt }
 */
export async function ensureWorkspace({ target, cwd = process.cwd(), outDir = workspaceDir(cwd), configPath = configFile(cwd), force = false, log = () => {} }) {
  const projectRoot = path.dirname(configPath)
  let raw = fs.existsSync(configPath) ? JSON.parse(fs.readFileSync(configPath, 'utf8')) : null
  if (!raw || (target && raw.target !== target) || force) {
    if (!target) throw new Error('No dsnative.config.json here. Pass the design system to use: a package name or path.')
    log(`Detecting settings for ${target}…`)
    const detected = detectConfig(target, projectRoot)
    for (const n of detected.notes) log(`  · ${n}`)
    const { baseDir, ...toWrite } = detected.raw
    // Keep policy edits from an existing config when only re-detecting the same target.
    if (raw && raw.target === target) for (const k of Object.keys(raw)) if (!['framework', 'stories', 'docs', 'tokens', 'companionPackages', 'typesFrom', 'target'].includes(k)) toWrite[k] = raw[k]
    fs.writeFileSync(configPath, JSON.stringify(toWrite, null, 2) + '\n')
    log(`  · Wrote ${path.relative(cwd, configPath)}`)
    raw = toWrite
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
