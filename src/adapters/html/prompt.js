// The system prompt for web component design systems, built from the catalog: every element
// with its attributes, slots and placement rules, the native elements and utility classes a
// screen may use, and one on-system example per element family from the library's docs. The
// rules section states the same policy the HTML validator enforces. Deterministic for a given
// catalog and policy, so it caches.
//
// Large libraries repeat themselves: Carbon gives twenty fields the same invalid-text attribute,
// Polaris gives every box the same spacing scale. Two sections say those things once:
//   - value sets: a value list that is long or used by more than one attribute is printed in
//     full once, as $name, and attribute types refer to it (never truncated);
//   - shared attributes: an attribute that several elements take with the same type, default
//     and meaning is described once; each element names it on a "shared:" line.
import { resolveHtmlPolicy } from './validate.js'

const MAX_EXAMPLE_CHARS = 1400
const MAX_TYPE_CHARS = 110
// A value list gets a name when it is longer than this and used more than once, or longer than
// MAX_TYPE_CHARS at all; an attribute is shared when this many elements take it identically.
const SET_MIN_CHARS = 48
const SHARED_MIN = 3
const BREAKPOINT = /@([a-z0-9]+)$/i

function sentences(text, n = 1, max = 160) {
  if (!text) return ''
  const s = text.replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s/).slice(0, n).join(' ')
  return s.length > max ? s.slice(0, max - 1) + '…' : s
}

const valueList = p => (p.kind === 'enum' || p.kind === 'number') && p.values?.length ? p.values.map(v => JSON.stringify(String(v))).join(' | ') : null

function attributeType(p, sets) {
  if (p.kind === 'boolean') return 'boolean (present = on; leave it out for off)'
  const list = valueList(p)
  const named = list && sets.get(list)
  if (p.kind === 'enum') return named ? `$${named}` : list
  if (p.kind === 'number') return 'number' + (list ? ` | ${named ? `$${named}` : list}` : '')
  return 'text'
}

function attributeHead(p, sets) {
  let type = attributeType(p, sets)
  if (type.length > MAX_TYPE_CHARS) type = type.slice(0, MAX_TYPE_CHARS - 1) + '…'
  const def = p.default != null && p.default !== '' && p.kind !== 'boolean' ? ` = ${JSON.stringify(String(p.default).replace(/^'(.*)'$/, '$1'))}` : ''
  return `${p.name}: ${type}${def}`
}

function attributeSignature(p, sets, desc = sentences(p.description, 1, 110)) {
  return `${attributeHead(p, sets)}${desc ? ` — ${desc}` : ''}`
}

/**
 * The value-set lines. A set that is mostly another named set (Polaris's icon attributes differ
 * by a few dozen of 600 names) is written as that set plus and without the difference.
 */
export function valueSetLines(sets) {
  /** @type {{ name: string, list: string, values: string[], via?: boolean }[]} */
  const parsed = [...sets].map(([list, name]) => ({ name, list, values: list.split(' | ') }))
  const lines = []
  for (const [i, s] of parsed.entries()) {
    let best = null
    for (const base of parsed.slice(0, i)) {
      if (base.via) continue
      const inBase = new Set(base.values)
      const inSet = new Set(s.values)
      const plus = s.values.filter(v => !inBase.has(v))
      const without = base.values.filter(v => !inSet.has(v))
      const text = `values of $${base.name}${plus.length ? `, plus ${plus.join(' | ')}` : ''}${without.length ? `, without ${without.join(' | ')}` : ''}`
      if (text.length < s.list.length / 2 && (!best || text.length < best.length)) best = text
    }
    if (best) s.via = true
    lines.push(`- $${s.name}: ${best || s.list}`)
  }
  return lines
}

/**
 * What the prompt says once instead of per element:
 * { sets: Map(list text -> name), shared: Map(attribute name -> { head, desc, key }) }.
 */
