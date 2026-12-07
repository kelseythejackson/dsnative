// Custom Elements Manifest -> catalog components. One component per custom element: its tag is
// its id. Attributes become props (typed through the package's declarations); events, slots,
// CSS parts, CSS custom properties and states are kept for the prompt and the validator.
// Properties without an attribute cannot be set from HTML; they are listed apart.
import fs from 'node:fs'
import { attributeType } from './types.js'

// HTML's global attributes: allowed on every element, so never "unknown" in examples.
export const GLOBAL_ATTRIBUTES = [
  'accesskey', 'autocapitalize', 'autofocus', 'class', 'contenteditable', 'dir', 'draggable', 'enterkeyhint', 'hidden', 'id',
  'inert', 'inputmode', 'is', 'itemid', 'itemprop', 'itemref', 'itemscope', 'itemtype', 'lang', 'nonce', 'part', 'popover',
  'role', 'slot', 'spellcheck', 'style', 'tabindex', 'title', 'translate',
]

const firstSentence = text => (text || '').replace(/\s+/g, ' ').trim()

/**
 * The element a subcomponent belongs inside, if the library says so: its description ("One tab
 * of a `<x-tabs>`", "Place it in a `<x-menu>`"), else its name (x-tab -> x-tabs,
 * x-radio -> x-radio-group, x-accordion-item -> x-accordion). Only suffixes that name a part
 * (-item, -slide, -panel, -cell, -row) are cut, so x-alert-dialog is not read as part of
 * x-alert. Examples then confirm or refute the guess.
 */
const PART_SUFFIX = /-(item|slide|panel|cell|row)$/
export function inferParent(tag, description, tags) {
  const text = firstSentence(description)
  const mention = re => { const m = text.match(re); return m && tags.has(m[1]) && m[1] !== tag ? m[1] : null }
  const fromText =
    mention(/^(?:One|An?|The|Each)\b[^.]*?\b(?:of|in|inside|within) (?:an?|the|its) `?<([a-z][\w-]*-[\w-]*)>`?/i) ||
    mention(/\b(?:Place|Put|Use|Nest) (?:it|this|them)\b[^.]*?\b(?:in|inside|within) (?:an?|the|its) `?<([a-z][\w-]*-[\w-]*)>`?/i) ||
    mention(/\bchild of (?:an?|the) `?<([a-z][\w-]*-[\w-]*)>`?/i)
  if (fromText) return { parent: fromText, evidence: 'description' }
  const cut = PART_SUFFIX.test(tag) ? tag.replace(PART_SUFFIX, '') : null
  for (const candidate of [`${tag}s`, `${tag}-group`, `${tag}-list`, cut].filter(Boolean)) {
    if (candidate !== tag && candidate.includes('-') && tags.has(candidate)) return { parent: candidate, evidence: 'naming' }
  }
  return null
}

export function readManifest(manifestPath, aliases) {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  const declarations = (manifest.modules || []).flatMap(mod => (mod.declarations || []).map(d => ({ ...d, modulePath: mod.path })))
  const elements = declarations.filter(d => d.customElement && d.tagName)
  const tags = new Set(elements.map(d => d.tagName))
  const diagnostics = []
  const components = []
  for (const d of elements) {
    const attributes = d.attributes || []
    const props = attributes.map(a => {
      const t = attributeType(a.type?.text, aliases)
      if (t.unresolved) diagnostics.push(`<${d.tagName}> ${a.name}: type ${t.unresolved.join(', ')} not found in the declarations`)
      let def = a.default
      if (typeof def === 'string') { const q = def.match(/^(['"`])(.*)\1$/); if (q) def = q[2]; else if (/^-?\d+(\.\d+)?$/.test(def)) def = Number(def); else if (def === 'true' || def === 'false') def = def === 'true'; else if (/^(undefined|null)$/.test(def)) def = undefined }
      const prop = { name: a.name, kind: t.kind, type: t.type, required: false, description: a.description || '', attribute: true }
      if (t.values) prop.values = t.values
      if (t.allowsBoolean) prop.allowsBoolean = true
      if (def !== undefined) prop.default = def
      if (a.fieldName) prop.property = a.fieldName
      if (a.deprecated) prop.deprecated = true
      return prop
    })
    const withAttribute = new Set(attributes.map(a => a.fieldName).filter(Boolean))
    const properties = (d.members || [])
      .filter(m => m.kind === 'field' && !m.static && (!m.privacy || m.privacy === 'public') && !/^[_#]/.test(m.name) && !withAttribute.has(m.name))
      .map(m => ({ name: m.name, type: m.type?.text || '', description: m.description || '', readonly: !!m.readonly }))
    const parent = inferParent(d.tagName, d.description || d.summary, tags)
    const component = {
      id: d.tagName,
      name: d.tagName,
      tag: d.tagName,
      className: d.name,
      modulePath: d.modulePath,
      description: d.description || d.summary || '',
      status: d.deprecated ? 'deprecated' : 'stable',
      props,
      properties,
      events: (d.events || []).filter(e => e.name).map(e => ({ name: e.name, type: e.type?.text || '', description: e.description || '' })),
      slots: (d.slots || []).map(s => ({ name: s.name || '', description: s.description || '' })),
      cssParts: (d.cssParts || []).map(p => ({ name: p.name, description: p.description || '' })),
      cssProperties: (d.cssProperties || []).map(p => ({ name: p.name, description: p.description || '', ...(p.default != null ? { default: p.default } : {}), ...(p.syntax ? { syntax: p.syntax } : {}) })),
      cssStates: (d.cssStates || []).map(s => ({ name: s.name, description: s.description || '' })),
      inheritedPropsSet: 'global',
    }
    if (parent) { component.parentId = parent.parent; component.parentEvidence = parent.evidence }
    components.push(component)
  }
  return { components, tags, schemaVersion: manifest.schemaVersion, diagnostics }
}
