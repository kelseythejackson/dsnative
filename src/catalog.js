// The catalog file: its format version, and reading one back with a check that it is usable.
import fs from 'node:fs'
import { readJsonFile, shownPath } from './json-file.js'

export const SCHEMA_VERSION = 2

const isObject = v => typeof v === 'object' && v !== null && !Array.isArray(v)

/** What makes a parsed catalog unusable, or null. */
export function catalogProblem(catalog) {
  if (!isObject(catalog) || catalog.schemaVersion === undefined) return 'is not a dsnative catalog'
  if (catalog.schemaVersion !== SCHEMA_VERSION) return `has format ${catalog.schemaVersion}, but this version of dsnative reads format ${SCHEMA_VERSION}`
  const damaged = [
    ...['designSystem', 'policy', 'components', 'examples', 'quality'].filter(k => !isObject(catalog[k])),
    ...(Array.isArray(catalog.tokens) ? [] : ['tokens']),
  ]
  return damaged.length ? `is incomplete (missing or damaged: ${damaged.join(', ')})` : null
}

export function readCatalog(catalogPath) {
  const rebuild = 'Run: dsnative ingest <package-or-path>'
  if (!fs.existsSync(catalogPath)) throw new Error(`No catalog at ${shownPath(catalogPath)}. ${rebuild}`)
  let catalog
  try { catalog = readJsonFile(catalogPath) } catch (e) { throw new Error(`${e.message}\nThe catalog is a generated file; rebuild it. ${rebuild}`, { cause: e }) }
  const problem = catalogProblem(catalog)
  if (problem) throw new Error(`${shownPath(catalogPath)} ${problem}. ${rebuild}`)
  return catalog
}