export function planRepeats(components, policy) {
  const escape = new Set(policy.escapeHatchAttributes)
  const attrsOf = c => c.props.filter(p => !p.deprecated && !escape.has(p.name))

  // Value lists: how often each appears, and under which attribute name first.
  const lists = new Map()
  for (const c of components) {
    for (const p of attrsOf(c)) {
      const list = valueList(p)
      if (!list) continue
      if (!lists.has(list)) lists.set(list, { count: 0, names: new Map() })
      const l = lists.get(list)
      l.count++
      l.names.set(p.name, (l.names.get(p.name) || 0) + 1)
    }
  }
  const sets = new Map()
  const taken = new Set()
  for (const [list, l] of [...lists].sort((a, b) => b[1].count - a[1].count || a[0].localeCompare(b[0]))) {
    if (!(list.length > MAX_TYPE_CHARS || (l.count > 1 && list.length > SET_MIN_CHARS))) continue
    const base = [...l.names].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0]
    let name = base
    for (let i = 2; taken.has(name); i++) name = `${base}-${i}`
    taken.add(name)
    sets.set(list, name)
  }

  // Attributes several elements take with the same name, type and default. The shared entry
  // carries a description only if most of them give it, so none written for one element (a
  // card's children, a button's disabled) speaks for all; the others mostly say the same thing
  // in other words. Where one name has several such variants, the most common is shared.
  const byKey = new Map()
  for (const c of components) {
    for (const p of attrsOf(c)) {
      const head = attributeHead(p, sets)
      if (head.includes('…')) continue
      if (!byKey.has(head)) byKey.set(head, { name: p.name, head, ids: new Set(), descs: new Map() })
      const e = byKey.get(head)
      e.ids.add(c.id)
      const d = sentences(p.description, 1, 110)
      if (d) e.descs.set(d, (e.descs.get(d) || 0) + 1)
    }
  }
  const shared = new Map()
  for (const e of [...byKey.values()].filter(e => e.ids.size >= SHARED_MIN).sort((a, b) => b.ids.size - a.ids.size || a.head.localeCompare(b.head))) {
    if (shared.has(e.name)) continue
    const [top, n] = [...e.descs].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0] || []
    shared.set(e.name, { head: e.head, desc: n * 2 > e.ids.size ? top : '', key: e.head })
  }
  return { sets, shared }
}

/**
 * Utility classes grouped by family, with responsive variants folded into one marker:
 *   gs-gap--{0|1|2|3|4|6|8}*   (* = also with @sm, @md, @lg, @xl)
 */
export function compactUtilities(names) {
  const breakpoints = new Set()
  const responsive = new Set()
  const bases = []
  for (const n of names) {
    const m = n.match(BREAKPOINT)
    if (m) { breakpoints.add(m[1]); responsive.add(n.slice(0, -m[0].length)) } else bases.push(n)
  }
  for (const b of responsive) if (!bases.includes(b)) bases.push(b)
  const families = new Map()
  for (const b of bases.sort()) {
    const i = b.indexOf('--')
    const [fam, val] = i > 0 ? [b.slice(0, i), b.slice(i + 2)] : [b, null]
    if (!families.has(fam)) families.set(fam, [])
    families.get(fam).push({ val, star: responsive.has(b) })
  }
  const parts = []
  for (const [fam, vals] of families) {
    const plain = vals.find(v => v.val == null)
    const variants = vals.filter(v => v.val != null)
    if (plain) parts.push(fam + (plain.star ? '*' : ''))
    if (!variants.length) continue
    const allStar = variants.every(v => v.star)
    const list = variants.map(v => v.val + (v.star && !allStar ? '*' : ''))
    parts.push(variants.length === 1 ? `${fam}--${list[0]}${allStar ? '*' : ''}` : `${fam}--{${list.join('|')}}${allStar ? '*' : ''}`)
  }
  const order = ['sm', 'md', 'lg', 'xl']
  return { text: parts.join(', '), breakpoints: [...breakpoints].sort((a, b) => order.indexOf(a) - order.indexOf(b) || a.localeCompare(b)) }
}

