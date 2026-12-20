// Hand-edited configs and generated catalogs: every mistake is named with its file, nothing is
// half-written, and a damaged catalog is rebuilt where dsnative can do that itself.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { checkConfig } from '../src/config-schema.js'
import { detectConfig, loadConfig } from '../src/config.js'
import { readCatalog } from '../src/catalog.js'
import { ensureWorkspace, writeDetectedConfig } from '../src/workspace.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const acme = path.join(root, 'test/fixtures/acme-ds')
const wc = path.join(root, 'test/fixtures/wc-ds')
let dir, opts
const write = (name, value) => { const f = path.join(dir, name); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, typeof value === 'string' ? value : JSON.stringify(value)); return f }

before(() => {
  dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-files-')))
  opts = { cwd: dir, outDir: path.join(dir, '.dsnative'), configPath: path.join(dir, 'dsnative.config.json') }
})
after(() => fs.rmSync(dir, { recursive: true, force: true }))

test('configs dsnative writes, and the one in this repo, pass their own check', () => {
  for (const target of [acme, wc, path.join(root, 'test/fixtures/legacy-ds')]) assert.deepEqual(checkConfig(detectConfig(target, root).raw), [])
  assert.deepEqual(checkConfig(JSON.parse(fs.readFileSync(path.join(root, 'dsgen.config.json'), 'utf8'))), [])
  assert.deepEqual(checkConfig({}), []) // every policy key is optional
})

test('every problem is reported at once, with a suggestion for a typo', () => {
  const problems = checkConfig({ allowedHtmlElement: ['br'], escapeHatchProps: 'sx', includeDeprecated: 'no', maxExamplesPerComponent: 1.5, propOverrides: { Stack: 'grow' }, docs: [1], zzzzzzzzzz: 1 })
  assert.equal(problems.length, 7)
  assert.match(problems[0], /"allowedHtmlElement" is not a setting\. Did you mean "allowedHtmlElements"\?/)
  assert.match(problems[1], /"escapeHatchProps" must be a list of text values.*got "sx"/)
  assert.match(problems[2], /"includeDeprecated" must be true or false/)
  assert.match(problems[6], /"zzzzzzzzzz" is not a setting\.$/)
})

test('frameworks: unknown ones are named, and settings of the other one are refused', () => {
  assert.match(checkConfig({ framework: 'vue' })[0], /must be one of html, react \(got "vue"\)/)
  assert.match(checkConfig({ framework: 'html', polymorphicProps: ['as'] })[0], /is a setting for react design systems/)
  assert.deepEqual(checkConfig({ framework: 'html', allowedClasses: ['app'] }), [])
  assert.match(checkConfig([])[0], /JSON object/)
})

test('loadConfig names the file for broken JSON and for a missing target', () => {
  assert.throws(() => loadConfig(write('broken.json', '{ "target": "x", }')), /broken\.json is not valid JSON: .*position/)
  assert.throws(() => loadConfig(write('no-target.json', {})), /no-target\.json has no "target"/)
  assert.throws(() => loadConfig(write('no-manifest.json', { target: 'x', framework: 'html' })), /has no "manifest"/)
})

test('re-detecting writes nothing while the edits it would keep are wrong', () => {
  const before = JSON.stringify({ target: acme, framework: 'react', allowedHtmlElement: ['br'] })
  const configPath = write('keep.json', before)
  assert.throws(() => writeDetectedConfig({ configPath, detected: detectConfig(acme, dir), previous: JSON.parse(before), projectRoot: dir }), /Did you mean "allowedHtmlElements"/)
  assert.equal(fs.readFileSync(configPath, 'utf8'), before)
})

test('a target that changed framework leaves the old framework\'s settings behind', () => {
  const previous = { target: wc, framework: 'react', polymorphicProps: ['as'], includeExperimental: false }
  const configPath = write('switch.json', previous)
  const { raw } = writeDetectedConfig({ configPath, detected: detectConfig(wc, dir), previous, projectRoot: dir })
  assert.equal(raw.framework, 'html')
  assert.equal(raw.includeExperimental, false)
  assert.deepEqual(checkConfig(raw), [])
})

test('catalogs: missing, damaged, outdated and foreign files say how to rebuild', () => {
  const cases = [
    [path.join(dir, 'none.json'), /No catalog at .*none\.json\. Run: dsnative ingest/],
    [write('cut.json', '{ "schemaVersion": 2, "comp'), /cut\.json is not valid JSON[^]*dsnative ingest/],
    [write('old.json', { schemaVersion: 1 }), /has format 1, but this version of dsnative reads format 2/],
    [write('other.json', { name: 'x' }), /is not a dsnative catalog/],
    [write('partial.json', { schemaVersion: 2, designSystem: {}, components: [] }), /missing or damaged: policy, components, examples, quality, tokens/],
  ]
  for (const [file, message] of cases) assert.throws(() => readCatalog(file), message)
})

test('a workspace rebuilds a damaged catalog, and stops on a bad config', async () => {
  await ensureWorkspace({ target: acme, ...opts })
  const catalogPath = write('.dsnative/catalog.json', '{ "schemaVersion": 2, "comp')
  const later = new Date(Date.now() + 5000)
  fs.utimesSync(catalogPath, later, later)
  const logs = []
  const ws = await ensureWorkspace({ ...opts, log: m => logs.push(m) })
  assert.equal(ws.rebuilt, true)
  assert.ok(logs.some(m => /the catalog file is damaged/.test(m)))

  const config = JSON.parse(fs.readFileSync(opts.configPath, 'utf8'))
  fs.writeFileSync(opts.configPath, JSON.stringify({ ...config, allowedHtmlElements: 'br' }))
  await assert.rejects(ensureWorkspace(opts), /"allowedHtmlElements" must be a list/)

  // The CLI: the message, no stack trace, and exit code 1.
  fs.writeFileSync(path.join(dir, 'a.jsx'), 'export default () => null')
  const cli = (...argv) => spawnSync(process.execPath, [path.join(root, 'bin/dsnative.js'), ...argv], { cwd: dir, encoding: 'utf8' })
  const bad = cli('validate', 'a.jsx')
  assert.equal(bad.status, 1)
  assert.match(bad.stderr, /^dsnative: dsnative\.config\.json needs fixing:\n {2}- "allowedHtmlElements" must be a list/)
  assert.doesNotMatch(bad.stderr, /at .*\.js:/)
  const absent = cli('validate', 'a.jsx', '--config=nope.json')
  assert.equal(absent.status, 1)
  assert.match(absent.stderr, /No config at nope\.json/)
})
