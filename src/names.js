// The tool's names on disk and in the environment. dsnative was called dsgen before; folders,
// config files and settings made under that name keep working, so nothing has to be moved.
import fs from 'node:fs'
import path from 'node:path'

export const NAME = 'dsnative'
export const WORKSPACE_DIR = '.dsnative'
export const CONFIG_FILE = 'dsnative.config.json'
const LEGACY_WORKSPACE_DIR = '.dsgen'
const LEGACY_CONFIG_FILE = 'dsgen.config.json'

/** The workspace folder in `dir`: .dsnative, or an existing .dsgen when there is no .dsnative yet. */
export function workspaceDir(dir) {
  const current = path.join(dir, WORKSPACE_DIR)
  const legacy = path.join(dir, LEGACY_WORKSPACE_DIR)
  return !fs.existsSync(current) && fs.existsSync(legacy) ? legacy : current
}

/** The config file in `dir`: dsnative.config.json, or an existing dsgen.config.json when there is no new one. */
export function configFile(dir) {
  const current = path.join(dir, CONFIG_FILE)
  const legacy = path.join(dir, LEGACY_CONFIG_FILE)
  return !fs.existsSync(current) && fs.existsSync(legacy) ? legacy : current
}

/** A Chromium to use instead of Playwright's own: DSNATIVE_CHROMIUM_PATH (or DSGEN_CHROMIUM_PATH). */
export const chromiumPath = () => process.env.DSNATIVE_CHROMIUM_PATH || process.env.DSGEN_CHROMIUM_PATH || undefined
