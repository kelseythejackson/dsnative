// The HTML validator, against the web component fixture (test/fixtures/wc-ds).
import { test, before } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { detectConfig } from '../src/config.js'
import { buildCatalog } from '../src/ingest/index.js'
import { createHtmlValidator, resolveHtmlPolicy } from '../src/adapters/html/validate.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
let cat, v
before(async () => {
  cat = await buildCatalog(detectConfig('test/fixtures/wc-ds', root).config, { projectRoot: root })
  v = createHtmlValidator({ catalog: cat })
})
const run = code => v.validate(code)
const rules = (code, severity) => run(code).violations.filter(x => !severity || x.severity === severity).map(x => x.rule)
const find = (code, rule) => run(code).violations.find(x => x.rule === rule)

const TABS = `<x-tabs label="Details">
  <x-tab slot="tab" selected>One</x-tab>
  <x-tab-panel><p>First</p></x-tab-panel>
</x-tabs>`

test('html validate: an on-system screen passes', () => {
  const r = run(`<section class="x-stack x-gap--m">
  <h2>Account</h2>
  ${TABS}
  <x-button variant="primary" size="m" step="2">Save</x-button>
  <x-button step="any" disabled>Later</x-button>
</section>`)
  assert.deepEqual(r.violations, [])
  assert.equal(r.ok, true)
})

test('html validate: violations carry the source position', () => {
  const x = find('<section>\n  <x-button variant="huge">Go</x-button>\n</section>', 'invalid-attribute-value')
  assert.equal(x.line, 2)
  assert.equal(x.column, 13)
  assert.match(x.hint, /Allowed: "default", "primary", "danger"/)
})

test('html validate: unknown and deprecated elements', () => {
  const x = find('<x-buton>Go</x-buton>', 'unknown-element')
  assert.match(x.hint, /Did you mean <x-button>/)
  assert.match(x.hint, /gap/)
  assert.ok(rules('<x-legacy></x-legacy><x-button>Go</x-button>').includes('disallowed-component'))
  assert.deepEqual(rules('<p>Hello</p>'), ['no-components'])
})

test('html validate: native elements outside the allow list, with suggestions', () => {
  assert.match(find('<x-button>Go</x-button><button>Raw</button>', 'raw-html').hint, /<x-button>/)
  assert.match(find('<x-button>Go</x-button><div>x</div>', 'raw-html').hint, /utility classes/)
  for (const tag of ['script', 'style', 'iframe']) {
    assert.ok(rules(`<x-button>Go</x-button><${tag}></${tag}>`).includes('disallowed-element'), tag)
  }
  assert.ok(rules('<!doctype html><html><body><x-button>Go</x-button></body></html>').includes('not-a-fragment'))
})

test('html validate: attributes', () => {
  assert.match(find('<x-button varient="primary">Go</x-button>', 'unknown-attribute').hint, /Did you mean variant/)
  // Global, aria-* and data-* attributes are always fine.
  assert.deepEqual(rules('<x-button id="go" title="Go" aria-label="Go" data-x="1" hidden>Go</x-button>'), [])
  // A property without an attribute can't be set from HTML, except form="id" on a
  // form-associated element (one with a form property), which the browser handles.
  assert.match(find('<x-button value="a">Go</x-button>', 'unknown-attribute').hint, /property without an attribute/)
  assert.deepEqual(rules('<x-button form="f">Go</x-button>', 'error'), [])
  assert.ok(rules(TABS.replace('label="Details"', 'label="Details" form="f"')).includes('unknown-attribute'))
  // Boolean attributes: present means on.
  assert.match(find('<x-button disabled="false">Go</x-button>', 'invalid-attribute-value').message, /turns disabled ON/)
  // Numbers, and the extra non-numeric values a number attribute accepts.
  assert.ok(rules('<x-button step="lots">Go</x-button>').includes('invalid-attribute-value'))
  assert.deepEqual(rules('<x-button step="0.5">Go</x-button>'), [])
  // Enum values with numbers in them compare as strings.
  assert.deepEqual(rules(TABS.replace('label="Details"', 'label="Details" heading-level="3"')), [])
  assert.ok(rules(TABS.replace('label="Details"', 'label="Details" heading-level="7"')).includes('invalid-attribute-value'))
})

test('html validate: escape hatches, handlers and classes', () => {
  assert.ok(rules('<x-button style="color: red">Go</x-button>').includes('escape-hatch-attribute'))
  assert.ok(rules('<p style="margin: 0"><x-button>Go</x-button></p>').includes('escape-hatch-attribute'))
  assert.ok(rules('<x-button onclick="go()">Go</x-button>').includes('inline-event-handler'))
  const cls = find('<p class="x-stak"><x-button>Go</x-button></p>', 'unknown-class')
  assert.match(cls.hint, /x-stack/)
  // Responsive utilities with @ are classes too.
  assert.deepEqual(rules('<p class="x-hide@sm x-text--lg@md"><x-button>Go</x-button></p>'), [])
  // Config can allow extra classes.
  const lenient = createHtmlValidator({ catalog: cat, policy: { allowedClasses: ['app-shell'] } })
  assert.equal(lenient.validate('<p class="app-shell"><x-button>Go</x-button></p>').ok, true)
})

