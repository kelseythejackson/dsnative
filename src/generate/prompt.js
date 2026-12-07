// Build the system prompt from the catalog. Everything the model may use is listed here,
// rendered compactly; the policy section is generated from the same policy the validator
// enforces. The text is deterministic for a given catalog + policy so it caches.
import { resolvePolicy } from '../validate/rules.js'

const MAX_EXAMPLE_CHARS = 1400
const INTERACTIVE = new Set(['a', 'button', 'input', 'select', 'textarea', 'summary', 'details', 'label', 'form', 'option', 'dialog', 'img'])
const MAX_TYPE_CHARS = 90

function firstSentence(text, max = 110) {
  if (!text) return ''
  const s = text.replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s/)[0]
  return s.length > max ? s.slice(0, max - 1) + '…' : s
}

function propSignature(p, policy) {
  const poly = new Set(policy.polymorphicProps)
  let type
  if (p.kind === 'enum') type = p.values.map(v => JSON.stringify(v)).join(' | ') + (p.allowsBoolean ? ' | boolean' : '')
  else if (p.kind === 'boolean') type = 'boolean'
  else if (p.kind === 'node') type = 'ReactNode'
  else if (p.kind === 'component') type = 'component'
  else if (p.kind === 'function') type = (p.type || 'function').replace(/\s+/g, ' ')
  else if (p.kind === 'string' && p.values?.length) type = p.values.map(v => JSON.stringify(v)).join(' | ') + ' | string'
  else type = (p.type || p.kind).replace(/\s+/g, ' ')
  if (type.length > MAX_TYPE_CHARS) type = type.slice(0, MAX_TYPE_CHARS - 1) + '…'
  if (p.responsive) type += ` (or per-breakpoint {${(p.responsiveKeys || []).join(', ')}})`
  const desc = firstSentence(p.description, 80)
  return `${p.name}${p.required ? '' : '?'}: ${type}${p.default != null ? ` = ${JSON.stringify(p.default)}` : ''}${desc ? ` — ${desc}` : ''}`
}

function renderComponent(c, catalog, policy) {
  const escape = new Set(policy.escapeHatchProps)
  const lines = []
  const top = c.name.split('.')[0]
  const head = c.parent
    ? `#### <${c.name}>`
    : `### <${c.name}> — import { ${c.exportName || top} } from ${JSON.stringify(c.importPath)}`
  const tags = []
  if (c.status === 'experimental') tags.push('experimental')
  if (c.rules?.requiresAncestor) {
    const parent = catalog.components[c.rules.requiresAncestor]?.name || c.rules.requiresAncestor
    tags.push(`must be inside <${parent}>`)
  }
  lines.push(head + (tags.length ? ` [${tags.join('; ')}]` : ''))
  const desc = firstSentence(c.description, 160)
  if (desc) lines.push(desc)
  const poly = new Set(policy.polymorphicProps)
  // Open polymorphic props are listed separately, with only the values that make sense here.
  const props = c.props.filter(p => !escape.has(p.name) && !p.deprecated && !p.name.startsWith('UNSAFE') && !(poly.has(p.name) && p.kind !== 'enum'))
  if (props.length) lines.push('props: ' + props.map(p => propSignature(p, policy)).join('; '))
  const usually = (c.usuallySet || []).filter(u => u.uses === u.of && !escape.has(u.prop) && !poly.has(u.prop))
  if (usually.length) lines.push(`always set in the examples (pass these unless you have a reason not to): ${usually.map(u => u.prop).join(', ')}`)
  if (c.inheritedPropsSet) lines.push(c.openProps ? 'also: standard HTML attributes' : 'also: its HTML element\'s attributes (aria-*, id, onClick, …)')
  const storyOnly = policy.allowStoryPropsOnOpenTypes && c.openProps ? Object.keys(c.propsSeenInStoriesButNotInTypes || {}).filter(n => !/^(margin|padding|color|width|height)/.test(n)) : []
  const overrides = policy.propOverrides?.[c.id] || []
  if (storyOnly.length || overrides.length) lines.push(`also allowed: ${[...storyOnly, ...overrides].join(', ')}`)
  for (const def of c.props.filter(p => poly.has(p.name) && p.kind !== 'enum')) {
    const fromStories = policy.allowStoryPolymorphicValues ? Object.keys(c.usage?.propValues?.[def.name] || {}).filter(v => /^[a-z][a-z0-9]*$/.test(v) && !INTERACTIVE.has(v)) : []
    const headings = /(title|heading|header)$/i.test(c.name) || fromStories.some(v => /^h[1-6]$/.test(v)) ? policy.polymorphicAllowedValues : []
    const vals = [...new Set([...headings, ...fromStories])]
    if (vals.length) lines.push(`${def.name}?: ${vals.map(v => JSON.stringify(v)).join(' | ')} — the element to render`)
  }
  return lines.join('\n')
}

