// Workspace freshness and the studio's HTTP API, with a stand-in model (no API calls).
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ensureWorkspace } from '../src/workspace.js'
import { startStudio } from '../src/studio/server.js'
import { linkPackages } from './helpers/link-packages.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const acme = path.join(root, 'test/fixtures/acme-ds')
const legacy = path.join(root, 'test/fixtures/legacy-ds')
const JSON_HEADERS = { 'content-type': 'application/json' }
const call = (studio, pathname, opts = {}) => fetch(studio.url + pathname, { ...opts, headers: { ...opts.headers, 'x-dsnative-token': studio.token } })
let tmp

before(() => { tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-ws-')) })
after(() => fs.rmSync(tmp, { recursive: true, force: true }))

test('workspace builds once, reuses, and rebuilds when the config or target changes', async () => {
  const opts = { cwd: tmp, outDir: path.join(tmp, '.dsnative'), configPath: path.join(tmp, 'dsnative.config.json') }
  const a = await ensureWorkspace({ target: acme, ...opts })
  assert.equal(a.rebuilt, true)
  assert.ok(Object.keys(a.catalog.components).length > 0)
  assert.ok(fs.existsSync(path.join(tmp, '.dsnative/catalog.html')))

  const b = await ensureWorkspace({ ...opts })
  assert.equal(b.rebuilt, false)

  // A policy edit in the config makes the catalog stale; the edit survives re-detection.
  const cfg = JSON.parse(fs.readFileSync(opts.configPath, 'utf8'))
  cfg.allowedHtmlElements = ['br']
  fs.writeFileSync(opts.configPath, JSON.stringify(cfg))
  const later = new Date(Date.now() + 5000)
  fs.utimesSync(opts.configPath, later, later)
  const c = await ensureWorkspace({ target: acme, ...opts })
  assert.equal(c.rebuilt, true)
  assert.deepEqual(c.policy.allowedHtmlElements, ['br'])

  const d = await ensureWorkspace({ target: legacy, ...opts })
  assert.equal(d.rebuilt, true)
  assert.notEqual(d.catalog.designSystem.name, a.catalog.designSystem.name)
})

test('workspace without a config or target explains what to pass', async () => {
  const empty = fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-empty-'))
  await assert.rejects(ensureWorkspace({ cwd: empty, configPath: path.join(empty, 'dsnative.config.json') }), /Pass the design system/)
  fs.rmSync(empty, { recursive: true, force: true })
})

test('studio API: info, generate over SSE, saved result, check, path guard', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-studio-'))
  linkPackages(dir, acme)
  const ws = await ensureWorkspace({ target: acme, cwd: dir, outDir: path.join(dir, '.dsnative'), configPath: path.join(dir, 'dsnative.config.json') })
  const code = `import { Panel, Action } from '@acme/ds'\nexport default function Screen() { return <Panel padding="m"><Panel.Body><Action tone="brand">Save</Action></Panel.Body></Panel> }`
  const callModel = async () => ({
    stop_reason: 'end_turn',
    content: [{ type: 'text', text: JSON.stringify({ status: 'partial', code, gaps: [{ missing: 'date picker', kind: 'component', neededFor: 'date', instead: 'left out' }], notes: '' }) }],
    usage: { input_tokens: 10, output_tokens: 10, cache_read_input_tokens: 0, cache_creation_input_tokens: 0 },
  })
  const studio = await startStudio({ catalog: ws.catalog, projectRoot: ws.projectRoot, outDir: ws.outDir, policy: ws.policy, port: 0, maxRetries: 0, callModel })
  try {
    const html = await (await fetch(studio.url + '/')).text()
    assert.match(html, /dsnative studio/)

    const info = await (await call(studio, '/api/info')).json()
    assert.equal(info.designSystem.name, ws.catalog.designSystem.name)
    assert.deepEqual(info.screens, [])

    const resp = await call(studio, '/api/generate', { method: 'POST', headers: JSON_HEADERS, body: JSON.stringify({ description: 'a save panel' }) })
    const text = await resp.text()
    assert.match(text, /event: progress/)
    const result = JSON.parse(/event: result\ndata: (.*)/.exec(text)[1])
    assert.equal(result.code, code)
    assert.equal(result.gaps[0].missing, 'date picker')
    assert.ok(result.path.startsWith('screens' + path.sep))

    const again = await (await call(studio, '/api/info')).json()
    assert.equal(again.screens.length, 1)
    const saved = await (await call(studio, '/api/result?path=' + encodeURIComponent(again.screens[0].path))).json()
    assert.equal(saved.description, 'a save panel')

    const bad = await (await call(studio, '/api/check', { method: 'POST', headers: JSON_HEADERS, body: JSON.stringify({ code: code.replace('<Panel.Body>', '<div>').replace('</Panel.Body>', '</div>') }) })).json()
    assert.ok(bad.validation.violations.some(v => v.rule === 'raw-html'))

    assert.equal((await call(studio, '/api/result?path=' + encodeURIComponent('../package.json'))).status, 404)
    assert.equal((await call(studio, '/api/generate', { method: 'POST', headers: JSON_HEADERS, body: '{}' })).status, 400)
  } finally {
    await studio.close()
    fs.rmSync(dir, { recursive: true, force: true })
  }
})

test('studio: closing the tab stops a generation and frees the studio', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-abort-'))
  linkPackages(dir, acme)
  const ws = await ensureWorkspace({ target: acme, cwd: dir, outDir: path.join(dir, '.dsnative'), configPath: path.join(dir, 'dsnative.config.json') })
  const calls = []
  // A model call that only ends when it is aborted.
  const callModel = ({ signal }) => new Promise((resolve, reject) => {
    calls.push(signal)
    signal.addEventListener('abort', () => reject(Object.assign(new Error('aborted'), { name: 'AbortError' })))
  })
  const studio = await startStudio({ catalog: ws.catalog, projectRoot: ws.projectRoot, outDir: ws.outDir, policy: ws.policy, port: 0, maxRetries: 3, callModel })
  try {
    const stop = new AbortController()
    const resp = await call(studio, '/api/generate', { method: 'POST', headers: JSON_HEADERS, body: JSON.stringify({ description: 'a save panel' }), signal: stop.signal })
    const reader = resp.body.getReader()
    assert.match(new TextDecoder().decode((await reader.read()).value), /event: progress/)
    assert.equal(calls.length, 1)
    stop.abort()
    // The model call is aborted, no retry follows, and the next generation is accepted.
    for (let i = 0; i < 50 && !calls[0].aborted; i++) await new Promise(r => setTimeout(r, 20))
    assert.equal(calls[0].aborted, true)
    let next
    for (let i = 0; i < 50; i++) {
      next = await call(studio, '/api/info').then(r => r.json())
      if (!next.busy) break
      await new Promise(r => setTimeout(r, 20))
    }
    assert.equal(next.busy, false)
    assert.equal(calls.length, 1)
    assert.deepEqual(next.screens, [])
  } finally {
    await studio.close()
    fs.rmSync(dir, { recursive: true, force: true })
  }
})
