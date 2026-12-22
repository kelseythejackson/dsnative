import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import fs from 'node:fs'
import os from 'node:os'
import { fileURLToPath } from 'node:url'
import { detectConfig } from '../src/config.js'
import { buildCatalog } from '../src/ingest/index.js'
import { closeBrowser } from '../src/render/browser.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
let acme, legacy

before(async () => {
  acme = await buildCatalog(detectConfig('test/fixtures/acme-ds', root).config, { projectRoot: root })
  legacy = await buildCatalog(detectConfig('test/fixtures/legacy-ds', root).config, { projectRoot: root })
})
after(() => closeBrowser())

const prop = (cat, id, name) => cat.components[id].props.find(p => p.name === name)

test('acme: finds components, subcomponents and entry points', () => {
  assert.deepEqual(Object.keys(acme.components).sort(), ['Action', 'Box', 'Columns', 'Field', 'Panel', 'Panel.Body', 'Panel.Header', 'ThemeProvider', 'labs/Meter'])
  assert.equal(acme.components['labs/Meter'].status, 'experimental')
  assert.equal(acme.components['labs/Meter'].importPath, '@acme/ds/labs')
  assert.equal(acme.components['Panel.Header'].parentId, 'Panel')
})

test('acme: deprecated components and props, providers excluded from generation', () => {
  assert.equal(acme.components.Box.status, 'deprecated')
  assert.equal(acme.components.Box.allowed, false)
  assert.equal(acme.components.ThemeProvider.role, 'provider')
  assert.equal(acme.components.ThemeProvider.allowed, false)
  assert.equal(prop(acme, 'Field', 'invalid').deprecated, 'use `error`')
})

test('acme: prop kinds, variants, required and defaults', () => {
  assert.deepEqual(prop(acme, 'Action', 'emphasis').values, ['high', 'medium', 'low'])
  assert.equal(prop(acme, 'Action', 'emphasis').kind, 'enum')
  assert.equal(prop(acme, 'Action', 'children').required, true)
  assert.equal(prop(acme, 'Action', 'busy').default, 'false')
  assert.deepEqual(prop(acme, 'Columns', 'count').values, [1, 2, 3, 4])
  assert.equal(prop(acme, 'Columns', 'gap').scale, 'spacing')
  assert.equal(prop(acme, 'Field', 'onValueChange').kind, 'function')
  assert.equal(prop(acme, 'Panel.Header', 'actions').kind, 'node')
  assert.equal(prop(acme, 'labs/Meter', 'value').kind, 'number')
})

test('acme: inherited HTML props stored as shared sets', () => {
  const set = acme.attributeSets[acme.components.Action.inheritedPropsSet]
  assert.ok(set.includes('onClick') && set.includes('type') && set.includes('aria-label'))
  assert.equal(acme.components.Columns.inheritedPropsSet, null)
})

test('acme: hooks', () => {
  assert.deepEqual(acme.hooks.map(h => h.name), ['useToast'])
})

test('acme: stories (CSF2 template + args, CSF3 args-only, render) and MDX docs', () => {
  const ex = acme.examples
  assert.equal(ex['src/Action.stories.jsx#Primary'].code, 'args => <Action emphasis="high" tone="brand">Save</Action>')
  assert.equal(ex['src/Action.stories.jsx#Busy'].code, '<Action busy>Saving</Action>')
  assert.ok(ex['docs/columns.mdx#block0'])
  assert.ok(ex['src/Panel.stories.tsx#WithHeader'].clean)
  const off = ex['src/Action.stories.jsx#OffSystem']
  assert.equal(off.clean, false)
  assert.ok(off.issues.includes('raw element <div>'))
  assert.ok(off.issues.includes('escape-hatch prop className on <Action>'))
})

test('acme: usage stats and composition rules', () => {
  assert.equal(acme.components['Panel.Body'].rules.requiresAncestor, 'Panel')
  assert.equal(acme.components['Panel.Body'].rules.evidence, 'stories')
  assert.ok(acme.components.Action.usage.propValues.emphasis.high >= 2)
  // Off-system story is not the first example picked.
  assert.notEqual(acme.components.Action.examples[0], 'src/Action.stories.jsx#OffSystem')
})

test('acme: DTCG tokens with references and themes', () => {
  const t = Object.fromEntries(acme.tokens.map(x => [x.name, x]))
  assert.equal(t['color-text-default'].value, '#1f6feb')
  assert.equal(t['color-text-default'].themes.dark, '#e6edf3')
  assert.equal(t['space-m'].category, 'spacing')
  assert.equal(t['radius-panel'].category, 'radius')
  assert.equal(t['font-size-body'].category, 'typography')
})

test('legacy: react-docgen fallback reads PropTypes and compound components', () => {
  assert.equal(legacy.designSystem.propSource, 'react-docgen')
  assert.deepEqual(prop(legacy, 'Button', 'kind').values, ['primary', 'secondary', 'ghost'])
  assert.equal(prop(legacy, 'Button', 'kind').default, 'secondary')
  assert.equal(prop(legacy, 'Button', 'children').required, true)
  assert.equal(prop(legacy, 'Button', 'round').deprecated, true)
  assert.ok(legacy.components['Card.Header'])
  assert.equal(legacy.components['Card.Header'].rules.requiresAncestor, 'Card')
  assert.ok(legacy.components.Button.openProps)
})

test('legacy: CSS tokens with theme selector', () => {
  const t = Object.fromEntries(legacy.tokens.map(x => [x.name, x]))
  assert.equal(t['ld-color-text'].themes.dark, '#f0f0f0')
  assert.equal(t['ld-shadow-card'].category, 'shadow')
  assert.equal(t['ld-space-2'].category, 'spacing')
})

test('a design system installed under node_modules keeps its stories, docs and tokens', async () => {
  // The usual case for an npm user, and the one that broke: ignoring '**/node_modules/**' on
  // whole paths skipped every file of a package that is itself installed there.
  const project = fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-installed-'))
  try {
    fs.cpSync(path.join(root, 'test/fixtures/acme-ds'), path.join(project, 'node_modules/@acme/ds'), { recursive: true })
    fs.writeFileSync(path.join(project, 'package.json'), '{"name":"app","private":true}')
    // A React project has React and its types installed; link this repo's.
    fs.mkdirSync(path.join(project, 'node_modules/@types'), { recursive: true })
    for (const pkg of ['react', '@types/react']) fs.symlinkSync(path.join(root, 'node_modules', pkg), path.join(project, 'node_modules', pkg), 'dir')
    const installed = await buildCatalog(detectConfig('@acme/ds', project).config, { projectRoot: project })
    const counts = c => [c.quality.stories, c.quality.docSnippets, c.tokens.length, Object.keys(c.examples).length, c.quality.propsTotal]
    assert.deepEqual(counts(installed), counts(acme))
    assert.ok(installed.tokens.length > 0 && installed.quality.stories > 0)
  } finally { fs.rmSync(project, { recursive: true, force: true }) }
})