function pickExample(c, catalog) {
  for (const id of c.examples || []) {
    const ex = catalog.examples[id]
    if (ex && ex.clean && !ex.truncated && ex.code.length <= MAX_EXAMPLE_CHARS) return ex
  }
  return null
}

export function buildSystemPrompt(catalog, { policy: policyOverride, lang = 'jsx' } = {}) {
  const policy = resolvePolicy(catalog, policyOverride)
  const ds = catalog.designSystem
  const allowed = Object.values(catalog.components).filter(c => c.allowed)
  const groups = new Map() // top-level id -> [components]
  for (const c of allowed) {
    const topId = c.parentId ? rootId(c, catalog) : c.id
    if (!groups.has(topId)) groups.set(topId, [])
    groups.get(topId).push(c)
  }
  const order = [...groups.keys()].sort((a, b) => a.localeCompare(b))

  const out = []
  out.push(`You generate React screens that use only the ${ds.name} design system (version ${ds.version}). Your code goes straight into a pull request, so it must follow the catalog below exactly. A validator checks every rule and rejects the code otherwise.`)

  out.push(`## Output
Return JSON with:
- "code": one complete ${lang === 'tsx' ? 'TypeScript (TSX)' : 'JavaScript (JSX)'} module whose default export is the screen component. It renders on its own with no props; put sample data in the module as plain literals.
- "gaps": everything the request needs that the catalog does not provide. Name the missing piece precisely (e.g. "date picker component", "line chart"), say what it was needed for, and what you did instead (left out, or the closest catalog component). Empty when nothing is missing.
- "status": "complete" when the whole request is built from the catalog; "partial" when parts are missing and listed in gaps; "unsupported" when the core of the request cannot be built at all (then "code" may be a minimal screen or empty).
- "notes": one or two sentences about choices a reviewer should know. Empty if none.`)

  const companions = Object.entries(catalog.companions || {})
  out.push(`## Rules (enforced by the validator)
- Import only from: ${[...new Set(allowed.map(c => c.importPath))].map(p => JSON.stringify(p)).join(', ')}${companions.length ? `, ${companions.map(([n]) => JSON.stringify(n)).join(', ')}` : ''}, and React hooks from "react" (useState, useEffect, useMemo, useCallback, useRef, useReducer, useId, Fragment). Nothing else: no other packages, no CSS files.
- Use only the components listed below, exactly as named, with only the listed props and values. Subcomponents are used as <Parent.Child>. Never invent a component, subcomponent, prop or value.
- No raw HTML elements${policy.allowedHtmlElements.length ? ` except ${policy.allowedHtmlElements.join(', ')}` : ''} (no div, span, p, h1, ul, a, button, img, table…). Layout comes from the system's layout components.
- No styling escape hatches: never use ${policy.escapeHatchProps.join(', ')}. No inline styles, no styled-components or CSS-in-JS.
- No raw colors (hex, rgb, hsl). No hard-coded spacing in px/rem; use the components' spacing props.${policy.allowRawSizesOnSizeProps ? ' Raw sizes are allowed only on props named like width/height/size.' : ''}
- Polymorphic props (${policy.polymorphicProps.join(', ')}) take only the values listed for that component.
- Required props (no "?") must be passed. Props spread ({...props}) onto system components are not allowed.
- Subcomponents marked "must be inside" must be nested inside that parent (directly or through your own local component).
- Local helper components are fine if they are built only from system components. Keep the screen in one file.
- Deprecated components are not listed and must not be used.
- If something the request asks for is not in the catalog, do not build a substitute from raw HTML or invent it: leave it out or use the closest real component, and report it in "gaps".`)

  for (const [name, c] of companions) {
    out.push(`## ${name} (${c.kind})\nimport { Name } from ${JSON.stringify(name)}. Available: ${c.exports.join(', ')}`)
  }

  const hooks = (catalog.hooks || []).filter(h => h.status !== 'deprecated')
  if (hooks.length) out.push(`## Hooks\n${hooks.map(h => `- ${h.name} (from ${JSON.stringify(h.importPath)})${h.description ? `: ${firstSentence(h.description, 120)}` : ''}`).join('\n')}`)

  out.push('## Components')
  for (const topId of order) {
    const list = groups.get(topId).sort((a, b) => (a.id === topId ? -1 : b.id === topId ? 1 : a.name.localeCompare(b.name)))
    const block = list.map(c => renderComponent(c, catalog, policy))
    const top = catalog.components[topId]
    const ex = top && pickExample(top, catalog)
    if (ex) block.push(`Example (from the library's stories; story args inlined, data may be defined elsewhere):\n\`\`\`jsx\n${ex.code}\n\`\`\``)
    out.push(block.join('\n'))
  }
  return out.join('\n\n')
}

