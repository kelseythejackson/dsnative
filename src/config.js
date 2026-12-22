// Configuration: load dsnative.config.json, or auto-detect everything from a target. Detection
// and policy defaults belong to the framework adapter; this file holds what they share.
import path from 'node:path'
import { adapterForConfig, detectAdapter } from './adapters/index.js'
import { checkConfig } from './config-schema.js'
import { readJsonFile, shownPath } from './json-file.js'

/** Throws an error listing every problem in a parsed config; returns it when there are none. */
export function assertConfig(raw, configPath) {
  const problems = checkConfig(raw)
  if (problems.length) throw new Error(`${shownPath(configPath)} needs fixing:\n${problems.map(p => `  - ${p}`).join('\n')}`)
  return raw
}

/** The config file as written, checked. Policy overrides are read from this. */
export const readConfig = configPath => assertConfig(readJsonFile(configPath), configPath)

/** What a config says about the app around a screen: the options every render, preview and gallery takes. */
export const renderSettings = policy => ({ providers: policy?.previewProviders, setup: policy?.setup })

/** The config for building a catalog: checked, with defaults filled in and paths made absolute. */
export function loadConfig(configPath) {
  const abs = path.resolve(configPath)
  const raw = readConfig(abs)
  const missing = ['target', ...(adapterForConfig(raw).requiredConfig || [])].filter(k => !raw[k])
  if (missing.length) throw new Error(`${shownPath(abs)} has no ${missing.map(k => `"${k}"`).join(' or ')}, which building the catalog needs. Run: dsnative init <package-or-path>`)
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
