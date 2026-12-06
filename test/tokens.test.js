import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseCssTokens, parseJsonTokens, categorize, isColorValue } from '../src/ingest/tokens.js'

test('parses CSS custom properties with theme from selector', () => {
  const css = `:root { --a-color: #fff; --space-2: 8px } /* c */ [data-theme="dark"] { --a-color: #000; }`
  const toks = parseCssTokens(css, '/x/theme.css')
  assert.deepEqual(toks.map(t => [t.name, t.value, t.theme]), [['a-color', '#fff', null], ['space-2', '8px', null], ['a-color', '#000', 'dark']])
})

test('theme from file name', () => {
  const toks = parseCssTokens(':root{--fg:#111}', '/t/themes/dark-dimmed.css')
  assert.equal(toks[0].theme, 'dark-dimmed')
})

test('parses DTCG and Style Dictionary JSON', () => {
  const dtcg = parseJsonTokens({ color: { $type: 'color', brand: { $value: '#123456', $description: 'Brand' } } }, '/x/tokens.json')
  assert.deepEqual(dtcg[0], { name: 'color-brand', value: '#123456', type: 'color', description: 'Brand', theme: null, path: ['color', 'brand'] })
  const sd = parseJsonTokens({ size: { padding: { small: { value: '4px' } } } }, '/x/tokens.json')
  assert.equal(sd[0].name, 'size-padding-small')
  assert.equal(sd[0].value, '4px')
})

test('categorizes by type, name and value', () => {
  assert.equal(categorize('fgColor-default', '#000'), 'color')
  assert.equal(categorize('anything', 'rgb(0,0,0)'), 'color')
  assert.equal(categorize('stack-gap-normal', '1rem'), 'spacing')
  assert.equal(categorize('borderRadius-medium', '6px'), 'radius')
  assert.equal(categorize('text-body-size-medium', '14px'), 'typography')
  assert.equal(categorize('shadow-floating-small', '0 0 0 1px #000'), 'shadow')
  assert.equal(categorize('x', '4px', 'dimension'), 'size')
  assert.ok(isColorValue('oklch(0.5 0.1 200)'))
  assert.ok(!isColorValue('16px'))
})