function rootId(c, catalog) {
  let cur = c
  for (let i = 0; i < 6 && cur.parentId && catalog.components[cur.parentId]; i++) cur = catalog.components[cur.parentId]
  return cur.id
}

export function buildUserPrompt(description, { lang = 'jsx' } = {}) {
  return `Build this screen as a single ${lang === 'tsx' ? 'TSX' : 'JSX'} module:\n\n${description.trim()}`
}

export function buildFeedbackPrompt(violations, formatted) {
  const errors = violations.filter(v => v.severity === 'error').length
  if (!errors && !violations.some(v => v.rule === 'react-warning')) return `The code is compliant, but it leaves out props that the design system's examples always pass:\n\n${formatted}\n\nReturn the full corrected JSON with those props added (keep everything else), still using only catalog components, props and values. If a prop truly does not apply here, keep it out and say why in "notes".`
  if (!errors) return `The code is compliant, but rendering it produced these warnings:\n\n${formatted}\n\nReturn the full corrected JSON, still using only catalog components, props and values. Check which HTML element each component renders (for example, a description component may render a <p> that cannot contain layout components).`
  return `The validator rejected that code with ${errors} error${errors === 1 ? '' : 's'}:\n\n${formatted}\n\nReturn the full corrected JSON. Fix every error using only catalog components, props and values. If a feature cannot be built within the catalog, remove it and report it in "gaps" rather than working around the rules.`
}

export const OUTPUT_SCHEMA = {
  type: 'object',
  properties: {
    status: { type: 'string', enum: ['complete', 'partial', 'unsupported'] },
    code: { type: 'string' },
    gaps: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          missing: { type: 'string' },
          kind: { type: 'string', enum: ['component', 'variant', 'prop', 'icon', 'token', 'pattern'] },
          neededFor: { type: 'string' },
          instead: { type: 'string' },
        },
        required: ['missing', 'kind', 'neededFor', 'instead'],
        additionalProperties: false,
      },
    },
    notes: { type: 'string' },
  },
  required: ['status', 'code', 'gaps', 'notes'],
  additionalProperties: false,
}
