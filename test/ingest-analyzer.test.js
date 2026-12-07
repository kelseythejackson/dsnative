// Web component libraries shaped like Carbon's: a manifest in web-component-analyzer's older
// format, TypeScript enums for attribute types, stories and previews in the manifest, and a main
// entry that defines only part of the library.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { readManifest, fromAnalyzerFormat, commonPrefix } from '../src/adapters/html/manifest.js'
import { readTypeAliases, attributeType } from '../src/adapters/html/types.js'
import { checkRuntime, buildRuntime, shippedModule } from '../src/adapters/html/runtime.js'
import { recoverSlots } from '../src/adapters/html/catalog.js'
import { closeBrowser } from '../src/render/browser.js'

let tmp
const write = (rel, text) => { const f = path.join(tmp, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); return f }
before(() => { tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-analyzer-'))) })
after(async () => { await closeBrowser(); fs.rmSync(tmp, { recursive: true, force: true }) })

const tag = (name, path, extra = {}) => ({ name, path, description: `${name}.`, ...extra })

test('analyzer format: tags become declarations, attributes tied to their properties', () => {
  const m = fromAnalyzerFormat({ version: 'experimental', tags: [
    tag('cds-button', './src/components/button/button.ts', {
      attributes: [{ name: 'kind', type: 'BUTTON_KIND', default: '"primary"' }, { name: 'disabled', type: 'boolean' }],
      properties: [{ name: 'kind', attribute: 'kind', type: 'BUTTON_KIND' }, { name: 'formData', type: 'FormData' }],
      events: [{ name: 'cds-button-clicked' }],
      slots: [{ name: 'icon' }],
      deprecated: false,
    }),
    tag('cds-button', './src/components/button/button-copy.ts'),
    tag('cds-old', './src/components/old/old.ts', { deprecated: true, deprecatedMessage: 'Use cds-new' }),
  ] })
  assert.equal(m.schemaVersion, 'web-component-analyzer experimental')
  assert.equal(m.modules.length, 2, 'a tag listed twice keeps its first entry')
  const [d] = m.modules[0].declarations
  assert.deepEqual([d.tagName, d.customElement, d.attributes[0].type.text, d.attributes[0].fieldName], ['cds-button', true, 'BUTTON_KIND', 'kind'])
  assert.deepEqual(d.members.map(x => x.name), ['formData'])
  assert.equal(m.modules[1].declarations[0].deprecated, 'Use cds-new')
})

test('enums: TypeScript enums name their values; deprecated members are left out', () => {
  const dts = write('types/defs.d.ts', `
export declare enum BUTTON_KIND {
  PRIMARY = "primary",
  GHOST = "ghost",
  /** @deprecated use 'danger' */
  DANGER_PRIMARY = "danger-primary",
  DANGER = "danger"
}
export declare enum LEVEL { LOW = 1, HIGH = 2 }
`)
  const aliases = readTypeAliases([dts])
  assert.deepEqual(attributeType('BUTTON_KIND', aliases), { kind: 'enum', type: 'BUTTON_KIND', values: ['primary', 'ghost', 'danger'] })
  assert.deepEqual(attributeType('LEVEL', aliases).values, [1, 2])
})

test('types: object shapes and platform types are open, not unresolved', () => {
  for (const t of ['{ x: number; y: number; }', 'Date', 'HTMLElement', 'NumberFormatOptions', 'Intl.DateTimeFormatOptions', 'MouseEvent']) {
    const r = attributeType(t, new Map())
    assert.equal(r.unresolved, undefined, t)
    assert.equal(r.kind, 'string', t)
  }
  assert.deepEqual(attributeType('SomeLibraryType', new Map()).unresolved, ['SomeLibraryType'])
})

test('analyzer manifests: stories, examples, tests and placeholder tags are not the library; previews are experimental', () => {
  const file = write('wca/custom-elements.json', JSON.stringify({ version: 'experimental', tags: [
    tag('cds-slider', './src/components/slider/slider.ts'),
    tag('cds-preview-slider', './src/components/slider/next/slider.ts'),
    tag('tabs-story-wrapper', './src/components/tabs/stories/tabs-wrapper.ts'),
    tag('stacking-demo', './src/components/tearsheet/_story-assets/stacking.ts'),
    tag('empty-state', './src/examples/empty-state/components/empty-state.ts'),
    tag('test-input', './src/components/text-input/__tests__/input-test.js'),
    tag('elementName', './src/components/full-page-error/full-page-error.ts'),
    tag('feature-flags', './src/components/feature-flags/index.ts'),
  ] }))
  const { components, diagnostics } = readManifest(file, new Map())
  assert.deepEqual(components.map(c => [c.tag, c.status]), [['cds-slider', 'stable'], ['cds-preview-slider', 'experimental'], ['feature-flags', 'stable']])
  assert.ok(diagnostics.some(d => /not a valid custom element name: elementName/.test(d)))
  assert.ok(diagnostics.some(d => /Left out 4 element\(s\) defined in stories, examples or tests/.test(d)))
})

test('tag prefix: the word nine in ten tags share', () => {
  assert.equal(commonPrefix(['minnow-a', 'minnow-b']), 'minnow-')
  assert.equal(commonPrefix([...Array.from({ length: 19 }, (_, i) => `cds-x${i}`), 'feature-flags']), 'cds-')
  assert.equal(commonPrefix(['a-x', 'b-y', 'c-z']), '')
})

test('runtime: modules the main entry leaves out are added when their elements are missing', async () => {
  const pkg = 'node_modules/@lib/wc'
  write(`${pkg}/package.json`, JSON.stringify({ name: '@lib/wc', version: '1.0.0', main: 'es/index.js' }))
  write(`${pkg}/es/index.js`, "customElements.define('lib-a', class extends HTMLElement {})\n")
  write(`${pkg}/es/components/b/b.js`, "customElements.define('lib-b', class extends HTMLElement {})\n")
  assert.equal(shippedModule('./src/components/b/b.ts', path.join(tmp, pkg)), path.join(tmp, pkg, 'es/components/b/b.js'))
  assert.equal(shippedModule('./src/components/c/c.ts', path.join(tmp, pkg)), null)

  const catalog = {
    designSystem: { source: pkg, runtime: { script: `${pkg}/es/index.js`, styles: [] } },
    components: {
      'lib-a': { tag: 'lib-a', modulePath: './src/components/a/a.ts' },
      'lib-b': { tag: 'lib-b', modulePath: './src/components/b/b.ts' },
      'lib-c': { tag: 'lib-c', modulePath: './src/components/c/c.ts' },
    },
  }
  const r = await checkRuntime(catalog, tmp)
  assert.deepEqual(r.modules, [`${pkg}/es/components/b/b.js`])
  assert.deepEqual(r.undefined, ['lib-c'])
  assert.equal(r.defined, 2)

  // The catalog keeps the list, and every bundle built from it includes the module.
  catalog.designSystem.runtime.modules = r.modules
  assert.match((await buildRuntime(catalog, tmp)).js, /lib-b/)
})

test('slots: an analyzer manifest\'s list is partial; the shipped module adds what it renders', () => {
  const file = write('slots/custom-elements.json', JSON.stringify({ version: 'experimental', tags: [
    tag('cds-link', './src/components/link/link.ts', { slots: [{ name: 'icon', description: 'Icon.' }] }),
  ] }))
  const { components } = readManifest(file, new Map())
  assert.equal(components[0].slotsPartial, true)
  write('slots/es/components/link/link.js', 'render() { return html`<a><slot></slot><slot name="icon"></slot><slot name=\'after\'></slot></a>` }')
  assert.equal(recoverSlots(components, path.join(tmp, 'slots')), 2)
  assert.deepEqual(components[0].slots.map(s => s.name), ['icon', '', 'after'])
})