function renderElement(c, catalog, policy, { sets, shared }) {
  const tag = c.tag || c.id
  const lines = []
  const notes = []
  if (c.status === 'experimental') notes.push('experimental')
  if (c.rules?.requiresAncestor) notes.push(`must be inside <${c.rules.requiresAncestor}>`)
  else if (c.parentId) {
    const parents = Object.keys(c.usage?.parents || {}).filter(k => catalog.components[k])
    if (parents.length) notes.push(`goes inside ${parents.map(p => `<${p}>`).join(' or ')}`)
  }
  const u = c.usage
  const slotValues = Object.keys(u?.propValues?.slot || {})
  if (u && u.occurrences >= 3 && (u.propPresence?.slot || 0) === u.occurrences && slotValues.length === 1) notes.push(`always with slot="${slotValues[0]}"`)
  lines.push(`### <${tag}>${notes.length ? ` [${notes.join('; ')}]` : ''}`)
  const desc = sentences(c.description, 2, 240)
  if (desc) lines.push(desc)
  const escape = new Set(policy.escapeHatchAttributes)
  const attrs = c.props.filter(p => !p.deprecated && !escape.has(p.name))
  const overrides = policy.propOverrides?.[c.id] || []
  const isShared = p => shared.get(p.name)?.key === attributeHead(p, sets)
  const own = attrs.filter(p => !isShared(p))
  const common = attrs.filter(isShared)
  if (own.length) lines.push('attributes:\n' + own.map(p => `- ${attributeSignature(p, sets)}`).join('\n'))
  if (common.length) lines.push(`shared: ${common.map(p => p.name).join(', ')}`)
  if (overrides.length) lines.push(`also allowed: ${overrides.join(', ')}`)
  const slots = (c.slots || []).map(s => `- ${s.name ? `"${s.name}"` : '(default)'}${s.description ? ` — ${sentences(s.description, 1, 110)}` : ''}`)
  if (slots.length) lines.push(`slots:\n${slots.join('\n')}`)
  const usually = (c.usuallySet || []).filter(s => s.uses === s.of)
  if (usually.length) lines.push(`always set in the examples (set these unless you have a reason not to): ${usually.map(s => s.prop).join(', ')}`)
  return lines.join('\n')
}

function pickExample(group, catalog) {
  for (const c of group) {
    for (const id of c.examples || []) {
      const ex = catalog.examples[id]
      if (ex && ex.clean && !ex.truncated && ex.code.length <= MAX_EXAMPLE_CHARS) return ex
    }
  }
  return null
}

function rootId(c, catalog) {
  let cur = c
  for (let i = 0; i < 6 && cur.rules?.requiresAncestor && catalog.components[cur.rules.requiresAncestor]; i++) cur = catalog.components[cur.rules.requiresAncestor]
  if (cur === c && c.parentId && catalog.components[c.parentId]) return c.parentId
  return cur.id
}

const OUTPUT = `## Output
Return JSON with:
- "code": one HTML fragment: the markup that goes inside the page body. No <!doctype>, <html>, <head> or <body>, no <script> or <style>. The library's script and stylesheets are already on the page. Put sample content in the markup as plain text.
- "gaps": everything the request needs that the catalog does not provide. Name the missing piece precisely (e.g. "date picker element", "line chart"), say what it was needed for, and what you did instead (left out, or the closest catalog element). Empty when nothing is missing.
- "status": "complete" when the whole request is built from the catalog; "partial" when parts are missing and listed in gaps; "unsupported" when the core of the request cannot be built at all (then "code" may be a minimal fragment or empty).
- "notes": one or two sentences about choices a reviewer should know. Empty if none.`

/**
 * The rules the validator enforces, for the real prompt (`listed`: the elements and classes
 * follow) and the baseline (the model has to know them).
 * @param {{ policy: Record<string, any>, firstTag?: string, hasUtilities: boolean, listed: boolean }} options
 */
