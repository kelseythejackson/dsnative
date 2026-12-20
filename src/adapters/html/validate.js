// HTML validator: checks a generated HTML fragment against a web component catalog.
//
// Errors block; warnings and infos don't. The rules:
//   html-syntax            markup a browser would repair differently than written (a self-closed
//                          custom element swallows its siblings), duplicate attributes, stray end tags
//   unclosed-element       a custom element without its end tag
//   not-a-fragment         <!doctype>, <html>, <head> or <body>: a screen is a fragment
//   unknown-element        a custom element the catalog doesn't have
//   disallowed-component   a deprecated element
//   undefined-element      an element the library's script never defines (a stale build): warning
//   disallowed-element     <script>, <style>, <link>, <iframe> and the like
//   raw-html               a native element outside the policy's allow list (div, span, button…)
//   inline-svg             an <svg> outside a component, or non-drawing elements inside an icon
//   escape-hatch-attribute style (or another attribute the policy bans)
//   inline-event-handler   onclick and friends
//   unknown-class          a class that isn't one of the library's utility classes
//   unknown-attribute      an attribute the element doesn't have
//   invalid-attribute-value a value outside the attribute's type (enum, number, boolean="false")
//   unknown-slot           slot="x" where the parent element has no slot x, or no parent element
//   missing-slot           a part the examples always put in one slot, put elsewhere
//   ignored-content        text or children in an element with named slots only: never shown
//   composition            a part outside the element it belongs in
//   usually-set-prop       an attribute every example sets (a label, say) left out
//   duplicate-id, missing-id-reference   ids, and for/labelledby/aria-* references to them
//   no-components          a screen that uses none of the library's elements
import { parseFragment } from 'parse5'
import { closest } from '../../validate/closest.js'
import { SVG_ICON_ELEMENTS } from './examples.js'

const SVG_NS = 'http://www.w3.org/2000/svg'
const DISALLOWED = new Set(['script', 'style', 'link', 'meta', 'base', 'iframe', 'frame', 'object', 'embed', 'noscript', 'template', 'slot'])
const ID_REFS = new Set(['for', 'labelledby', 'describedby', 'aria-labelledby', 'aria-describedby', 'aria-controls', 'aria-owns', 'aria-activedescendant', 'aria-details', 'aria-errormessage', 'list', 'form', 'popovertarget'])
// parse5 errors that mean the markup isn't what it looks like.
const SYNTAX_ERRORS = new Set([
  'non-void-html-element-start-tag-with-trailing-solidus', 'duplicate-attribute', 'end-tag-without-matching-open-element',
  'missing-attribute-value', 'unexpected-character-in-attribute-name', 'unexpected-equals-sign-before-attribute-name',
  'missing-whitespace-between-attributes', 'eof-in-tag', 'unexpected-character-in-unquoted-attribute-value', 'end-tag-with-attributes',
])
// Native controls and the words to look for among the library's tags when suggesting one.
const NATIVE_HINT_WORDS = {
  button: ['button'], input: ['input', 'checkbox', 'switch', 'radio', 'slider', 'spinbutton', 'file'], select: ['select', 'listbox', 'combobox'],
  textarea: ['textarea'], dialog: ['dialog'], details: ['disclosure', 'accordion'], summary: ['disclosure', 'accordion'], progress: ['progress'],
  meter: ['meter'], label: ['input', 'checkbox', 'switch'], form: [], fieldset: ['radio-group'], div: [], span: [],
}
const POLICY_KEYS = ['allowedHtmlElements', 'escapeHatchAttributes', 'inlineSvgIcons', 'propOverrides', 'allowedClasses', 'includeExperimental', 'includeDeprecated']

/** The catalog's policy with any overrides from dsnative.config.json (which may hold other keys too). */
export function resolveHtmlPolicy(catalog, override = {}) {
  const policy = { allowedHtmlElements: [], escapeHatchAttributes: ['style'], inlineSvgIcons: false, propOverrides: {}, allowedClasses: [], ...catalog.policy }
  for (const k of POLICY_KEYS) if (override?.[k] !== undefined) policy[k] = override[k]
  return policy
}

