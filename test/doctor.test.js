// `dsnative doctor`: every component rendered on its own, failures told apart from things that
// could not be tested fairly, and nothing written to the project.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { detectConfig } from '../src/config.js'
import { buildCatalog } from '../src/ingest/index.js'
import { diagnose, formatDoctor, runDoctor } from '../src/doctor.js'
import { runProbes } from '../src/render/probe.js'
import { placeholder, probeSource } from '../src/adapters/react/probes.js'
import { probeMarkup } from '../src/adapters/html/probes.js'
import { closeBrowser } from '../src/render/browser.js'
import { adapterForCatalog } from '../src/adapters/index.js'
import { linkPackages } from './helpers/link-packages.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const fixture = name => path.join(root, 'test/fixtures', name)
let tmp
const project = (name, ds) => { const dir = path.join(tmp, name); fs.mkdirSync(dir, { recursive: true }); if (ds) linkPackages(dir, fixture(ds)); return dir }
const doctor = (dir, target) => runDoctor({ target, cwd: dir, configPath: path.join(dir, 'dsnative.config.json') })
const check = (report, id) => report.checks.find(c => c.id === id)
const byId = report => Object.fromEntries(report.components.map(c => [c.id, c]))

before(() => { tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-doctor-'))) })
after(async () => { await closeBrowser(); fs.rmSync(tmp, { recursive: true, force: true }) })

test('a component missing its provider is a problem, and a setup module fixes it', async () => {
  const dir = project('themed', 'themed-ds')
  const bad = await doctor(dir, '@themed/ds')
  assert.equal(bad.ok, false)
  assert.deepEqual(bad.components, [{ id: 'Button', status: 'failed', message: 'Button must be used within a ThemeProvider' }])
  assert.match(check(bad, 'rendering').fix, /need a provider.*"setup"/)
  assert.deepEqual(fs.readdirSync(dir), ['node_modules'], 'nothing is written')

  fs.writeFileSync(path.join(dir, 'app.setup.jsx'), `import { ThemeProvider } from '@themed/ds'\nexport const Wrapper = ({ children }) => <ThemeProvider theme={{ brand: 'teal' }}><main>{children}</main></ThemeProvider>`)
  fs.writeFileSync(path.join(dir, 'dsnative.config.json'), JSON.stringify({ target: '@themed/ds', setup: 'app.setup.jsx' }))
  const good = await doctor(dir)
  assert.equal(good.ok, true)
  assert.equal(good.components[0].status, 'rendered')
  assert.match(check(good, 'setup').summary, /Wrapper from app\.setup\.jsx/)
})

test('each kind of outcome is told apart, whatever the component before it did', async () => {
  const report = await doctor(project('odd', 'odd-ds'), '@odd/ds')
  const r = byId(report)
  const statuses = Object.fromEntries(Object.entries(r).map(([k, v]) => [k, v.status]))
  assert.deepEqual(statuses, {
    Fine: 'rendered', Portal: 'rendered', Closed: 'empty', Picky: 'untested', NeedsData: 'untested', Ghost: 'failed', LateError: 'failed',
    Messy: 'rendered', Neighbour: 'rendered', Group: 'rendered', 'Group.Item': 'rendered', 'extra/Extra': 'failed',
  })
  assert.match(r.Picky.message, /placeholder data for rows: rows is empty/)
  assert.match(r.NeedsData.message, /needs a real value for user/)
  assert.match(r.Ghost.message, /does not export it/)
  assert.match(r.LateError.message, /effect broke/)
  assert.match(r['extra/Extra'].message, /@odd\/ds\/extra does not bundle/)
  assert.equal(check(report, 'rendering').status, 'warn')
  assert.deepEqual(check(report, 'validator').details, ['accepts any value: variant on <LateError>'])
  const text = formatDoctor(report)
  assert.match(text, /! Rendering .*3 threw, 1 showed nothing, 2 not tested/)
  assert.doesNotMatch(text, /--json/)
  const long = { ...report, checks: [{ id: 'x', title: 'X', status: 'warn', summary: '', details: Array(10).fill('d') }] }
  assert.match(formatDoctor(long), /… and 2 more[^]*Run with --json for the full lists\./)
})

test('a setup problem is reported once, and rendering is skipped', async () => {
  const dir = project('unlinked')
  const report = await doctor(dir, fixture('acme-ds'))
  assert.equal(report.ok, false)
  assert.equal(check(report, 'setup').status, 'fail')
  assert.match(check(report, 'setup').details[0], /Could not find/)
  assert.equal(check(report, 'rendering').status, 'skipped')
  assert.match(formatDoctor(report), /Not ready: 1 problem/)
})

test('web components: elements render, and one the script never defines fails', async () => {
  const catalog = await buildCatalog(detectConfig('test/fixtures/wc-ds', root).config, { projectRoot: root })
  const report = await diagnose(catalog, { projectRoot: root, policy: {} })
  const r = byId(report)
  assert.equal(Object.keys(r).length, Object.values(catalog.components).filter(c => c.allowed).length)
  assert.equal(r['x-button'].status, 'rendered')
  for (const c of report.components) assert.equal(c.status === 'failed', !!catalog.components[c.id].undefinedAtRuntime, `${c.id}: ${c.message}`)
  const ghost = { ...catalog, components: { ...catalog.components, 'x-ghost': { ...catalog.components['x-button'], id: 'x-ghost', tag: 'x-ghost' } } }
  assert.match(byId(await diagnose(ghost, { projectRoot: root, policy: {} }))['x-ghost'].message, /never defines <x-ghost>/)
})

test('another target leaves the project\'s own config alone; no target and no config is an error', async () => {
  const dir = project('other', 'themed-ds')
  const config = JSON.stringify({ target: '@acme/elsewhere', setup: 'mine.jsx' })
  fs.writeFileSync(path.join(dir, 'dsnative.config.json'), config)
  const report = await doctor(dir, '@themed/ds')
  assert.equal(report.designSystem.name, '@themed/ds')
  assert.equal(check(report, 'setup').status, 'ok')
  assert.equal(fs.readFileSync(path.join(dir, 'dsnative.config.json'), 'utf8'), config)
  assert.deepEqual(fs.readdirSync(dir).sort(), ['dsnative.config.json', 'node_modules'])
  await assert.rejects(doctor(project('empty')), /Pass the design system to check/)
})

test('the validator is tried on code whose answer the library\'s types know', async () => {
  const catalog = await buildCatalog(detectConfig('test/fixtures/grouped-ds', root).config, { projectRoot: root })
  const tryOn = c => adapterForCatalog(c).checkValidator(c, { projectRoot: root, policy: {} })
  assert.deepEqual(tryOn(catalog), { tested: 6, rejected: [], accepted: [{ prop: 'color', usedBy: ['Text'] }] })

  // What a misread library looks like: a prop wrongly required, and a group that isn't known.
  const misread = structuredClone(catalog)
  misread.components.Button.props.find(p => p.name === 'href').required = true
  for (const c of Object.values(misread.components)) if (c.group === 'Type') { delete c.group; c.parent = c.parentId = 'Type' }
  assert.deepEqual(tryOn(misread).rejected.map(r => [r.id, r.message]), [
    ['Type.Heading', "'Type' is not in the @grouped/ds catalog."], ['Type.Body', "'Type' is not in the @grouped/ds catalog."],
    ['Button', "<Button> requires 'href'."],
  ])
  assert.match(tryOn({ ...catalog, designSystem: { ...catalog.designSystem, propSource: 'react-docgen' } }).skipped, /no type declarations/)
})

test('a prompt too big for the model is a problem; a merely large one is a warning', async () => {
  const catalog = await buildCatalog(detectConfig('test/fixtures/wc-ds', root).config, { projectRoot: root })
  const sized = chars => {
    const c = structuredClone(catalog)
    c.components['x-button'].props.push(...Array.from({ length: chars / 100 }, (_, i) => ({ name: `p${i}`, kind: 'string', type: 'string', description: 'd'.repeat(90), attribute: true })))
    return diagnose(c, { projectRoot: root, policy: {} }).then(r => check(r, 'prompt'))
  }
  const [small, large, huge] = [check(await diagnose(catalog, { projectRoot: root, policy: {} }), 'prompt'), await sized(600_000), await sized(3_000_000)]
  assert.deepEqual([small.status, large.status, huge.status], ['ok', 'warn', 'fail'])
  assert.match(huge.summary, /more than a model can take/)
})

test('placeholders: story values first, and nothing made up for real data', () => {
  const c = { usage: { propValues: { tone: { b: 5, a: 1 }, src: { '/cat.png': 2 } } } }
  const source = p => placeholder(c, p)?.source
  assert.equal(source({ name: 'tone', kind: 'enum', values: ['a', 'b'] }), '"b"')
  assert.equal(source({ name: 'level', kind: 'enum', values: [2, 3] }), '2')
  assert.equal(source({ name: 'src', kind: 'string' }), '"/cat.png"')
  assert.equal(source({ name: 'open', kind: 'boolean' }), 'true')
  assert.equal(source({ name: 'loading', kind: 'boolean' }), 'false')
  assert.equal(source({ name: 'anchor', kind: 'object', type: 'React.RefObject<HTMLElement | null>' }), '{ current: null }')
  assert.equal(placeholder(c, { name: 'onClose', kind: 'function' }).guess, false)
  assert.equal(placeholder(c, { name: 'renderRow', kind: 'function' }).guess, true)
  assert.equal(placeholder(c, { name: 'user', kind: 'object', type: 'User' }), null)
})

test('a part is placed in its parent, and says when the parent is what needs data', () => {
  const parent = { id: 'List', name: 'List', importPath: 'x', props: [{ name: 'data', required: true, kind: 'object', type: 'Data' }] }
  const part = { id: 'List.Item', name: 'List.Item', importPath: 'x', props: [], rules: { requiresAncestor: 'List' } }
  assert.match(probeSource(part, { components: { List: parent } }, () => 'M0').skipped, /its parent <List>'s data \(Data\)/)
  const tabs = { tag: 'x-tabs' }
  const tab = { tag: 'x-tab', slots: [{ name: '' }], rules: { requiresAncestor: 'x-tabs' }, usage: { propValues: { slot: { tab: 3 } } } }
  assert.equal(probeMarkup(tab, { components: { 'x-tabs': tabs } }), '<x-tabs><x-tab slot="tab">Example</x-tab></x-tabs>')
})

test('a batch cut short by one component still answers for the rest', async () => {
  const script = `window.__dsnativeProbe = { mount(id, host) { if (id === 'loop') for (;;); host.innerHTML = id === null ? '' : 'x' } }`
  const r = await runProbes({ ids: ['a', 'loop', 'b'], scripts: [script], singleTimeoutMs: 1500, batchTimeoutMs: 1500 })
  assert.deepEqual([...r].map(([id, v]) => [id, v.status]).sort(), [['a', 'rendered'], ['b', 'rendered'], ['loop', 'failed']])
  assert.match(r.get('loop').message, /Did not finish rendering within 1\.5s/)
})

test('CLI: exit 2 when not ready, and --json is the report alone', async () => {
  const dir = project('cli', 'themed-ds')
  const cli = (...args) => new Promise(resolve => execFile(process.execPath, [path.join(root, 'bin/dsnative.js'), 'doctor', ...args], { cwd: dir, timeout: 90_000 }, (e, stdout, stderr) => resolve({ code: e ? e.code : 0, stdout, stderr })))
  const [text, json, none] = await Promise.all([cli('@themed/ds'), cli('@themed/ds', '--json'), cli()])
  assert.equal(text.code, 2)
  assert.match(text.stdout, /✗ Rendering .*0 of 1 render/)
  assert.equal(json.code, 2)
  assert.equal(JSON.parse(json.stdout).components[0].status, 'failed')
  assert.equal(none.code, 1)
  assert.match(none.stderr, /^dsnative: No dsnative\.config\.json here/)
})
