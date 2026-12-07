// The HTML adapter's catalog: a web component library described by a Custom Elements Manifest
// (test/fixtures/wc-ds), with attribute types from its declarations, html examples from its docs,
// utility classes from its stylesheets, and the runtime assets a page loads.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import fs from 'node:fs'
import os from 'node:os'
import { fileURLToPath } from 'node:url'
import { detectConfig } from '../src/config.js'
import { buildCatalog } from '../src/ingest/index.js'
import { createValidator } from '../src/validate/index.js'
import { attributeType } from '../src/adapters/html/types.js'
import { inferParent, readManifest } from '../src/adapters/html/manifest.js'
import { utilityClasses } from '../src/adapters/html/catalog.js'
import { analyzeHtml } from '../src/adapters/html/examples.js'
import { checkRuntime } from '../src/adapters/html/runtime.js'
import { closeBrowser } from '../src/render/browser.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const target = 'test/fixtures/wc-ds'
let detected, cat

before(async () => {
  detected = detectConfig(target, root)
  cat = await buildCatalog(detected.config, { projectRoot: root })
})
after(() => closeBrowser())
const comp = id => cat.components[id]
const prop = (id, name) => comp(id).props.find(p => p.name === name)
const example = (pred) => Object.values(cat.examples).find(pred)

test('html: a package with a Custom Elements Manifest is detected as web components', () => {
  const raw = detected.raw
  assert.equal(raw.framework, 'html')
  assert.equal(raw.manifest, 'test/fixtures/wc-ds/custom-elements.json')
  assert.deepEqual(raw.types, ['test/fixtures/wc-ds/dist/**/*.d.ts'])
  assert.deepEqual(raw.tokens, ['test/fixtures/wc-ds/tokens/tokens.css'])
  assert.deepEqual(raw.utilities, ['test/fixtures/wc-ds/utilities/utilities.css'])
  // Agent notes are not usage docs.
  assert.ok(!raw.docs.some(f => f.endsWith('CLAUDE.md')))
  assert.deepEqual([...raw.docs].sort(), ['test/fixtures/wc-ds/docs/button.mdx', 'test/fixtures/wc-ds/docs/icons.md', 'test/fixtures/wc-ds/docs/tabs.md'])
  assert.equal(raw.inlineSvgIcons, true)
  // React fixtures are still React.
  assert.equal(detectConfig('test/fixtures/acme-ds', root).raw.framework, 'react')
})

test('html: one component per custom element, with the manifest\'s API', () => {
  assert.equal(cat.designSystem.framework, 'html')
  assert.equal(cat.designSystem.name, '@acme/wc')
  assert.equal(cat.designSystem.tagPrefix, 'x-')
  assert.deepEqual(Object.keys(cat.components).sort(), ['x-button', 'x-legacy', 'x-tab', 'x-tab-panel', 'x-tabs'])
  const b = comp('x-button')
  assert.equal(b.tag, 'x-button')
  assert.equal(b.allowed, true)
  assert.deepEqual(b.events, [{ name: 'x-press', type: '', description: 'Pressed.' }])
  assert.deepEqual(b.slots.map(s => s.name), ['', 'start'])
  assert.deepEqual(b.cssParts.map(p => p.name), ['base'])
  assert.equal(b.cssProperties[0].name, '--x-button-bg')
  assert.equal(b.inheritedPropsSet, 'global')
  assert.ok(cat.attributeSets.global.includes('slot'))
  // Deprecated elements are catalogued but not used for generation.
  assert.equal(comp('x-legacy').status, 'deprecated')
  assert.equal(comp('x-legacy').allowed, false)
  // Public properties without an attribute can't be set from HTML; they are listed apart.
  assert.deepEqual(comp('x-tabs').properties.map(p => p.name), ['selectedIndex'])
  assert.deepEqual(comp('x-tabs').props.map(p => p.name), ['label', 'activation', 'heading-level'])
})

