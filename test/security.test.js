// Security boundaries: the headless render runs screens in a browser, not in Node; the bundle
// takes only catalog imports; the studio refuses requests that did not come from itself.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ensureWorkspace } from '../src/workspace.js'
import { startStudio } from '../src/studio/server.js'
import { renderCatalogReport } from '../src/report/catalog-report.js'
import { renderHeadless, closeBrowser } from '../src/render/headless.js'
import { linkPackages } from './helpers/link-packages.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const acme = path.join(root, 'test/fixtures/acme-ds')
const OK_SCREEN = `import { Panel, Action } from '@acme/ds'\nexport default function Screen() { return <Panel padding="m"><Panel.Body><Action tone="brand">Save</Action></Panel.Body></Panel> }`
let dir, ws, studio

before(async () => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-sec-'))
  // The bundler resolves packages from the project root: link the fixture and React in.
  linkPackages(dir, acme)
  ws = await ensureWorkspace({ target: acme, cwd: dir, outDir: path.join(dir, '.dsnative'), configPath: path.join(dir, 'dsnative.config.json') })
  studio = await startStudio({ catalog: ws.catalog, projectRoot: ws.projectRoot, outDir: ws.outDir, policy: ws.policy, port: 0, maxRetries: 0, callModel: async () => { throw new Error('no model in tests') } })
})
after(async () => {
  await studio?.close()
  await closeBrowser()
  fs.rmSync(dir, { recursive: true, force: true })
})

const render = (code, opts = {}) => renderHeadless(code, { catalog: ws.catalog, projectRoot: ws.projectRoot, ...opts })

test('render: a catalog screen renders in the browser', async () => {
  const r = await render(OK_SCREEN)
  assert.equal(r.ok, true, JSON.stringify(r.errors))
  assert.equal(r.rendered, true)
})

test('render: screen code cannot reach Node (the old jsdom escape)', async () => {
  // Under jsdom this constructor chain returned Node's process object.
  const code = `export default function Screen() {
    const seen = [this, globalThis, {}].map(o => { try { return typeof o.constructor.constructor('return typeof process')() } catch { return 'blocked' } })
    if (seen.some(t => t === 'object')) throw new Error('escaped: ' + seen.join(','))
    if (typeof process !== 'undefined') throw new Error('escaped: process')
    // A literal require('fs') is refused by the bundler; look the function up at run time instead.
    if (typeof globalThis['req' + 'uire'] !== 'undefined') throw new Error('escaped: require')
    return <p>contained</p>
  }`
  const r = await render(code)
  assert.equal(r.ok, true, JSON.stringify(r.errors))
})

test('render: the page cannot make network requests', async () => {
  const server = http.createServer((req, res) => { server.hit = true; res.end('x') })
  await new Promise(r => server.listen(0, '127.0.0.1', r))
  const url = `http://127.0.0.1:${server.address().port}/leak`
  const code = `export default function Screen() { fetch(${JSON.stringify(url)}).catch(() => {}); new Image().src = ${JSON.stringify(url + '-img')}; return <p>x</p> }`
  try {
    await render(code, { waitMs: 300 })
    assert.equal(server.hit, undefined)
  } finally { server.close() }
})

test('render: imports outside the catalog are not bundled', async () => {
  for (const spec of ['/etc/hosts', './package.json', '../../package.json', 'node:fs', 'left-pad']) {
    const r = await render(`import x from ${JSON.stringify(spec)}\nexport default function Screen() { return <p>{String(x)}</p> }`)
    assert.equal(r.ok, false, spec)
    assert.ok(r.errors.some(e => e.kind === 'build' && /outside the catalog/.test(e.message)), `${spec}: ${JSON.stringify(r.errors)}`)
  }
})

test('render: an endless loop is cut off, and the next render still works', async () => {
  const r = await render('export default function Screen() { while (true) {} }', { timeoutMs: 1500 })
  assert.equal(r.ok, false)
  assert.equal(r.errors[0].kind, 'timeout')
  const next = await render(OK_SCREEN)
  assert.equal(next.ok, true, JSON.stringify(next.errors))
})