function htmlRules({ policy, firstTag = 'x-el', hasUtilities, listed }) {
  const which = listed ? 'listed below' : 'that exist in this version of the library'
  return [
    `Use only the custom elements ${which}, exactly as named, with only their ${listed ? 'listed ' : ''}attributes and values. Never invent an element, attribute or value. Every custom element needs an end tag: <${firstTag}></${firstTag}>, never self-closed.`,
    `Native HTML elements allowed: ${policy.allowedHtmlElements.join(', ')}. Nothing else: no ${['div', 'span', 'button', 'input', 'select', 'textarea', 'form', 'label', 'dialog', 'details'].filter(t => !policy.allowedHtmlElements.includes(t)).join(', ')}. Controls, containers and layout come from the library's elements and utility classes.`,
    'Boolean attributes are on when present: write `disabled`, and leave it out for off. Never write disabled="false".',
    'Global attributes are fine on any element: id, hidden, lang, dir, title, role, tabindex, aria-*, data-*. Point aria-labelledby, aria-describedby, for and form only at ids in the same fragment.',
    `No styling escape hatches: no ${policy.escapeHatchAttributes.join(' or ')} attribute, no <style>. ${hasUtilities ? `The class attribute takes only ${listed ? 'the utility classes listed below' : "the library's utility classes"}.` : 'No class attribute: the library has no utility classes.'}`,
    'No inline event handlers (onclick and the like) and no scripts: behavior comes from the elements themselves.',
    `slot="name" goes on a direct child of the element that has that slot. Leave slot out for the default slot. Text and children without slot="…" go to the default slot, so an element ${listed ? 'whose slots list has no (default)' : 'without a default slot'} shows none of it: give a field its initial text with the value attribute.`,
    ...(listed ? ['Parts marked "must be inside" go inside that element; parts marked "always with slot" need that slot attribute.'] : ['An element that is part of another (an item of a list, a tab of tabs) goes inside that element.']),
    policy.inlineSvgIcons
      ? 'Icons: an inline <svg> is allowed only inside one of the library\'s elements (usually in a slot such as start or end), drawn with plain shapes (path, circle, rect, line, polyline, polygon, g). Give decorative icons aria-hidden="true".'
      : 'No inline <svg>.',
    `Deprecated elements ${listed ? 'are not listed and ' : ''}must not be used.`,
    `If something the request asks for is not in the ${listed ? 'catalog' : 'library'}, do not build a substitute from raw HTML or invent it: leave it out or use the closest real element, and report it in "gaps".`,
  ]
}

/**
 * The eval's comparison prompt: the same task, output format and rules as buildSystemPrompt,
 * without the catalog. It stands for a coding agent told to use the library from memory, so
 * it names the package and its tag prefix (what such an agent would be told), and no element.
 * @param {import('../../types.js').Catalog} catalog
 * @param {import('../../types.js').PromptOptions} [options]
 */
export function buildBaselinePrompt(catalog, { policy: override } = {}) {
  const policy = resolveHtmlPolicy(catalog, override)
  const ds = catalog.designSystem
  const prefix = ds.tagPrefix || ''
  const hasUtilities = !!Object.keys(catalog.utilities || {}).length
  // The end-tag example names no real element: naming one would tell the model it exists.
  const rules = htmlRules({ policy, firstTag: `${prefix || 'x-'}element`, hasUtilities, listed: false })
  return [
    `You generate screens as plain HTML that uses only the ${ds.name} web components (version ${ds.version})${prefix ? `, whose elements are named ${prefix}*` : ''}. Your markup goes straight into an app. A validator checks every rule below against the installed library and rejects the markup otherwise.`,
    OUTPUT.replace(/catalog/g, 'library'),
    `## Rules (enforced by the validator)\n${rules.map(r => `- ${r}`).join('\n')}`,
  ].join('\n\n')
}

/**
 * @param {import('../../types.js').Catalog} catalog
 * @param {import('../../types.js').PromptOptions} [options]
 */
