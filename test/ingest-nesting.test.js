// Placement rules guessed from names (Menu.Item goes in Menu) are kept only as far as rendering
// the part with and without that parent bears them out.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { detectConfig } from '../src/config.js'
import { buildCatalog } from '../src/ingest/index.js'
import { createValidator } from '../src/validate/index.js'
import { buildSystemPrompt } from '../src/adapters/react/prompt.js'
import { closeBrowser } from '../src/render/browser.js'
import { linkPackages } from './helpers/link-packages.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
let tmp, catalog, validator
const logs = []
before(async () => {
  tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-nesting-')))
  linkPackages(tmp, path.join(root, 'test/fixtures/nested-ds'))
  catalog = await buildCatalog(detectConfig('@nested/ds', tmp).config, { projectRoot: tmp, log: m => logs.push(m) })
  validator = createValidator({ catalog, projectRoot: tmp, typecheck: false })
})
after(async () => { validator?.dispose(); await closeBrowser(); fs.rmSync(tmp, { recursive: true, force: true }) })
const violations = jsx => validator.validate(`import { ${jsx.match(/<(\w+)/)[1]} } from '@nested/ds'\nexport default function S() { return ${jsx} }`).violations

test('a part that renders alone needs no parent', () => {
  assert.deepEqual(catalog.components['Input.Area'].rules, { requiresAncestor: null, evidence: 'render', note: 'Its name suggests <Input>, but it renders without it' })
  assert.deepEqual(violations('<Input.Area />'), [])
})

test('a part that throws alone and works in its parent must be inside it', () => {
  assert.deepEqual(catalog.components['Menu.Item'].rules, { requiresAncestor: 'Menu', evidence: 'render', message: 'Menu.Item needs a Menu' })
  assert.deepEqual(violations('<Menu><Menu.Item>A</Menu.Item></Menu>'), [])
  const [v] = violations('<Menu.Item>A</Menu.Item>')
  assert.equal(`${v.severity}: ${v.message} ${v.hint}`, 'warning: <Menu.Item> must be placed inside <Menu>. It fails to render without it: Menu.Item needs a Menu')
})

test('anything less clear stays a guess: shows nothing alone, throws in both, or needs real data', () => {
  for (const id of ['Menu.Divider', 'Menu.Broken', 'Menu.Needy']) assert.deepEqual(catalog.components[id].rules, { requiresAncestor: 'Menu', evidence: 'naming' }, id)
  assert.match(violations('<Menu.Divider />')[0].message, /usually goes inside <Menu>/)
})

test('a part another one broke is not taken to need its parent', () => {
  assert.notEqual(catalog.components['Shell.Victim'].rules.evidence === 'render' && catalog.components['Shell.Victim'].rules.requiresAncestor, 'Shell')
})

test('the prompt states what is known and hedges what is guessed', () => {
  const prompt = buildSystemPrompt(catalog)
  assert.match(prompt, /<Menu\.Item> \[must be inside <Menu>\]/)
  assert.match(prompt, /<Menu\.Divider> \[usually inside <Menu>\]/)
  assert.doesNotMatch(prompt, /<Input\.Area> \[/)
  assert.match(logs.join('\n'), /Nesting check: of 7 parents guessed from names, 1 needed, 2 not needed, 4 unclear/)
})

test('when nothing can be rendered, guesses stay guesses and the notes say so', async () => {
  const unlinked = await buildCatalog(detectConfig('test/fixtures/nested-ds', root).config, { projectRoot: root })
  assert.deepEqual(unlinked.components['Input.Area'].rules, { requiresAncestor: 'Input', evidence: 'naming' })
  assert.match(unlinked.quality.diagnostics.join('\n'), /7 placement rules are guessed from component names and could not be checked: .*@nested\/ds/)
})