test('html: named attribute types are resolved through the declarations', () => {
  assert.deepEqual(prop('x-button', 'variant'), { name: 'variant', kind: 'enum', type: 'XButtonVariant', required: false, description: 'Appearance.', attribute: true, values: ['default', 'primary', 'danger'], default: 'default', property: 'variant' })
  assert.deepEqual(prop('x-button', 'size').values, ['s', 'm', 'l'])
  assert.equal(prop('x-button', 'disabled').kind, 'boolean')
  assert.deepEqual(prop('x-tabs', 'activation').values, ['automatic', 'manual'])
  assert.deepEqual(prop('x-tabs', 'heading-level').values, [2, 3, 4])
  // A number that also takes a keyword.
  assert.equal(prop('x-button', 'step').kind, 'number')
  assert.deepEqual(prop('x-button', 'step').values, ['any'])
  // A name the declarations don't define is free text, and the catalog says so.
  assert.equal(prop('x-button', 'mystery').kind, 'string')
  assert.ok(cat.quality.diagnostics.some(d => /x-button> mystery: type XMystery not found/.test(d)))
})

test('html: attributeType handles unions, literals and unknown names', () => {
  const aliases = new Map([['V', { literals: ['a', 'b'], booleans: false, open: [] }]])
  assert.deepEqual(attributeType("V | 'c' | undefined", aliases), { kind: 'enum', type: "V | 'c' | undefined", values: ['a', 'b', 'c'] })
  assert.deepEqual(attributeType('boolean', aliases), { kind: 'boolean', type: 'boolean' })
  assert.deepEqual(attributeType('string | null', aliases), { kind: 'string', type: 'string | null' })
  assert.deepEqual(attributeType("'x' | string", aliases), { kind: 'string', type: "'x' | string", values: ['x'] })
  assert.deepEqual(attributeType('Nope', aliases).unresolved, ['Nope'])
  assert.equal(attributeType(undefined, aliases).kind, 'string')
  // Open types this reader doesn't evaluate are free text, not "not found".
  for (const t of ['any', 'MaybeResponsive<V>', '`${number}px`', 'string[]', '() => void', "'a' | ... 188 more ... | 'z'"]) {
    const r = attributeType(t, aliases)
    assert.equal(r.kind, 'string', t)
    assert.equal(r.unresolved, undefined, t)
  }
})

test('html: placement written in prose names the parent, by tag or in words', () => {
  // As Polaris describes its parts.
  const tags = new Set(['s-select', 's-option', 's-table', 's-table-body', 's-table-row', 's-table-cell', 's-table-header', 's-table-header-row', 's-ordered-list', 's-unordered-list', 's-list-item', 's-grid', 's-grid-item', 's-button', 's-button-group'])
  const parent = (tag, text) => inferParent(tag, text, tags)
  assert.deepEqual(parent('s-option', 'Represents a single option. Use only as a child of `s-select` components.'), { parent: 's-select', evidence: 'description' })
  assert.equal(parent('s-table-cell', 'A single data cell within a table row. Use table cell as a child of table row.').parent, 's-table-row')
  assert.equal(parent('s-table-header-row', 'The header row of a table. Use table header row as the first child of table (before table body).').parent, 's-table')
  assert.equal(parent('s-grid-item', 'A single cell within a grid layout.').parent, 's-grid')
  // Two possible parents: none is required.
  assert.equal(parent('s-list-item', 'A single entry within an ordered list or unordered list.'), null)
  // Nothing in the text: the name is only a guess.
  assert.deepEqual(parent('s-button', 'Configure the following properties on the button component.'), { parent: 's-button-group', evidence: 'naming' })
})

test('html: parents come from descriptions or names, and examples confirm them', () => {
  const tags = new Set(['x-tabs', 'x-tab', 'x-alert', 'x-alert-dialog', 'x-radio', 'x-radio-group', 'x-list', 'x-list-item', 'x-menu'])
  assert.deepEqual(inferParent('x-tab', 'One tab of a `<x-tabs>`.', tags), { parent: 'x-tabs', evidence: 'description' })
  assert.deepEqual(inferParent('x-tab', 'Put it inside the `<x-menu>`.', tags), { parent: 'x-menu', evidence: 'description' })
  assert.deepEqual(inferParent('x-radio', '', tags), { parent: 'x-radio-group', evidence: 'naming' })
  assert.deepEqual(inferParent('x-list-item', '', tags), { parent: 'x-list', evidence: 'naming' })
  assert.equal(inferParent('x-alert-dialog', 'A modal dialog.', tags), null)

  assert.deepEqual(comp('x-tab').rules, { requiresAncestor: 'x-tabs', evidence: 'stories', observed: 3 })
  assert.equal(comp('x-tab').parentEvidence, 'description')
  assert.equal(comp('x-tab-panel').rules.requiresAncestor, 'x-tabs')
  assert.equal(comp('x-button').parentId, undefined)
})