export function buildHtmlIndex(catalog) {
  const components = new Map(Object.values(catalog.components).map(c => [c.tag || c.id, c]))
  return {
    components,
    tags: [...components.values()].filter(c => c.allowed).map(c => c.tag || c.id),
    utilities: Object.keys(catalog.utilities || {}),
    globalAttributes: new Set(catalog.attributeSets?.global || []),
    dsName: catalog.designSystem?.name || 'the design system',
  }
}

/**
 * @param {{ catalog?: import('../../types.js').Catalog, policy?: import('../../types.js').Policy }} [options]
 */
export function createHtmlValidator({ catalog, policy: override } = {}) {
  const index = buildHtmlIndex(catalog)
  const policy = resolveHtmlPolicy(catalog, override)
  const allowedHtml = new Set(policy.allowedHtmlElements)
  const escape = new Set(policy.escapeHatchAttributes)
  const classes = new Set([...index.utilities, ...(policy.allowedClasses || [])])

  function validate(code) {
    const t0 = Date.now()
    const violations = []
    const add = (v, loc) => violations.push({ severity: 'error', line: loc?.startLine ?? null, column: loc?.startCol ?? null, ...v })

    if (/^\s*<!doctype/i.test(code) || /<(html|head|body)(\s|>)/i.test(code)) {
      add({ rule: 'not-a-fragment', message: 'A screen is an HTML fragment: no <!doctype>, <html>, <head> or <body>.', hint: 'Return only the markup that goes inside the page body.' }, { startLine: 1, startCol: 1 })
    }

    const parseErrors = []
    const tree = parseFragment(code, { sourceCodeLocationInfo: true, onParseError: e => parseErrors.push(e) })
    for (const e of parseErrors) {
      // Self-closed elements are reported where the element is found, with its name.
      if (!SYNTAX_ERRORS.has(e.code) || e.code === 'non-void-html-element-start-tag-with-trailing-solidus') continue
      add({ rule: 'html-syntax', message: `HTML syntax: ${e.code.replace(/-/g, ' ')}.` }, e)
    }

    const ids = new Map()
    const refs = []
    let componentsUsed = 0

    const checkAttributes = (el, tag, comp, parentEl) => {
      const loc = el.sourceCodeLocation
      const attrLoc = name => loc?.attrs?.[name] || loc?.startTag || loc
      const present = new Set()
      for (const { name, value } of el.attrs || []) {
        present.add(name)
        const at = attrLoc(name)
        if (escape.has(name)) { add({ rule: 'escape-hatch-attribute', message: `The ${name} attribute is not allowed on <${tag}>.`, hint: name === 'style' ? 'Use the elements\' attributes, utility classes or tokens instead of inline styles.' : undefined }, at); continue }
        if (/^on[a-z]+$/.test(name)) { add({ rule: 'inline-event-handler', message: `Inline event handlers (${name}) are not allowed.`, hint: 'A screen is markup only; behavior is wired up by the app.' }, at); continue }
        if (name === 'class') {
          for (const cls of value.split(/\s+/).filter(Boolean)) {
            if (classes.has(cls)) continue
            const sugg = closest(cls, index.utilities)
            add({ rule: 'unknown-class', message: index.utilities.length ? `"${cls}" is not one of ${index.dsName}'s utility classes.` : `The class attribute is not allowed: ${index.dsName} has no utility classes.`, hint: sugg.length ? `Did you mean ${sugg.join(', ')}?` : undefined }, at)
          }
          continue
        }
        if (name === 'id') {
          if (ids.has(value)) add({ rule: 'duplicate-id', message: `The id "${value}" is used more than once.` }, at)
          else ids.set(value, at)
          continue
        }
        if (ID_REFS.has(name) && value.trim()) {
          for (const ref of value.trim().split(/\s+/)) refs.push({ ref, name, tag, at })
        }
        if (name === 'slot') {
          const parentTag = parentEl?.tagName
          const parentComp = parentTag && index.components.get(parentTag)
          if (!parentComp) add({ rule: 'unknown-slot', message: `slot="${value}" on <${tag}> does nothing: its parent ${parentTag ? `<${parentTag}>` : '(none)'} is not one of ${index.dsName}'s elements.`, hint: 'Put it directly inside the element whose slot it fills.' }, at)
          else {
            const names = parentComp.slots.map(s => s.name).filter(Boolean)
            // A partial slot list (web-component-analyzer's) cannot say a slot does not exist.
            if (!names.includes(value)) add({ rule: 'unknown-slot', ...(parentComp.slotsPartial ? { severity: 'warning' } : {}), message: `<${parentTag}> ${parentComp.slotsPartial ? 'documents' : 'has'} no slot named "${value}".`, hint: names.length ? `Its named slots: ${names.join(', ')}. Leave slot out for the default slot.` : `<${parentTag}> has only a default slot; leave slot out.` }, at)
          }
          continue
        }
        if (!comp) continue // native elements: any attribute (beyond the checks above)
        const def = comp.props.find(p => p.name === name)
        if (!def) {
          if (index.globalAttributes.has(name) || /^(aria|data)-/.test(name) || (policy.propOverrides?.[comp.id] || []).includes(name)) continue
          const property = comp.properties?.find(p => p.name.toLowerCase() === name.replace(/-/g, ''))
          // A form-associated element (one with a form property) takes the browser's form="id" attribute.
          if (name === 'form' && property) continue
          const sugg = closest(name, comp.props.map(p => p.name))
          add({ rule: 'unknown-attribute', message: `<${tag}> has no attribute "${name}".`, hint: property ? `${property.name} is a property without an attribute; it can't be set from HTML.` : sugg.length ? `Did you mean ${sugg.join(', ')}?` : `Its attributes: ${comp.props.map(p => p.name).join(', ') || 'none'}.` }, at)
          continue
        }
        if (def.deprecated) add({ rule: 'deprecated-attribute', severity: 'warning', message: `${name} on <${tag}> is deprecated.` }, at)
        const allowed = (def.values || []).map(String)
        if (def.kind === 'boolean') {
          if (value === 'false') add({ rule: 'invalid-attribute-value', message: `${name}="false" on <${tag}> turns ${name} ON: a boolean attribute is on whenever it is present.`, hint: `Leave ${name} out to turn it off.` }, at)
        } else if (def.kind === 'enum') {
          if (!allowed.includes(value)) {
            const sugg = closest(value, allowed)
            add({ rule: 'invalid-attribute-value', message: `${name}="${value}" is not a value of <${tag}> ${name}.`, hint: `Allowed: ${allowed.map(v => JSON.stringify(v)).join(', ')}.${sugg.length && sugg[0] !== value ? ` Did you mean ${JSON.stringify(sugg[0])}?` : ''}` }, at)
          }
        } else if (def.kind === 'number') {
          if ((value.trim() === '' || Number.isNaN(Number(value))) && !allowed.includes(value)) add({ rule: 'invalid-attribute-value', message: `${name} on <${tag}> takes a number, not "${value}".`, hint: allowed.length ? `Also allowed: ${allowed.map(v => JSON.stringify(v)).join(', ')}.` : undefined }, at)
        }
      }
      return present
    }

    const checkComponent = (el, tag, comp, ancestors, present) => {
      const loc = el.sourceCodeLocation
      const at = loc?.startTag || loc
      const componentAncestors = new Set(ancestors.map(a => a.comp?.id).filter(Boolean))
      if (loc && !loc.endTag) {
        if (/\/\s*>$/.test(code.slice(loc.startTag.startOffset, loc.startTag.endOffset))) add({ rule: 'html-syntax', message: `<${tag} /> cannot be self-closed: it stays open and swallows what follows.`, hint: `Write an end tag: <${tag}></${tag}>.` }, at)
        else add({ rule: 'unclosed-element', message: `<${tag}> has no end tag.`, hint: `Close it: </${tag}>.` }, at)
      }

      // Composition: where the element belongs.
      const r = comp.rules
      if (r?.requiresAncestor) {
        if (!componentAncestors.has(r.requiresAncestor)) {
          const proven = r.evidence === 'stories'
          add({ rule: 'composition', severity: proven ? 'error' : 'warning', message: `<${tag}> must be inside <${r.requiresAncestor}>.`, hint: proven ? `Every one of the ${r.observed} examples puts it there.` : r.evidence === 'naming' ? 'Its name says it is a part of that element.' : r.evidence === 'description' ? 'The library\'s description of it says so.' : undefined }, at)
        }
      } else if (comp.parentId && comp.usage) {
        // A part that belongs to several elements (an option in a select, listbox or combobox):
        // accept any parent element the examples show, if they (nearly) always show one.
        const parents = Object.entries(comp.usage.parents || {}).filter(([k]) => index.components.has(k))
        const share = parents.reduce((n, [, k]) => n + k, 0) / Math.max(comp.usage.occurrences || 0, 1)
        if (parents.length && share >= 0.9 && !parents.some(([k]) => componentAncestors.has(k))) {
          add({ rule: 'composition', severity: 'warning', message: `<${tag}> belongs inside ${parents.map(([k]) => `<${k}>`).join(', ')}.`, hint: 'That is where the examples put it.' }, at)
        }
      }

      // A part the examples always put in one named slot.
      const u = comp.usage
      const slotValues = Object.keys(u?.propValues?.slot || {})
      if (u && u.occurrences >= 3 && (u.propPresence?.slot || 0) === u.occurrences && slotValues.length === 1) {
        const got = (el.attrs || []).find(a => a.name === 'slot')?.value
        if (got !== slotValues[0]) {
          add({ rule: 'missing-slot', message: `<${tag}> goes in its parent's "${slotValues[0]}" slot in all ${u.occurrences} examples${got ? `, not "${got}"` : ''}.`, hint: `Add slot="${slotValues[0]}"; without it, it lands in the default slot.` }, at)
        }
      }

      // Content an element never shows: with named slots only, whatever goes to the default slot
      // (text, or children without slot="…") is not rendered. An element that declares no slots
      // at all may just not document them, so it is left alone; so is one whose list is partial.
      const slotNames = (comp.slots || []).map(s => s.name || '')
      if (slotNames.length && !slotNames.includes('') && !comp.slotsPartial) {
        const stray = (el.childNodes || []).find(n => (n.nodeName === '#text' && n.value.trim()) || (n.tagName && !(n.attrs || []).some(a => a.name === 'slot')))
        if (stray) {
          const named = slotNames.map(n => `"${n}"`).join(', ')
          const what = stray.tagName ? `<${stray.tagName}> without a slot attribute` : `the text "${stray.value.trim().replace(/\s+/g, ' ').slice(0, 40)}"`
          const asAttr = ['value', 'label'].find(n => comp.props.some(p => p.name === n))
          add({ rule: 'ignored-content', message: `<${tag}> has no default slot, so ${what} is never shown.`, hint: `${asAttr && !stray.tagName ? `Use the ${asAttr} attribute instead, or put` : 'Put'} content in one of its slots (${named}) with slot="…".` }, stray.sourceCodeLocation || at)
        }
      }

      // Attributes every example sets, though the types call them optional (labels, mostly).
      for (const s of comp.usuallySet || []) {
        if (present.has(s.prop)) continue
        add({ rule: 'usually-set-prop', severity: s.uses === s.of ? 'warning' : 'info', message: `<${tag}> is given ${s.prop} in ${s.uses === s.of ? 'all' : `${s.uses} of`} ${s.of} examples.`, hint: comp.props.find(p => p.name === s.prop)?.description?.split(/(?<=\.)\s/)[0] || 'Leave it out only on purpose.', component: comp.id, prop: s.prop }, at)
      }
    }

    const walk = (node, ancestors, inSvg) => {
      for (const el of node.childNodes || []) {
        if (!el.tagName) continue
        const tag = el.tagName
        const loc = el.sourceCodeLocation
        const at = loc?.startTag || loc
        const parentEl = node.tagName ? node : null
        const svg = el.namespaceURI === SVG_NS
        let comp = null

        if (DISALLOWED.has(tag)) {
          add({ rule: 'disallowed-element', message: `<${tag}> is not allowed in a screen.`, hint: tag === 'script' ? 'A screen is markup only.' : tag === 'style' ? 'Use utility classes and the elements\' own attributes.' : undefined }, at)
          continue
        }
        if (svg) {
          if (tag === 'svg' && !policy.inlineSvgIcons) add({ rule: 'raw-html', message: 'Inline <svg> is not allowed.' }, at)
          else if (tag === 'svg' && !ancestors.some(a => a.comp)) add({ rule: 'inline-svg', message: 'An inline <svg> icon must sit inside one of the library\'s elements (in a slot such as start or end).' }, at)
          else if (tag !== 'svg' && policy.inlineSvgIcons && !SVG_ICON_ELEMENTS.has(tag)) add({ rule: 'inline-svg', message: `<${tag}> is not allowed inside an inline icon; draw it with shape elements (path, circle, rect…).` }, at)
          for (const a of el.attrs || []) {
            if (escape.has(a.name)) add({ rule: 'escape-hatch-attribute', message: `The ${a.name} attribute is not allowed on <${tag}>.` }, loc?.attrs?.[a.name] || at)
            else if (/^on[a-z]+$/i.test(a.name)) add({ rule: 'inline-event-handler', message: `Inline event handlers (${a.name}) are not allowed.` }, loc?.attrs?.[a.name] || at)
            else if (a.name === 'slot') checkAttributes({ ...el, attrs: [a] }, tag, null, parentEl)
          }
          walk(el, [{ tag, comp: null }, ...ancestors], true)
          continue
        }
        if (inSvg) {
          // HTML inside an icon (through foreignObject): never part of an icon.
          add({ rule: 'inline-svg', message: `<${tag}> is not allowed inside an inline icon.` }, at)
        } else if (tag.includes('-')) {
          comp = index.components.get(tag)
          if (!comp) {
            const sugg = closest(tag, index.tags)
            add({ rule: 'unknown-element', message: `<${tag}> is not one of ${index.dsName}'s elements.`, hint: sugg.length ? `Did you mean ${sugg.map(s => `<${s}>`).join(', ')}? If nothing fits, report it as a gap.` : 'If nothing in the catalog fits, leave it out and report it as a gap.' }, at)
          } else if (!comp.allowed) {
            add({ rule: 'disallowed-component', message: `<${tag}> is ${comp.status === 'deprecated' ? 'deprecated' : 'not available for screens'}.` }, at)
          } else {
            componentsUsed++
            if (comp.undefinedAtRuntime) add({ rule: 'undefined-element', severity: 'warning', message: `<${tag}> is in the manifest, but ${index.dsName}'s script never defines it, so it renders as an unknown element.`, hint: 'The library\'s build is probably stale: rebuild it, then re-ingest.' }, at)
          }
        } else if (!allowedHtml.has(tag)) {
          const words = NATIVE_HINT_WORDS[tag]
          const matches = words?.length ? index.tags.filter(t => words.some(w => t.split('-').slice(1).join('-') === w || t.endsWith(`-${w}`))) : []
          const hint = matches.length ? `Use ${matches.map(t => `<${t}>`).join(', ')}.` : tag === 'div' || tag === 'span' ? 'Layout comes from the library\'s elements and utility classes on an allowed element (section, p, ul…).' : undefined
          add({ rule: 'raw-html', message: `<${tag}> is not allowed in a screen.`, hint }, at)
        }

        const present = checkAttributes(el, tag, comp?.allowed ? comp : null, parentEl)
        if (comp?.allowed) checkComponent(el, tag, comp, ancestors, present)
        walk(el, [{ tag, comp: comp?.allowed ? comp : null }, ...ancestors], false)
      }
    }
    walk(tree, [], false)

    for (const r of refs) {
      if (!ids.has(r.ref)) add({ rule: 'missing-id-reference', severity: 'warning', message: `${r.name}="${r.ref}" on <${r.tag}> points at an id that isn't in the screen.`, hint: 'Give the element it names that id, or drop the reference.' }, r.at)
    }
    if (!componentsUsed && code.trim()) add({ rule: 'no-components', message: `The screen uses none of ${index.dsName}'s elements.` }, { startLine: 1, startCol: 1 })

    violations.sort((a, b) => (a.line ?? 0) - (b.line ?? 0) || (a.column ?? 0) - (b.column ?? 0))
    const errors = violations.filter(v => v.severity === 'error').length
    return {
      ok: errors === 0,
      errors,
      warnings: violations.filter(v => v.severity === 'warning').length,
      infos: violations.filter(v => v.severity === 'info').length,
      violations,
      ms: Date.now() - t0,
    }
  }

  return { index, policy, validate, dispose() {} }
}
