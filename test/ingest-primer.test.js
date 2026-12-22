// Integration test against GitHub Primer (vendor/primer-react + installed @primer/react).
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { detectConfig } from '../src/config.js'
import { buildCatalog } from '../src/ingest/index.js'
import { closeBrowser } from '../src/render/browser.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const target = 'vendor/primer-react/packages/react'
const available = fs.existsSync(path.join(root, target, 'package.json'))
let cat

before(async () => {
  if (!available) return
  cat = await buildCatalog(detectConfig(target, root).config, { projectRoot: root })
})
after(() => closeBrowser())
const prop = (id, name) => cat.components[id].props.find(p => p.name === name)

test('primer: core components and variants', { skip: !available }, () => {
  assert.deepEqual([...prop('Button', 'variant').values].sort(), ['danger', 'default', 'invisible', 'link', 'primary'])
  assert.deepEqual([...prop('Button', 'size').values].sort(), ['large', 'medium', 'small'])
  assert.equal(prop('Stack', 'gap').responsive, true)
  assert.equal(prop('Stack', 'gap').scale, 'spacing')
  assert.deepEqual(prop('Heading', 'as').values, ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])
  assert.equal(prop('Button', 'as').kind, 'component') // open polymorphism
  assert.deepEqual(prop('ConfirmationDialog', 'width').values, ['small', 'medium', 'large', 'xlarge'])
})

test('primer: statuses', { skip: !available }, () => {
  assert.equal(cat.components.Flash.status, 'deprecated')
  assert.equal(cat.components.Flash.allowed, false)
  assert.equal(cat.components['experimental/DataTable'].status, 'experimental')
  assert.equal(cat.components.BaseStyles.role, 'provider')
  assert.ok(!Object.keys(cat.components).some(id => /Context$/.test(id)))
})

test('primer: composition, examples, companions, tokens', { skip: !available }, () => {
  assert.equal(cat.components['FormControl.Label'].rules.requiresAncestor, 'FormControl')
  assert.ok(cat.components.Button.examples.length >= 3)
  assert.ok(cat.quality.allowedWithExamples / cat.quality.allowedComponents > 0.9)
  assert.deepEqual(Object.keys(cat.companions), ['@primer/octicons-react'])
  assert.ok(cat.companions['@primer/octicons-react'].exports.includes('HeartIcon'))
  assert.equal(cat.tokenThemes.default, 'light')
  assert.ok(cat.quality.tokensByCategory.color > 500 && cat.quality.tokensByCategory.spacing > 20)
  assert.equal(cat.quality.storyValueMismatchCount, 0)
})

test('primer: agrees with Primer\'s own docs metadata', { skip: !available }, () => {
  const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-primer-')), 'catalog.json')
  fs.writeFileSync(tmp, JSON.stringify(cat))
  const out = execFileSync('node', ['scripts/compare-primer-oracle.js', tmp], { cwd: root, encoding: 'utf8' })
  fs.unlinkSync(tmp)
  const pct = label => Number(out.match(new RegExp(`${label}[^(]*\\(([\\d.]+)%`))[1])
  assert.ok(pct('Components & subcomponents found') >= 97, out)
  assert.ok(pct('Documented props found') >= 98, out)
  assert.ok(pct('Literal-union values identical') >= 94, out)
})