test('html: html code blocks in docs become examples, marked on- or off-system', () => {
  const ids = Object.keys(cat.examples)
  // The reformatted copy of "Basic", the js block and the block without custom elements are dropped.
  assert.equal(ids.filter(id => id.startsWith('docs/tabs.md')).length, 2)
  const basic = example(e => e.name === 'Basic')
  assert.equal(basic.clean, true)
  assert.equal(basic.kind, 'docs')
  assert.equal(basic.title, 'tabs')
  assert.equal(basic.metaComponent, 'x-tabs')
  assert.deepEqual(basic.issues, [])

  assert.deepEqual(example(e => e.name === 'With a styled heading').issues, ['style attribute on <h3>'])

  const variants = example(e => e.name === 'Variants')
  assert.equal(variants.title, 'Button')
  assert.deepEqual(variants.issues, ['raw <div>'])

  // The indented fence inside <Demo> is read too; utility classes (escapes undone) are fine,
  // a deprecated element is not.
  const indented = Object.values(cat.examples).find(e => e.code.includes('variant="huge"'))
  assert.ok(indented, 'indented fence')
  assert.deepEqual(indented.issues, ['deprecated component <x-legacy>'])

  const off = example(e => e.name === 'Off-system')
  assert.deepEqual([...off.issues].sort(), ['<script> element', 'class "fancy" is not a utility class', 'inline event handler onclick on <x-button>', 'unknown element <x-unknown>'].sort())
})

test('html: usage statistics and value checks run on html examples', () => {
  assert.deepEqual(cat.quality.storyValueMismatches, [{ component: 'x-button', prop: 'variant', value: 'huge', example: Object.values(cat.examples).find(e => e.code.includes('variant="huge"')).id }])
  assert.equal(comp('x-tabs').usage.propValues.label['Product details'], 1)
  assert.equal(comp('x-tab').usage.propPresence.slot, 3)
  assert.equal(comp('x-tab').usage.parents['x-tabs'], 3)
  assert.equal(cat.quality.docSnippets, 8)
  assert.equal(cat.quality.allowedWithExamples, 4)
})

test('html: utility classes and runtime assets', () => {
  assert.deepEqual(Object.keys(cat.utilities), ['x-gap--m', 'x-gap--s', 'x-hide@sm', 'x-stack', 'x-text--lg@md'])
  assert.equal(cat.utilities['x-stack'], 'test/fixtures/wc-ds/utilities/utilities.css')
  assert.deepEqual([...utilityClasses('.a{} .b:hover, .c > .d::before {} /* .e */ @media (x) { .f\\:g {} }')].sort(), ['a', 'b', 'c', 'd', 'f:g'])
  assert.deepEqual(cat.designSystem.runtime, {
    script: 'test/fixtures/wc-ds/dist/wc.js',
    module: true,
    styles: ['test/fixtures/wc-ds/tokens/tokens.css', 'test/fixtures/wc-ds/utilities/utilities.css'],
  })
  assert.equal(cat.tokens.length, 6)
})

test('html: the shared validator dispatches by framework', () => {
  const v = createValidator({ catalog: cat, projectRoot: root })
  assert.equal(v.validate('<x-button variant="primary">Go</x-button>', { lang: 'html' }).ok, true)
})

