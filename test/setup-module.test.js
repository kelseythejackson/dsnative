// The setup module: a project's own Wrapper, for providers that need props dsnative can't supply
// (a theme object). It wraps render checks, studio previews and galleries, and a broken one is a
// setup problem: reported before any model call, never sent to the model as feedback.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkConfig } from '../src/config-schema.js'
import { detectConfig } from '../src/config.js'
import { buildCatalog } from '../src/ingest/index.js'
import { ensureWorkspace, writeDetectedConfig } from '../src/workspace.js'
import { createPipeline } from '../src/pipeline.js'
import { runEval } from '../src/eval.js'
import { buildGallery } from '../src/gallery/index.js'
import { startStudio } from '../src/studio/server.js'
import { createValidator } from '../src/validate/index.js'
import { renderHeadless, checkRenderSetup, closeBrowser } from '../src/render/headless.js'
import { linkPackages } from './helpers/link-packages.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const themed = path.join(root, 'test/fixtures/themed-ds')
const SCREEN = `import { Button } from '@themed/ds'
export default function Screen() { return <Button tone="brand">Save</Button> }`
const WRAPPER = `import { ThemeProvider } from '@themed/ds'
import { theme } from './theme.js'
import './app.css'
export function Wrapper({ children }) { return <ThemeProvider theme={theme}>{children}</ThemeProvider> }`
let tmp, dir, catalog
const write = (name, text) => fs.writeFileSync(path.join(dir, name), text)

before(async () => {
  tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-setup-')))
  dir = path.join(tmp, 'app')
  fs.mkdirSync(dir)
  linkPackages(dir, themed)
  write('dsnative.setup.jsx', WRAPPER)
  write('theme.js', `export const theme = { brand: 'teal-from-app' }`)
  write('app.css', 'body { --from-setup: 1 }')
  catalog = await buildCatalog(detectConfig('@themed/ds', dir).config, { projectRoot: dir })
})
after(async () => { await closeBrowser(); fs.rmSync(tmp, { recursive: true, force: true }) })

const opts = setup => ({ catalog, projectRoot: dir, setup })
const counted = code => {
  const fn = async () => {
    fn.calls++
    return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ status: 'complete', gaps: [], notes: '', code }) }], usage: { input_tokens: 1, output_tokens: 1 } }
  }
  fn.calls = 0
  return fn
}

test('a screen that needs a themed provider renders with the setup module, and not without', async () => {
  const without = await renderHeadless(SCREEN, opts())
  assert.equal(without.ok, false)
  assert.match(without.errors[0].message, /within a ThemeProvider/)
  const r = await renderHeadless(SCREEN, opts('dsnative.setup.jsx'))
  assert.equal(r.ok, true, JSON.stringify(r.errors))
  assert.equal(r.textLength, 'Save'.length)
})

test('the setup module may import anything; the screen still may not', async () => {
  const r = await renderHeadless(`import { theme } from './theme.js'\n${SCREEN}`, opts('dsnative.setup.jsx'))
  assert.equal(r.ok, false)
  assert.equal(r.environment, undefined)
  assert.match(r.errors[0].message, /'\.\/theme\.js' is outside the catalog/)
  const viaSetup = await renderHeadless(`import { Wrapper } from './dsnative.setup.jsx'\n${SCREEN}`, opts('dsnative.setup.jsx'))
  assert.match(viaSetup.errors[0].message, /outside the catalog/)
  const validator = createValidator({ catalog, projectRoot: dir, policy: { setup: 'dsnative.setup.jsx' } })
  try { assert.ok(validator.validate(`import { theme } from './theme.js'\n${SCREEN}`).violations.some(v => v.rule === 'import-not-in-catalog')) } finally { validator.dispose() }
})

test('a mistake in the screen is still its own fault, not the setup module\'s', async () => {
  const r = await renderHeadless('export default function Screen() { return <Button', opts('dsnative.setup.jsx'))
  assert.equal(r.ok, false)
  assert.equal(r.environment, undefined)
})

test('a missing package is reported as that, not as a broken setup module', async () => {
  const bare = path.join(tmp, 'no-react')
  linkPackages(bare, themed, { react: false })
  fs.writeFileSync(path.join(bare, 's.js'), 'export const Wrapper = p => p.children')
  const r = await renderHeadless(SCREEN, { catalog, projectRoot: bare, setup: 's.js' })
  assert.equal(r.environment, true)
  assert.match(r.errors[0].message, /^Could not find .*react/)
})

test('every way a setup module can be broken stops before the model is called', async () => {
  const cases = [
    ['missing.jsx', null, /missing\.jsx does not exist/],
    ['no-wrapper.jsx', 'export const Shell = ({ children }) => children', /no-wrapper\.jsx must export a component named Wrapper/],
    ['syntax.jsx', 'export function Wrapper({ children }) { return <b>{children}</i> }', /syntax\.jsx did not bundle:\n {2}syntax\.jsx:1: /],
    ['bad-import.jsx', `import x from './nope.js'\nexport const Wrapper = ({ children }) => x || children`, /bad-import\.jsx did not bundle:\n {2}bad-import\.jsx:1: Could not resolve "\.\/nope\.js"/],
    ['throws.jsx', `import { ThemeProvider } from '@themed/ds'\nexport const Wrapper = ({ children }) => <ThemeProvider>{children}</ThemeProvider>`, /throws\.jsx failed when rendered around an empty screen: .*needs a theme/],
    ['throws-early.jsx', `throw new Error('no config')\nexport const Wrapper = ({ children }) => children`, /throws-early\.jsx failed when rendered .*no config/],
    ['effect.jsx', `import { useEffect } from 'react'\nexport const Wrapper = ({ children }) => { useEffect(() => { throw new Error('effect broke') }, []); return children }`, /effect\.jsx failed when rendered .*effect broke/],
  ]
  for (const [setup, text, message] of cases) {
    if (text) write(setup, text)
    const callModel = counted(SCREEN)
    const p = createPipeline({ catalog, projectRoot: dir, policy: { setup }, callModel })
    try {
      await assert.rejects(p.run('x'), { name: 'EnvironmentError', message }, setup)
      assert.equal(callModel.calls, 0, setup)
    } finally { await p.dispose() }
  }
})

