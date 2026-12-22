// Tests the HTML validator for `dsnative doctor`. There is no compiler to say which markup is
// correct, so the library does: every element on its own, and its documentation's examples that
// ingest found on-system.
import { createHtmlValidator, resolveHtmlPolicy } from './validate.js'
import { probeMarkup } from './probes.js'
import { WRONG, MADE_UP_PROP, distinctStyleProps } from '../../validate/selfcheck.js'

// An example of a whole page is right as a page, but a screen is only what goes inside one.
const WHOLE_PAGE = /<(!doctype|html|head|body)\b/i

/**
 * checkHtmlValidator(catalog, options) -> { tested, rejected, accepted }, as for React.
 * @param {import('../../types.js').Catalog} catalog
 * @param {{ policy?: import('../../types.js').Policy }} [options]
 */
export function checkHtmlValidator(catalog, { policy } = {}) {
  const usable = Object.values(catalog.components).filter(c => c.allowed)
  const validator = createHtmlValidator({ catalog, policy })
  const problem = code => validator.validate(code).violations.find(v => v.severity === 'error')?.message
  const withAttribute = (c, name, value) => probeMarkup(c, catalog).replace(`<${c.tag}`, `<${c.tag} ${name}="${value}"`)

  const rejected = []
  for (const c of usable) { const message = problem(probeMarkup(c, catalog)); if (message) rejected.push({ id: c.id, message }) }
  for (const e of Object.values(catalog.examples)) {
    if (!e.clean || e.truncated || WHOLE_PAGE.test(e.code)) continue
    const message = problem(e.code)
    if (message) rejected.push({ id: e.components[0] || e.id, message: `${message} (in the library's example ${e.id})` })
  }
  const skip = new Set(resolveHtmlPolicy(catalog, policy).escapeHatchProps || [])
  return {
    tested: usable.length,
    rejected,
    accepted: [
      ...distinctStyleProps(usable, skip).filter(({ component, prop }) => !problem(withAttribute(component, prop.name, WRONG))).map(({ prop, usedBy }) => ({ prop: prop.name, usedBy })),
      ...usable.filter(c => !problem(withAttribute(c, MADE_UP_PROP, 'x'))).map(c => ({ prop: MADE_UP_PROP, usedBy: [c.name] })),
    ],
  }
}
