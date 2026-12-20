// What large catalogs repeat is said once: long or repeated value lists as named sets, and
// attributes (or React props) several components take identically in a shared section.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildSystemPrompt as htmlPrompt, planRepeats, valueSetLines } from '../src/adapters/html/prompt.js'
import { buildSystemPrompt as reactPrompt, planSharedProps } from '../src/adapters/react/prompt.js'
import { resolvePolicy } from '../src/adapters/react/validate/rules.js'

const SPACE = ['none', 'small-300', 'small-200', 'small-100', 'small', 'base', 'large', 'large-100', 'large-200']
const ICONS = Array.from({ length: 40 }, (_, i) => `icon-${i}`)
const text = (name, description) => ({ name, kind: 'string', description })
const el = (tag, props, extra = {}) => ({ id: tag, tag, name: tag, allowed: true, status: 'stable', description: `${tag}.`, props, slots: [], ...extra })

const htmlCatalog = () => ({
  designSystem: { name: 'acme', version: '1.0.0' },
  utilities: {},
  examples: {},
  components: Object.fromEntries([
    el('x-field', [text('invalid-text', 'Shown when the value is invalid.'), text('label', 'The field label.'), { name: 'icon', kind: 'enum', values: ICONS }]),
    el('x-select', [text('invalid-text', 'Shown when the value is invalid.'), text('label', 'The select label.'), { name: 'icon', kind: 'enum', values: [...ICONS, 'extra'] }]),
    el('x-area', [text('invalid-text', 'Shown when the value is invalid.'), text('label', 'The area label.'), { name: 'padding', kind: 'enum', values: SPACE }]),
    el('x-box', [{ name: 'padding', kind: 'enum', values: SPACE }, { name: 'gap', kind: 'enum', values: SPACE }]),
    el('x-card', [text('children', 'Interactive control for the top-right corner of the card.')]),
  ].map(c => [c.id, c])),
})

test('html prompt: a value list used twice, or too long to print inline, is a named set', () => {
  const cat = htmlCatalog()
  const { sets } = planRepeats(Object.values(cat.components), { escapeHatchAttributes: ['style'] })
  const names = [...sets.values()]
  assert.ok(names.includes('padding'), 'the spacing scale, used three times, is named after its most common attribute')
  assert.ok(names.includes('icon'))
  const prompt = htmlPrompt(cat)
  assert.match(prompt, /^- \$padding: "none" \| "small-300" \|.*"large-200"$/m)
  assert.match(prompt, /^- gap: \$padding$/m)
  // Nothing is cut off: the model sees every value.
  assert.deepEqual(prompt.split('\n').filter(l => /^- [$\w-]+: /.test(l) && l.includes('…')), [])
  assert.match(prompt, /"icon-39"/)
})

test('html prompt: a set that is mostly another is written as the difference', () => {
  const sets = new Map([[ICONS.map(v => JSON.stringify(v)).join(' | '), 'icon'], [[...ICONS.slice(1), 'extra'].map(v => JSON.stringify(v)).join(' | '), 'icon-2']])
  const lines = valueSetLines(sets)
  assert.match(lines[0], /^- \$icon: "icon-0" \|/)
  assert.equal(lines[1], '- $icon-2: values of $icon, plus "extra", without "icon-0"')
})

test('html prompt: attributes three elements share are described once', () => {
  const prompt = htmlPrompt(htmlCatalog())
  const shared = prompt.slice(prompt.indexOf('## Shared attributes'), prompt.indexOf('## Elements'))
  assert.match(shared, /^- invalid-text: text — Shown when the value is invalid\.$/m)
  // Three labels, three descriptions: shared by type, with none of them speaking for all.
  assert.match(shared, /^- label: text$/m)
  const field = prompt.slice(prompt.indexOf('### <x-field>'), prompt.indexOf('### <x-select>'))
  assert.match(field, /^shared: invalid-text, label$/m)
  assert.doesNotMatch(field, /^- invalid-text/m)
  // An attribute only one element has stays with it, description and all.
  assert.match(prompt, /### <x-card>[\s\S]*- children: text — Interactive control for the top-right corner of the card\./)
})

test('react prompt: props several components share are described once; HTML attributes are a tag', () => {
  const comp = (name, props) => ({ id: name, name, exportName: name, importPath: '@acme/ds', allowed: true, status: 'stable', inheritedPropsSet: 'button', props })
  const loading = { name: 'loading', kind: 'boolean', description: 'Shows a spinner.' }
  const size = d => ({ name: 'size', kind: 'enum', values: ['small', 'medium'], description: d })
  const cat = {
    designSystem: { name: '@acme/ds', version: '1.0.0' },
    examples: {},
    components: Object.fromEntries([
      comp('Button', [loading, size('Size of the button.')]),
      comp('IconButton', [loading, size('Size of the icon button.')]),
      comp('LinkButton', [loading, size('Size of the link.'), { name: 'href', kind: 'string', description: 'Where it goes.' }]),
    ].map(c => [c.id, c])),
  }
  const shared = planSharedProps(Object.values(cat.components), resolvePolicy(cat))
  assert.deepEqual([...shared.keys()].sort(), ['loading', 'size'])
  const prompt = reactPrompt(cat)
  assert.match(prompt, /^- loading\?: boolean — Shows a spinner\.$/m)
  assert.match(prompt, /^- size\?: "small" \| "medium"$/m)
  assert.match(prompt, /### <LinkButton> — import \{ LinkButton \} from "@acme\/ds" \[\+HTML attributes\]\nprops: href\?: string — Where it goes\.\nshared: loading, size/)
  assert.doesNotMatch(prompt, /also: its HTML element/)
})