test('a Wrapper that drops its children is reported', async () => {
  write('drops.jsx', 'export const Wrapper = () => <p>Loading</p>')
  await assert.rejects(checkRenderSetup(opts('drops.jsx')), { name: 'EnvironmentError', message: /drops\.jsx did not render its children/ })
})

test('a fixed setup module works in the same pipeline', async () => {
  write('fixable.jsx', 'export const Wrap = 1')
  const callModel = counted(SCREEN)
  const p = createPipeline({ catalog, projectRoot: dir, policy: { setup: './fixable.jsx' }, callModel })
  try {
    await assert.rejects(p.run('x'), { name: 'EnvironmentError' })
    write('fixable.jsx', WRAPPER)
    const r = await p.run('x')
    assert.equal(r.ok, true, JSON.stringify(r.violations))
    assert.equal(r.render.ok, true)
    assert.equal(callModel.calls, 1)
  } finally { await p.dispose() }
})

test('config: setup is a React setting, excludes previewProviders, and survives re-detection', () => {
  assert.deepEqual(checkConfig({ setup: './dsnative.setup.jsx' }), [])
  assert.match(checkConfig({ setup: ['a'] })[0], /"setup" must be text/)
  assert.match(checkConfig({ framework: 'html', setup: 'a.jsx' })[0], /setting for react/)
  assert.match(checkConfig({ setup: 'a.jsx', previewProviders: ['ThemeProvider'] })[0], /cannot both be set/)
  const detected = detectConfig('@themed/ds', dir)
  const { raw } = writeDetectedConfig({ configPath: path.join(tmp, 'redetect.json'), detected, previous: { ...detected.raw, setup: 'a.jsx' }, projectRoot: dir })
  assert.equal(raw.setup, 'a.jsx')
})

test('ingest says which providers need a setup module, until there is one', async () => {
  const note = c => c.quality.diagnostics.find(d => /<ThemeProvider> \(needs theme\).*"setup"/.test(d))
  assert.ok(note(catalog))
  const { config } = detectConfig('@themed/ds', dir)
  assert.equal(note(await buildCatalog({ ...config, setup: 'dsnative.setup.jsx' }, { projectRoot: dir })), undefined)
})

test('studio previews and the gallery use the setup module, its styles and its edits', async () => {
  const configPath = path.join(dir, 'dsnative.config.json')
  fs.writeFileSync(configPath, JSON.stringify({ ...detectConfig('@themed/ds', dir).raw, setup: 'dsnative.setup.jsx' }))
  const ws = await ensureWorkspace({ cwd: dir, outDir: path.join(dir, '.dsnative'), configPath })

  const studio = await startStudio({ ...ws, port: 0 })
  try {
    const headers = { 'content-type': 'application/json', 'x-dsnative-token': studio.token }
    const check = async () => {
      const res = await (await fetch(`${studio.url}/api/check`, { method: 'POST', headers, body: JSON.stringify({ code: SCREEN }) })).json()
      assert.equal(res.render.ok, true, JSON.stringify(res.render))
      return ext => fetch(`${studio.url}/preview/${res.preview.hash}.${ext}`).then(r => r.text())
    }
    const first = await check()
    assert.match(await first('js'), /teal-from-app/)
    assert.match(await first('css'), /--from-setup/)
    write('theme.js', `export const theme = { brand: 'plum-from-app' }`)
    assert.match(await (await check())('js'), /plum-from-app/)
  } finally { await studio.close() }

  const evalDir = path.join(ws.outDir, 'eval', '2026-12-21T10-00-00')
  const { summary } = await runEval({ cases: [{ id: 'save', kind: 'build', prompt: 'x' }], catalog: ws.catalog, projectRoot: dir, outDir: evalDir, policy: ws.policy, callModel: counted(SCREEN) })
  assert.equal(summary.passed, 1)
  const out = path.join(tmp, 'site')
  const g = await buildGallery({ evalDirs: [evalDir], outDir: out })
  assert.deepEqual(g.systems[0].failed, [])
  const assets = path.join(out, 'assets/themed-ds')
  assert.match(fs.readFileSync(path.join(assets, 'screens.js'), 'utf8'), /plum-from-app/)
  assert.match(fs.readFileSync(path.join(assets, 'styles.css'), 'utf8'), /--from-setup/)

  fs.writeFileSync(configPath, JSON.stringify({ ...ws.policy, setup: 'gone.jsx' }))
  await assert.rejects(buildGallery({ evalDirs: [evalDir], outDir: out }), /gone\.jsx does not exist/)
})
