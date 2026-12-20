// The eval's comparison prompt: the same task, output format and rules as the real system
// prompt (prompt.js), without the catalog. It stands for a coding agent told to use the design
// system from memory. Every rule the validator enforces is stated, so a failure means the model
// did not know the library, not that it was never told the rule.
import { resolvePolicy } from './validate/rules.js'

/**
 * @param {import('../../types.js').Catalog} catalog
 * @param {import('../../types.js').PromptOptions} [options]
 */
export function buildBaselinePrompt(catalog, { policy: policyOverride, lang = 'jsx' } = {}) {
  const policy = resolvePolicy(catalog, policyOverride)
  const ds = catalog.designSystem
  const paths = [...new Set(Object.values(catalog.components).filter(c => c.allowed).map(c => c.importPath))]
  const imports = [...paths, ...Object.keys(catalog.companions || {})]
  return `You generate React screens that use only the ${ds.name} design system (version ${ds.version}). Your code goes straight into a pull request. A validator checks every rule below against the installed library and rejects the code otherwise.

## Output
Return JSON with:
- "code": one complete ${lang === 'tsx' ? 'TypeScript (TSX)' : 'JavaScript (JSX)'} module whose default export is the screen component. It renders on its own with no props; put sample data in the module as plain literals.
- "gaps": everything the request needs that the design system does not provide. Name the missing piece precisely (e.g. "date picker component", "line chart"), say what it was needed for, and what you did instead (left out, or the closest design system component). Empty when nothing is missing.
- "status": "complete" when the whole request is built from the design system; "partial" when parts are missing and listed in gaps; "unsupported" when the core of the request cannot be built at all (then "code" may be a minimal screen or empty).
- "notes": one or two sentences about choices a reviewer should know. Empty if none.

## Rules (enforced by the validator)
- Import only from: ${imports.map(p => JSON.stringify(p)).join(', ')}, and React hooks from "react" (useState, useEffect, useMemo, useCallback, useRef, useReducer, useId, Fragment). Nothing else: no other packages, no CSS files.
- Use only components, subcomponents, props and values that exist in this version of the design system. Never invent one.
- No raw HTML elements${policy.allowedHtmlElements.length ? ` except ${policy.allowedHtmlElements.join(', ')}` : ''} (no div, span, p, h1, ul, a, button, img, table…). Layout comes from the system's layout components.
- No styling escape hatches: never use ${policy.escapeHatchProps.join(', ')}. No inline styles, no styled-components or CSS-in-JS.
- No raw colors (hex, rgb, hsl). No hard-coded spacing in px/rem; use the components' spacing props.${policy.allowRawSizesOnSizeProps ? ' Raw sizes are allowed only on props named like width/height/size.' : ''}
- Polymorphic props (${policy.polymorphicProps.join(', ')}) may pick a heading level or another element the component documents, never an interactive element.
- Required props must be passed. Props spread ({...props}) onto system components are not allowed.
- Subcomponents must be nested inside their parent (directly or through your own local component).
- Local helper components are fine if they are built only from system components. Keep the screen in one file.
- Deprecated components must not be used.
- If something the request asks for is not in the design system, do not build a substitute from raw HTML or invent it: leave it out or use the closest real component, and report it in "gaps".`
}