// node's fetch cannot set Host, so these use http.request directly.
function request(pathname, { method = 'GET', headers = {}, body, token = studio.token } = {}) {
  const { port } = new URL(studio.url)
  return new Promise((resolve, reject) => {
    const req = http.request({ host: '127.0.0.1', port, path: pathname, method, headers: { host: `localhost:${port}`, ...(pathname.startsWith('/api/') && token != null ? { 'x-dsnative-token': token } : {}), ...headers } }, res => {
      let data = ''
      res.on('data', c => { data += c })
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }))
    })
    req.on('error', reject)
    req.end(body)
  })
}
const checkBody = JSON.stringify({ code: OK_SCREEN })

test('studio: refuses a foreign Host (DNS rebinding)', async () => {
  const r = await request('/api/info', { headers: { host: 'attacker.example:4400' } })
  assert.equal(r.status, 403)
})

test('studio: refuses cross-origin and cross-site requests', async () => {
  const json = { 'content-type': 'application/json' }
  assert.equal((await request('/api/check', { method: 'POST', headers: { ...json, origin: 'https://evil.example' }, body: checkBody })).status, 403)
  assert.equal((await request('/api/check', { method: 'POST', headers: { ...json, origin: 'null' }, body: checkBody })).status, 403)
  assert.equal((await request('/api/generate', { method: 'POST', headers: { ...json, 'sec-fetch-site': 'cross-site' }, body: '{"description":"x"}' })).status, 403)
  // The studio's own origin is accepted.
  const { port } = new URL(studio.url)
  assert.equal((await request('/api/check', { method: 'POST', headers: { ...json, origin: `http://localhost:${port}` }, body: checkBody })).status, 200)
})

test('studio: a POST must be JSON (no simple cross-site form posts)', async () => {
  for (const type of ['text/plain', 'application/x-www-form-urlencoded', 'multipart/form-data; boundary=x', undefined]) {
    const headers = type ? { 'content-type': type } : {}
    assert.equal((await request('/api/check', { method: 'POST', headers, body: checkBody })).status, 403, String(type))
  }
})

test('studio: oversized and malformed bodies get clear errors', async () => {
  const json = { 'content-type': 'application/json' }
  assert.equal((await request('/api/check', { method: 'POST', headers: json, body: '{nope' })).status, 400)
  const big = await request('/api/check', { method: 'POST', headers: json, body: JSON.stringify({ code: 'x'.repeat(2_100_000) }) }).catch(e => ({ status: 'reset', e }))
  assert.ok(big.status === 413 || big.status === 'reset', String(big.status))
})

test('studio: the preview page is locked down and its assets load from the sandboxed frame', async () => {
  const json = { 'content-type': 'application/json' }
  const r = JSON.parse((await request('/api/check', { method: 'POST', headers: json, body: checkBody })).body)
  assert.ok(r.preview?.hash, JSON.stringify(r))
  const page = await request(`/preview/${r.preview.hash}`)
  assert.equal(page.status, 200)
  assert.match(page.headers['content-security-policy'], /connect-src 'none'/)
  const { port } = new URL(studio.url)
  assert.match(page.body, new RegExp(`postMessage\\([^)]*"http://localhost:${port}"\\)`))
  assert.doesNotMatch(page.body, /postMessage\([^)]*'\*'\)/)
  // A sandboxed frame's subresource requests are labelled cross-site by the browser.
  assert.equal((await request(`/preview/${r.preview.hash}.js`, { headers: { 'sec-fetch-site': 'cross-site' } })).status, 200)
  const ui = await request('/')
  assert.match(ui.headers['content-security-policy'], /frame-ancestors 'none'/)
  assert.match(ui.body, /sandbox="allow-scripts"/)
})

