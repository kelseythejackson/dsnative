// Validator: static catalog rules + a type check against the library's own declarations.
import { buildIndex, checkStatic, resolvePolicy, POLICY_DEFAULTS } from './rules.js'
import path from 'node:path'
import { createTypeChecker } from './typecheck.js'
import { resolvePackage, findEntryPoints } from '../ingest/resolve.js'

export { buildIndex, checkStatic, resolvePolicy, POLICY_DEFAULTS }

/**
 * createValidator({catalog, projectRoot, typecheck}) -> { validate(code), dispose() }
 * validate returns { ok, errors, warnings, infos, violations }.
 * ok means no errors; warnings and infos never block.
 */
export function createValidator({ catalog, projectRoot = process.cwd(), typecheck = true, requireDefaultExport = true, policy } = {}) {
  const index = buildIndex(catalog)
  const effective = resolvePolicy(catalog, policy)
  const overridden = Object.values(effective.propOverrides || {}).flat()
  let checker = null
  return {
    index,
    policy: effective,
    validate(code) {
      const t0 = Date.now()
      const stat = checkStatic(code, index, { requireDefaultExport, policy })
      let types = []
      if (typecheck && !stat.some(v => v.rule === 'syntax-error')) {
        checker ||= createTypeChecker({ projectRoot, moduleMap: typesModuleMap(catalog, projectRoot) })
        types = checker.check(code)
        // A line that already has a specific catalog violation usually explains the type error
        // too. Keep type errors only where the static rules found nothing.
        const covered = new Set(stat.filter(v => v.severity === 'error').map(v => v.line))
        types = types.filter(t => !covered.has(t.line))
        // Props the project explicitly allows are allowed in the type check too.
        if (overridden.length) types = types.filter(t => !overridden.some(p => t.message.includes(`'${p}'`)))
      }
      const violations = [...stat, ...types].sort((a, b) => (a.line ?? 0) - (b.line ?? 0) || (a.column ?? 0) - (b.column ?? 0))
      const errors = violations.filter(v => v.severity === 'error')
      return {
        ok: errors.length === 0,
        errors: errors.length,
        warnings: violations.filter(v => v.severity === 'warning').length,
        infos: violations.filter(v => v.severity === 'info').length,
        violations,
        ms: Date.now() - t0,
      }
    },
    dispose() { checker?.dispose() },
  }
}

/** Plain-text list of violations, for a terminal or for feeding back to the model. */
export function formatViolations(violations, { includeInfo = false } = {}) {
  return violations
    .filter(v => includeInfo || v.severity !== 'info')
    .map(v => `${v.line != null ? `line ${v.line}` : 'file'}: [${v.severity}] ${v.rule}: ${v.message}${v.hint ? ` ${v.hint}` : ''}`)
    .join('\n')
}

// Map each design-system entry point to its declaration file.
function typesModuleMap(catalog, projectRoot) {
  const map = new Map()
  const ds = catalog.designSystem
  for (const target of [ds.typesDir && path.resolve(projectRoot, ds.typesDir), ds.name]) {
    if (!target) continue
    try {
      for (const e of findEntryPoints(resolvePackage(target, projectRoot))) {
        if (e.typesFile && e.status !== 'skipped' && !map.has(e.importPath)) map.set(e.importPath, e.typesFile)
      }
      if (map.size) break
    } catch { /* fall back to normal resolution */ }
  }
  return map
}