export function buildSystemPrompt(catalog, { policy: override } = {}) {
  const policy = resolveHtmlPolicy(catalog, override)
  const ds = catalog.designSystem
  const allowed = Object.values(catalog.components).filter(c => c.allowed)
  const groups = new Map()
  for (const c of allowed) {
    const top = rootId(c, catalog)
    const key = catalog.components[top]?.allowed ? top : c.id
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(c)
  }
  const utilities = Object.keys(catalog.utilities || {})
  const { text: utilityText, breakpoints } = compactUtilities(utilities)
  const out = []

  out.push(`You generate screens as plain HTML that uses only the ${ds.name} web components (version ${ds.version}). Your markup goes straight into an app, so it must follow the catalog below exactly. A validator checks every rule and rejects the markup otherwise.`)
  out.push(OUTPUT)
  const rules = htmlRules({ policy, firstTag: allowed[0]?.tag, hasUtilities: !!utilities.length, listed: true })
  out.push(`## Rules (enforced by the validator)\n${rules.map(r => `- ${r}`).join('\n')}`)

  if (utilities.length) {
    const sample = utilities.find(n => /--[^@]+$/.test(n) && !BREAKPOINT.test(n)) || utilities[0]
    const fam = sample.includes('--') ? sample.slice(0, sample.indexOf('--')) : sample
    out.push(`## Utility classes
The only classes allowed. {a|b} lists a family's variants: ${fam}--{a|b} means ${fam}--a and ${fam}--b.${breakpoints.length ? ` * marks classes that also come with a breakpoint suffix (${breakpoints.map(b => `@${b}`).join(', ')}) that applies the class from that width up; combine them, e.g. one value plain and another with @${breakpoints.at(-2) || breakpoints[0]}.` : ''}
${utilityText}`)
  }

  const repeats = planRepeats(allowed, policy)
  if (repeats.sets.size) {
    out.push(`## Value sets
An attribute type written $name takes exactly one value from that set. A set written as another set "plus" or "without" some values has exactly that set's values with those added or removed.
${valueSetLines(repeats.sets).join('\n')}`)
  }
  if (repeats.shared.size) {
    out.push(`## Shared attributes
Attributes several elements take with the same type and meaning. An element's "shared:" line names the ones it takes; each works as described here.
${[...repeats.shared.values()].map(e => `- ${e.head}${e.desc ? ` — ${e.desc}` : ''}`).join('\n')}`)
  }

  out.push('## Elements')
  for (const key of [...groups.keys()].sort()) {
    const list = groups.get(key).sort((a, b) => (a.id === key ? -1 : b.id === key ? 1 : a.id.localeCompare(b.id)))
    const block = list.map(c => renderElement(c, catalog, policy, repeats))
    const ex = pickExample(list, catalog)
    if (ex) block.push(`Example (from the library's docs):\n\`\`\`html\n${ex.code}\n\`\`\``)
    out.push(block.join('\n\n'))
  }
  return out.join('\n\n')
}

export function buildUserPrompt(description) {
  return `Build this screen as a single HTML fragment:\n\n${description.trim()}`
}

export function buildFeedbackPrompt(violations, formatted) {
  const errors = violations.filter(v => v.severity === 'error').length
  if (!errors && violations.some(v => v.rule === 'accessibility')) return `The markup is compliant, but the rendered screen has problems, including critical accessibility ones (WCAG A/AA, found by axe-core):\n\n${formatted}\n\nReturn the full corrected JSON, still using only catalog elements, attributes, values and utility classes. Give every control an accessible name and every image a text alternative, using the attributes and slots the catalog lists for them (a label attribute or slot, aria-label). If the problem is inside an element's own markup and no catalog attribute fixes it, leave it and say so in "notes".`
  if (!errors) return `The markup is compliant, but it leaves out attributes that the design system's examples always set:\n\n${formatted}\n\nReturn the full corrected JSON with those attributes added (keep everything else), still using only catalog elements, attributes, values and utility classes. If one truly does not apply here, keep it out and say why in "notes".`
  return `The validator rejected that markup with ${errors} error${errors === 1 ? '' : 's'}:\n\n${formatted}\n\nReturn the full corrected JSON. Fix every error using only catalog elements, attributes, values and utility classes. If a feature cannot be built within the catalog, remove it and report it in "gaps" rather than working around the rules.`
}
