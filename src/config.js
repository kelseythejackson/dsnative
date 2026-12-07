// Configuration: load dsnative.config.json, or auto-detect everything from a target. Detection
// and policy defaults belong to the framework adapter; this file holds what they share.
import fs from 'node:fs'
import path from 'node:path'
import { adapterForConfig, detectAdapter } from './adapters/index.js'

export function loadConfig(configPath) {
  const abs = path.resolve(configPath)
  const raw = JSON.parse(fs.readFileSync(abs, 'utf8'))
  return normalizeConfig(raw, path.dirname(abs))
}

/** Fill in the adapter's policy defaults and make file lists absolute. No framework means React. */
export function normalizeConfig(raw, baseDir) {
  const adapter = adapterForConfig(raw)
  const cfg = { ...adapter.configDefaults, ...raw, framework: adapter.name, baseDir }
  const absList = list => (list || []).map(p => (path.isAbsolute(p) ? p : path.join(baseDir, p)))
  cfg.stories = absList(raw.stories)
  cfg.docs = absList(raw.docs)
  cfg.tokens = absList(raw.tokens)
  cfg.tokensExclude = raw.tokensExclude || []
  return cfg
}

/**
 * Detect a config for a target (npm package name, package directory or repo checkout) with the
 * first adapter that recognizes it. projectRoot is where node_modules are resolved from.
 * Returns { config, raw, notes }.
 */
export function detectConfig(target, projectRoot = process.cwd()) {
  const { raw, notes } = detectAdapter(target, projectRoot).detect(target, projectRoot)
  return { config: normalizeConfig(raw, projectRoot), raw, notes }
}
