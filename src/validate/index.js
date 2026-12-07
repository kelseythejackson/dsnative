// Validator: checks generated code against the catalog. The rules depend on the design
// system's framework, so this picks the catalog's adapter; every adapter returns the same shape.
import { adapterForCatalog } from '../adapters/index.js'

/**
 * createValidator({ catalog, projectRoot, policy, lang, typecheck }) -> { validate(code, { lang }), dispose() }
 * validate returns { ok, errors, warnings, infos, violations, ms }.
 * ok means no errors; warnings and infos never block.
 */
export function createValidator(opts = {}) {
  return adapterForCatalog(opts.catalog).createValidator(opts)
}

/** Plain-text list of violations, for a terminal or for feeding back to the model. */
export function formatViolations(violations, { includeInfo = false } = {}) {
  return violations
    .filter(v => includeInfo || v.severity !== 'info')
    .map(v => `${v.line != null ? `line ${v.line}` : 'file'}: [${v.severity}] ${v.rule}: ${v.message}${v.hint ? ` ${v.hint}` : ''}`)
    .join('\n')
}