test('html: inline SVG icons are on-system inside a component, drawn with plain shapes', () => {
  assert.equal(cat.policy.inlineSvgIcons, true)
  const slotted = example(e => e.name === 'Icon in a slot')
  assert.deepEqual(slotted.issues, [])
  assert.equal(slotted.clean, true)
  assert.deepEqual(example(e => e.name === 'Icon outside a component').issues, ['inline <svg> outside a component'])

  const components = new Map([['x-button', comp('x-button')]])
  const opts = { components, utilities: new Set(), allowedHtml: new Set(), escapeHatchAttributes: ['style'] }
  // (The catalog keeps a varied few examples per component, so this one is checked directly.)
  assert.deepEqual(analyzeHtml('<x-button><svg slot="start"><foreignObject></foreignObject></svg>Go</x-button>', { ...opts, inlineSvgIcons: true }).issues, ['<foreignObject> inside an inline icon'])

  // With the policy off, any SVG is raw markup.
  const code = '<x-button><svg slot="start"><path d="M0 0"/></svg>Go</x-button>'
  assert.deepEqual(analyzeHtml(code, { ...opts, inlineSvgIcons: false }).issues, ['raw <svg>', 'raw <path>'])
  assert.deepEqual(analyzeHtml(code, { ...opts, inlineSvgIcons: true }).issues, [])
  // Styling an icon inline is still an escape hatch.
  assert.deepEqual(analyzeHtml('<x-button><svg style="color:red"><path/></svg></x-button>', { ...opts, inlineSvgIcons: true }).issues, ['style attribute on <svg>'])
})

test('html: ingest loads the library\'s script and lists the manifest elements it never defines', async () => {
  const q = cat.quality.runtime
  assert.equal(q.checked, 5)
  assert.equal(q.defined, 4)
  assert.deepEqual(q.undefined, ['x-legacy'])
  assert.equal(comp('x-legacy').undefinedAtRuntime, true)
  assert.equal(comp('x-button').undefinedAtRuntime, undefined)
  // x-legacy is deprecated, so it is noted but not raised as a problem for screens.
  assert.ok(cat.quality.diagnostics.some(d => /never defines <x-legacy> \(not used for screens\)/.test(d)))
  assert.ok(!cat.quality.diagnostics.some(d => /Is the bundle stale/.test(d)))

  // A usable element the script never defines: a stale bundle.
  const stale = structuredClone(cat)
  stale.components['x-legacy'].allowed = true
  const v = createValidator({ catalog: stale, projectRoot: root })
  const r = v.validate('<x-legacy>Old</x-legacy>', { lang: 'html' })
  assert.equal(r.ok, true)
  assert.deepEqual(r.violations.filter(x => x.rule === 'undefined-element').map(x => x.severity), ['warning'])

  // No script: skipped with the reason, not an ingest failure.
  const none = structuredClone(cat)
  none.designSystem.runtime = { script: 'test/fixtures/wc-ds/dist/missing.js', styles: [] }
  assert.match((await checkRuntime(none, root)).skipped, /script is missing/)
})

test('html: a manifest that lists methods as attributes, or an attribute twice', () => {
  // As Polaris's does: s-modal's showoverlay is a method; s-text-field lists value twice.
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-cem-'))
  const file = path.join(dir, 'custom-elements.json')
  fs.writeFileSync(file, JSON.stringify({ schemaVersion: '2.1.0', modules: [{ path: 'x.js', declarations: [{ kind: 'class', customElement: true, tagName: 's-modal', name: 'Modal', attributes: [
    { name: 'heading', type: { text: 'string' } },
    { name: 'showoverlay', type: { text: '() => void' } },
    { name: 'heading', type: { text: 'number' } },
  ] }] }] }))
  try {
    const { components, diagnostics } = readManifest(file, new Map())
    assert.deepEqual(components[0].props.map(p => [p.name, p.kind]), [['heading', 'string']])
    assert.deepEqual(diagnostics, [])
  } finally { fs.rmSync(dir, { recursive: true, force: true }) }
})

test('html: the config can name the script that defines the elements', async () => {
  // A library whose script lives on its vendor's CDN, saved next to the project.
  const named = await buildCatalog({ ...detected.config, script: 'test/fixtures/wc-ds/dist/wc.js' }, { projectRoot: root })
  assert.equal(named.designSystem.runtime.script, 'test/fixtures/wc-ds/dist/wc.js')
  assert.equal(named.quality.runtime.defined, 4)
  const missing = await buildCatalog({ ...detected.config, script: 'vendor/not-downloaded.js' }, { projectRoot: root })
  assert.equal(missing.designSystem.runtime.script, 'vendor/not-downloaded.js')
  assert.match(missing.quality.runtime.skipped, /script is missing: vendor\/not-downloaded\.js/)
})