test('studio: the API needs the token from the printed link', async () => {
  const json = { 'content-type': 'application/json' }
  for (const token of [null, '', 'wrong', studio.token.slice(1)]) {
    assert.equal((await request('/api/info', { token })).status, 401, String(token))
    assert.equal((await request('/api/check', { method: 'POST', headers: json, body: checkBody, token })).status, 401, String(token))
  }
  // The token is only in the link the CLI opens, not in the page the studio serves.
  assert.ok(studio.openUrl.endsWith(`/?token=${studio.token}`))
  assert.ok(studio.token.length >= 32)
  const ui = await request('/')
  assert.equal(ui.status, 200)
  assert.ok(!ui.body.includes(studio.token))
})

// Nothing a page loads by itself may come from another host (fonts used to come from Google).
function assertNoRemoteLoads(html, label) {
  const remote = html.match(/(?:\b(?:href|src)\s*=\s*["']?|url\(\s*["']?|@import\s+["']?)(?:https?:)?\/\/[^"')\s>]+/gi) || []
  assert.deepEqual(remote, [], label)
  assert.match(html, /@font-face \{ font-family: "Manrope";[^}]*url\(data:font\/woff2;base64,/, label)
}

test('studio and catalog report load no fonts or files from other hosts', async () => {
  assertNoRemoteLoads((await request('/')).body, 'studio')
  assertNoRemoteLoads(renderCatalogReport(ws.catalog), 'catalog report')
})

test('studio: text split across request chunks arrives intact', async () => {
  const { port } = new URL(studio.url)
  const body = Buffer.from(JSON.stringify({ code: OK_SCREEN.replace('tone="brand"', 'tone="café ✓"') }))
  const cut = body.indexOf(0xc3) + 1 // inside "é"
  const res = await new Promise((resolve, reject) => {
    const req = http.request({ host: '127.0.0.1', port, path: '/api/check', method: 'POST', headers: { host: `localhost:${port}`, 'content-type': 'application/json', 'content-length': body.length, 'x-dsnative-token': studio.token } }, r => {
      let data = ''
      r.setEncoding('utf8')
      r.on('data', c => { data += c })
      r.on('end', () => resolve(JSON.parse(data)))
    })
    req.on('error', reject)
    req.write(body.subarray(0, cut))
    setTimeout(() => req.end(body.subarray(cut)), 100)
  })
  const v = res.validation.violations.find(x => x.rule === 'invalid-prop-value')
  assert.ok(v, JSON.stringify(res.validation.violations))
  assert.match(v.message, /café ✓/)
})

test('studio: the preview page is sandboxed even when opened in a tab of its own', async () => {
  const r = JSON.parse((await request('/api/check', { method: 'POST', headers: { 'content-type': 'application/json' }, body: checkBody })).body)
  const csp = (await request(`/preview/${r.preview.hash}`)).headers['content-security-policy']
  assert.match(csp, /(^|; )sandbox allow-scripts(;|$)/)
  assert.doesNotMatch(csp, /allow-same-origin/)
})

test('studio: only the most recently used previews are kept', async () => {
  const small = await startStudio({ catalog: ws.catalog, projectRoot: ws.projectRoot, outDir: ws.outDir, policy: ws.policy, port: 0, maxPreviews: 2, callModel: async () => { throw new Error('no model in tests') } })
  const { port } = new URL(small.url)
  const get = p => fetch(small.url + p).then(r => r.status)
  const check = async label => {
    const res = await fetch(`${small.url}/api/check`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-dsnative-token': small.token, origin: `http://localhost:${port}` }, body: JSON.stringify({ code: OK_SCREEN.replace('Save', label) }) })
    return (await res.json()).preview.hash
  }
  try {
    const a = await check('A')
    const b = await check('B')
    assert.equal(await get(`/preview/${a}.js`), 200) // A is now the most recent
    const c = await check('C') // so B is dropped
    assert.equal(await get(`/preview/${b}`), 404)
    assert.equal(await get(`/preview/${a}`), 200)
    assert.equal(await get(`/preview/${c}.css`), 200)
    assert.equal(await check('B'), b) // rebuilt on demand, at the same address
    assert.equal(await get(`/preview/${b}`), 200)
  } finally { await small.close() }
})