test('html validate: syntax a browser would rebuild differently', () => {
  const self = run('<x-button />\n<x-button>Go</x-button>').violations
  assert.deepEqual(self.map(x => x.rule), ['html-syntax'])
  assert.match(self[0].hint, /<x-button><\/x-button>/)
  assert.ok(rules('<x-button variant="primary" variant="danger">Go</x-button>').includes('html-syntax'))
  assert.ok(rules('<x-button>Go').includes('unclosed-element'))
})

test('html validate: composition and slots', () => {
  // A part outside its element: proven by every example, so an error.
  const x = find('<x-tab slot="tab">Lost</x-tab>', 'composition')
  assert.equal(x.severity, 'error')
  assert.match(x.message, /inside <x-tabs>/)
  // The examples always put <x-tab> in the "tab" slot.
  assert.match(find(TABS.replace(' slot="tab"', ''), 'missing-slot').hint, /slot="tab"/)
  // Slot names come from the parent element.
  assert.match(find('<x-button><strong slot="end">→</strong>Go</x-button>', 'unknown-slot').hint, /start/)
  assert.match(find('<p><x-button slot="start">Go</x-button></p>', 'unknown-slot').message, /parent <p>/)
})

test('html validate: content an element never shows', () => {
  // A field with named slots only: text or unslotted children in it go nowhere.
  const field = { ...cat.components['x-button'], id: 'x-field', tag: 'x-field', parentId: null, rules: null, usage: null, usuallySet: undefined,
    slots: [{ name: 'label' }, { name: 'hint' }], props: [{ name: 'value', kind: 'string' }, { name: 'label', kind: 'string' }] }
  const vf = createHtmlValidator({ catalog: { ...cat, components: { ...cat.components, 'x-field': field } } })
  const hit = code => vf.validate(code).violations.find(x => x.rule === 'ignored-content')
  const text = hit('<x-field label="Bio">Hiking and coffee.</x-field>')
  assert.equal(text.severity, 'error')
  assert.match(text.message, /<x-field> has no default slot, so the text "Hiking and coffee\." is never shown/)
  assert.match(text.hint, /Use the value attribute instead, or put content in one of its slots \("label", "hint"\)/)
  assert.match(hit('<x-field><p>Hi</p></x-field>').message, /<p> without a slot attribute/)
  assert.equal(hit('<x-field value="Hiking"><strong slot="hint">Short.</strong>\n  <!-- note --></x-field>'), undefined)
  // A default slot takes anything; an element that documents no slots is left alone.
  assert.equal(rules('<x-button>Go</x-button>').includes('ignored-content'), false)
  assert.equal(rules(TABS.replace('<p>First</p>', 'First')).includes('ignored-content'), false)

  // A partial slot list (web-component-analyzer's lists only documented slots) proves nothing
  // is missing: no ignored-content, and an unknown slot name is only a warning.
  const partial = { ...field, slotsPartial: true }
  const vp = createHtmlValidator({ catalog: { ...cat, components: { ...cat.components, 'x-field': partial } } })
  const found = code => vp.validate(code).violations.filter(x => /ignored-content|unknown-slot/.test(x.rule)).map(x => [x.rule, x.severity])
  assert.deepEqual(found('<x-field label="Bio">Hiking and coffee.</x-field>'), [])
  assert.deepEqual(found('<x-field><strong slot="icon">!</strong></x-field>'), [['unknown-slot', 'warning']])
})

test('html validate: span and form are allowed by default, div is not', () => {
  assert.deepEqual(rules('<form><span class="x-stack"><x-button>Go</x-button></span></form>'), [])
  assert.ok(rules('<div><x-button>Go</x-button></div>').includes('raw-html'))
})

test('html validate: inline SVG icons', () => {
  const icon = '<svg slot="start" viewBox="0 0 16 16" aria-hidden="true"><path d="M0 0h16"/></svg>'
  assert.deepEqual(rules(`<x-button>${icon}Save</x-button>`), [])
  assert.ok(rules(`<p>${icon}</p><x-button>Go</x-button>`).includes('inline-svg'))
  assert.ok(rules('<x-button><svg slot="start"><foreignObject><p>x</p></foreignObject></svg>Go</x-button>').includes('inline-svg'))
  assert.ok(rules('<x-button><svg slot="start"><path onclick="x()" d="M0 0"/></svg>Go</x-button>').includes('inline-event-handler'))
  const strict = createHtmlValidator({ catalog: cat, policy: { inlineSvgIcons: false } })
  assert.ok(strict.validate(`<x-button>${icon}Go</x-button>`).violations.some(x => x.rule === 'raw-html'))
})

test('html validate: ids and references', () => {
  assert.ok(rules('<p id="a"><x-button id="a">Go</x-button></p>').includes('duplicate-id'))
  assert.equal(find('<x-button aria-describedby="hint">Go</x-button>', 'missing-id-reference').severity, 'warning')
  assert.deepEqual(rules('<x-button aria-describedby="hint">Go</x-button><p id="hint">Saves now.</p>'), [])
})

test('html validate: config overrides the catalog policy', () => {
  const p = resolveHtmlPolicy(cat, { allowedHtmlElements: ['p', 'div'], model: 'ignored' })
  assert.deepEqual(p.allowedHtmlElements, ['p', 'div'])
  assert.equal(p.model, undefined)
  const v2 = createHtmlValidator({ catalog: cat, policy: { allowedHtmlElements: ['div'] } })
  assert.equal(v2.validate('<div><x-button>Go</x-button></div>').ok, true)
})
