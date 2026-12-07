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
  const placed = placementInText(text, tag, tags)
  if (placed) return { parent: placed, evidence: 'description' }
  const cut = PART_SUFFIX.test(tag) ? tag.replace(PART_SUFFIX, '') : null
  for (const candidate of [`${tag}s`, `${tag}-group`, `${tag}-list`, cut].filter(Boolean)) {
    if (candidate !== tag && candidate.includes('-') && tags.has(candidate)) return { parent: candidate, evidence: 'naming' }
  }
  return null
}

// Placement written in prose, the way libraries such as Polaris describe their parts: "Use only
// as a child of `s-select` components", "Use table row as a child of table body", "a single
// cell within a grid layout". The parent is named by its tag or by its name in words (the tag
// without the library's prefix: s-table-body -> "table body"); the longest name wins, and a
// sentence that names two possible parents ("an ordered list or unordered list") names none.
const PLACEMENT = /\b(?:(?:first |direct )?child(?:ren)? of|within|inside|part of)\s+/gi
const SKIP_WORDS = new Set(['a', 'an', 'the', 'its', 'any', 'one'])
function placementInText(text, tag, tags) {
  const prefix = commonPrefix([...tags])
  const byWords = new Map([...tags].filter(t => t !== tag).map(t => [t.slice(prefix.length).split('-').join(' '), t]))
  const named = words => {
    for (let n = Math.min(4, words.length); n > 0; n--) {
      const phrase = words.slice(0, n).join(' ')
      if (tags.has(phrase) && phrase !== tag) return { tag: phrase, used: n }
      if (byWords.has(phrase)) return { tag: byWords.get(phrase), used: n }
    }
    return null
  }
  for (const m of text.matchAll(PLACEMENT)) {
    const clause = text.slice(m.index + m[0].length).split(/[.;:()]/)[0]
    const words = clause.toLowerCase().replace(/[`<>]/g, '').split(/[\s,]+/).filter(Boolean)
    while (words.length && SKIP_WORDS.has(words[0])) words.shift()
    const hit = named(words)
    if (!hit) continue
    // "an ordered list or unordered list": two possible parents, so no single one.
    const rest = words.slice(hit.used)
    if (rest[0] === 'or' || rest[1] === 'or') {
      const alt = rest.slice(rest.indexOf('or') + 1)
      while (alt.length && SKIP_WORDS.has(alt[0])) alt.shift()
      if (named(alt)) return null
    }
    return hit.tag
  }
  return null
}
/**
 * The tag prefix the library uses (minnow-, cds-): the first word that at least nine in ten of
 * its tags share. A few helpers without it (Carbon's feature-flags) do not hide the prefix.
 */
export const commonPrefix = tags => {
  const list = [...tags]
  const counts = new Map()
  for (const t of list) { const w = t.split('-')[0]; counts.set(w, (counts.get(w) || 0) + 1) }
  const [word, n] = [...counts].sort((a, b) => b[1] - a[1])[0] || []
  return word && n >= list.length * 0.9 ? `${word}-` : ''
}

/**
 * web-component-analyzer's older JSON ({ version: "experimental", tags: [...] }, as Carbon ships
 * it) in the schema's shape: one module per tag, types as { text }, and each attribute tied to
 * the property it sets. A tag listed twice keeps its first entry.
 */
export function fromAnalyzerFormat(manifest) {
  const seen = new Set()
  const typed = x => ({ ...x, ...(typeof x.type === 'string' ? { type: { text: x.type } } : {}) })
  const modules = []
  for (const t of manifest.tags || []) {
    if (!t.name || seen.has(t.name)) continue
    seen.add(t.name)
    const byAttribute = new Map((t.properties || []).filter(p => p.attribute).map(p => [p.attribute, p.name]))
    modules.push({
      path: t.path,
      declarations: [{
        kind: 'class',
        customElement: true,
        tagName: t.name,
        description: t.description || '',
        deprecated: t.deprecated ? t.deprecatedMessage || true : undefined,
        attributes: (t.attributes || []).map(a => ({ ...typed(a), ...(byAttribute.has(a.name) ? { fieldName: byAttribute.get(a.name) } : {}) })),
        members: (t.properties || []).filter(p => !p.attribute).map(p => ({ ...typed(p), kind: 'field' })),
        events: (t.events || []).map(typed),
        slots: t.slots || [],
        cssParts: t.cssParts || [],
        cssProperties: t.cssProperties || [],
      }],
    })
  }
  return { schemaVersion: `web-component-analyzer ${manifest.version || ''}`.trim(), analyzer: true, modules }
}

const NOT_LIBRARY = /(^|\/)([\w-]*stor(y|ies)[\w-]*|tests?|__tests__|examples?|demos?|docs)(\/|$)|\.(stories|story|test|spec)\.[cm]?[jt]sx?$/
// A valid custom element name: lowercase, starts with a letter, has a hyphen. A generator that
// could not evaluate a computed tag (`${prefix}-button`) writes the variable's name instead.
// Preview versions of elements: Carbon's src/components/slider/next/ defines cds-preview-slider
// beside the stable cds-slider. They count as experimental, left out unless the config asks.
const PREVIEW_PATH = /(^|\/)(next|preview|experimental|beta|labs?)(\/|$)/
const PREVIEW_TAG = /-(preview|experimental|beta|labs?)-/
const VALID_TAG = /^[a-z][a-z0-9._]*-[a-z0-9._-]*$/

export function readManifest(manifestPath, aliases) {
  const raw = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  const manifest = !raw.modules && Array.isArray(raw.tags) ? fromAnalyzerFormat(raw) : raw
  const declarations = (manifest.modules || []).flatMap(mod => (mod.declarations || []).map(d => ({ ...d, modulePath: mod.path })))
  const all = declarations.filter(d => d.customElement && d.tagName)
  // A manifest analysed from the whole source tree also lists the elements its stories, demos
  // and tests define; they are not part of the library.
  const elements = all.filter(d => VALID_TAG.test(d.tagName) && !NOT_LIBRARY.test(d.modulePath || ''))
  const tags = new Set(elements.map(d => d.tagName))
  const diagnostics = []
  const invalid = all.filter(d => !VALID_TAG.test(d.tagName))
  if (invalid.length) diagnostics.push(`Left out ${invalid.length} manifest entr${invalid.length === 1 ? 'y' : 'ies'} whose tag is not a valid custom element name: ${[...new Set(invalid.map(d => d.tagName))].join(', ')}`)
  const nonLibrary = all.filter(d => VALID_TAG.test(d.tagName) && !elements.includes(d))
  if (nonLibrary.length) diagnostics.push(`Left out ${nonLibrary.length} element(s) defined in stories, examples or tests: ${nonLibrary.slice(0, 5).map(d => `<${d.tagName}>`).join(', ')}${nonLibrary.length > 5 ? ', ...' : ''}`)
  const components = []
  for (const d of elements) {
    // An attribute listed twice keeps its first entry; one typed as a function is a method the
    // generator listed by mistake (s-modal's showoverlay): it cannot be set from HTML.
    const seen = new Set()
    const attributes = (d.attributes || []).filter(a => a.name && !/=>/.test(a.type?.text || '') && !seen.has(a.name) && seen.add(a.name))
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
      status: d.deprecated ? 'deprecated' : PREVIEW_PATH.test(d.modulePath || '') || PREVIEW_TAG.test(d.tagName) ? 'experimental' : 'stable',
      props,
      properties,
      events: (d.events || []).filter(e => e.name).map(e => ({ name: e.name, type: e.type?.text || '', description: e.description || '' })),
      slots: (d.slots || []).map(s => ({ name: s.name || '', description: s.description || '' })),
      cssParts: (d.cssParts || []).map(p => ({ name: p.name, description: p.description || '' })),
      cssProperties: (d.cssProperties || []).map(p => ({ name: p.name, description: p.description || '', ...(p.default != null ? { default: p.default } : {}), ...(p.syntax ? { syntax: p.syntax } : {}) })),
      cssStates: (d.cssStates || []).map(s => ({ name: s.name, description: s.description || '' })),
      inheritedPropsSet: 'global',
    }
    // web-component-analyzer lists only slots with a @slot tag: never the default slot, never
    // what a base class renders. Its list says what exists, not what does not.
    if (manifest.analyzer) component.slotsPartial = true
    if (parent) { component.parentId = parent.parent; component.parentEvidence = parent.evidence }
    components.push(component)
  }
  return { components, tags, schemaVersion: manifest.schemaVersion, diagnostics }
}
