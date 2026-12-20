// Setup problems (no Chromium, a package that isn't installed, an unbuilt library) stop before
// any model call is paid for, and never reach the model as feedback.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { detectConfig } from '../src/config.js'
import { buildCatalog } from '../src/ingest/index.js'
import { createPipeline } from '../src/pipeline.js'
import { createValidator } from '../src/validate/index.js'
import { generateScreen } from '../src/generate/index.js'
import { runEval } from '../src/eval.js'
import { renderHeadless, closeBrowser } from '../src/render/headless.js'
import { environmentFailure } from '../src/environment.js'
import { linkPackages } from './helpers/link-packages.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const acme = path.join(root, 'test/fixtures/acme-ds')
const GOOD = `import { Panel, Action } from '@acme/ds'
export default function Screen() { return <Panel padding="m"><Panel.Body><Action tone="brand">Save</Action></Panel.Body></Panel> }`
let tmp, catalog, wc

before(async () => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-env-'))
  catalog = await buildCatalog(detectConfig('test/fixtures/acme-ds', root).config, { projectRoot: root })
  wc = await buildCatalog(detectConfig('test/fixtures/wc-ds', root).config, { projectRoot: root })
})
after(async () => { await closeBrowser(); fs.rmSync(tmp, { recursive: true, force: true }) })

const project = name => { const dir = path.join(tmp, name); fs.mkdirSync(dir, { recursive: true }); return dir }
const counted = code => {
  const fn = async () => {
    fn.calls++
    return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ status: 'complete', gaps: [], notes: '', code }) }], usage: { input_tokens: 1, output_tokens: 1 } }
  }
  fn.calls = 0
  return fn
}
async function withoutChromium(fn) {
  const before = process.env.DSNATIVE_CHROMIUM_PATH
  await closeBrowser()
  process.env.DSNATIVE_CHROMIUM_PATH = path.join(tmp, 'no-such-chromium')
  try { return await fn() } finally {
    if (before === undefined) delete process.env.DSNATIVE_CHROMIUM_PATH
    else process.env.DSNATIVE_CHROMIUM_PATH = before
  }
}

test('missing Chromium stops before the model is called; once it is there, the same pipeline works', async () => {
  const dir = project('chromium')
  linkPackages(dir, acme)
  const callModel = counted(GOOD)
  const p = createPipeline({ catalog, projectRoot: dir, callModel })
  try {
    await withoutChromium(() => assert.rejects(p.run('x'), { name: 'EnvironmentError', message: /Headless Chromium is not installed/ }))
    assert.equal(callModel.calls, 0)
    const r = await p.run('x')
    assert.equal(r.ok, true, JSON.stringify(r.violations))
    assert.equal(callModel.calls, 1)
  } finally { await p.dispose() }
})

test('a design system or React that does not resolve stops before the model is called', async () => {
  const noReact = project('no-react')
  linkPackages(noReact, acme, { react: false })
  const noSystem = project('no-system')
  linkPackages(noSystem, null)
  for (const [dir, message] of [[noReact, /Could not find .*react/], [noSystem, /Could not find @acme\/ds from/]]) {
    const callModel = counted(GOOD)
    const p = createPipeline({ catalog, projectRoot: dir, callModel })
    try {
      await assert.rejects(p.run('x'), { name: 'EnvironmentError', message })
      assert.equal(callModel.calls, 0)
    } finally { await p.dispose() }
  }
})

test('html: a library script that is not built stops before the model is called', async () => {
  const callModel = counted('<x-button>Go</x-button>')
  const broken = { ...wc, designSystem: { ...wc.designSystem, runtime: { ...wc.designSystem.runtime, script: 'dist/not-built.js' } } }
  const p = createPipeline({ catalog: broken, projectRoot: root, callModel })
  try {
    await assert.rejects(p.run('x'), { name: 'EnvironmentError', message: /script is missing: dist\/not-built\.js/ })
    assert.equal(callModel.calls, 0)
  } finally { await p.dispose() }
})

test('without render checks, no setup is needed', async () => {
  const callModel = counted(GOOD)
  const p = createPipeline({ catalog, projectRoot: project('no-render'), render: false, callModel })
  try {
    await withoutChromium(() => p.run('x'))
    assert.ok(callModel.calls > 0)
  } finally { await p.dispose() }
})

test('a setup problem found during the loop ends it: no retry, not blamed on the code', async () => {
  const validator = createValidator({ catalog, projectRoot: root })
  const callModel = counted(GOOD)
  try {
    const r = await generateScreen({ description: 'x', catalog, validator, callModel, renderCheck: async () => environmentFailure([{ kind: 'script', message: 'browser gone' }]) })
    assert.equal(callModel.calls, 1)
    assert.equal(r.ok, false)
    assert.equal(r.environment, true)
    assert.match(r.error, /browser gone/)
    assert.equal(r.code, GOOD) // paid for, so kept
    assert.ok(!r.violations.some(v => v.rule === 'render-error'))
  } finally { validator.dispose() }
})

test('imports the code should not have made are still its own fault', async () => {
  const dir = project('refused')
  linkPackages(dir, acme)
  const r = await renderHeadless(`import x from 'left-pad'\n${GOOD}`, { catalog, projectRoot: dir })
  assert.equal(r.ok, false)
  assert.equal(r.environment, undefined)
})

test('an eval ends on a setup problem without calling the model', async () => {
  const callModel = counted(GOOD)
  const cases = ['a', 'b'].map(id => ({ id, kind: 'build', prompt: 'x' }))
  await assert.rejects(runEval({ cases, catalog, projectRoot: project('eval'), outDir: path.join(tmp, 'eval-out'), callModel }), { name: 'EnvironmentError' })
  assert.equal(callModel.calls, 0)
})
