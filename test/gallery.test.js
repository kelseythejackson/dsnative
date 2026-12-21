// The static gallery: eval runs for a React library and a web component library, made with a
// stand-in model, turned into a site, and its frames opened over HTTP in headless Chromium.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { ensureWorkspace } from '../src/workspace.js'
import { runEval } from '../src/eval.js'
import { buildGallery, caseTitle, slugFor, locateEval } from '../src/gallery/index.js'
import { closeBrowser } from '../src/render/browser.js'
import { chromiumPath } from '../src/names.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const acme = path.join(root, 'test/fixtures/acme-ds')
const wc = path.join(root, 'test/fixtures/wc-ds')
let tmp, reactEval, wcEval, gallery, data

const reply = out => ({
  stop_reason: 'end_turn',
  content: [{ type: 'text', text: JSON.stringify({ status: 'complete', gaps: [], notes: '', ...out }) }],
  usage: { input_tokens: 100, output_tokens: 50, cache_read_input_tokens: 0, cache_creation_input_tokens: 0 },
})
// Answers by request: each case's prompt picks its code.
const byPrompt = table => async ({ messages }) => {
  const prompt = messages[0].content[0].text
  const [, out] = Object.entries(table).find(([k]) => prompt.includes(k))
  return reply(typeof out === 'function' ? out(messages) : out)
}

async function evalIn(dir, target, cases, callModel) {
  const ws = await ensureWorkspace({ target, cwd: dir, outDir: path.join(dir, '.dsnative'), configPath: path.join(dir, 'dsnative.config.json') })
  const outDir = path.join(ws.outDir, 'eval', '2026-12-07T10-00-00')
  fs.mkdirSync(outDir, { recursive: true })
  await runEval({ cases, catalog: ws.catalog, projectRoot: ws.projectRoot, outDir, policy: ws.policy, maxRetries: 1, concurrency: 1, callModel })
  return outDir
}

before(async () => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-gallery-'))
  // React workspace: the bundler resolves packages from the project root.
  const r = path.join(tmp, 'react')
  fs.mkdirSync(path.join(r, 'node_modules/@acme'), { recursive: true })
  fs.symlinkSync(acme, path.join(r, 'node_modules/@acme/ds'), 'dir')
  for (const pkg of ['react', 'react-dom', 'scheduler']) fs.symlinkSync(path.join(root, 'node_modules', pkg), path.join(r, 'node_modules', pkg), 'dir')
  reactEval = await evalIn(r, acme, [
    { id: 'save-panel', kind: 'build', prompt: 'A save panel </script><!-- with a brand action' },
    { id: 'off-catalog', kind: 'build', prompt: 'A padded list' },
  ], byPrompt({
    'save panel': { code: `import { Panel, Action } from '@acme/ds'\nexport default function Screen() { return <Panel padding="m"><Panel.Body><Action tone="brand">Save</Action></Panel.Body></Panel> }` },
    'padded list': { code: `import pad from 'left-pad'\nexport default function Screen() { return <p>{pad('x', 3)}</p> }` },
  }))
  const w = path.join(tmp, 'wc')
  fs.mkdirSync(w)
  wcEval = await evalIn(w, wc, [
    { id: 'plan-picker', kind: 'build', prompt: 'A plan picker' },
    { id: 'gap-calendar', kind: 'gap', expectGap: ['calendar'], prompt: 'A calendar' },
  ], byPrompt({
    'plan picker': messages => ({ code: messages.length > 1 ? '<x-tabs label="Plan"><x-tab slot="tab" selected>Monthly</x-tab><x-tab-panel><p>€9</p></x-tab-panel></x-tabs>' : '<div><x-button>Go</x-button></div>' }),
    calendar: { status: 'partial', code: '<x-button variant="primary">Pick a date</x-button>', gaps: [{ missing: 'calendar element', kind: 'component', neededFor: 'choosing a date', instead: 'a button' }] },
  }))
  gallery = await buildGallery({ evalDirs: [reactEval, wcEval], outDir: path.join(tmp, 'site') })
  const html = fs.readFileSync(path.join(gallery.outDir, 'index.html'), 'utf8')
  assert.deepEqual(html.match(/(?:\b(?:href|src)\s*=\s*["']?|url\(\s*["']?|@import\s+["']?)(?:https?:)?\/\/[^"')\s>]+/gi) || [], [], 'gallery loads nothing from other hosts')
  assert.match(html, /url\(data:font\/woff2;base64,/)
  data = JSON.parse(html.match(/<script id="data" type="application\/json">([\s\S]*?)<\/script>/)[1])
})
after(async () => { await closeBrowser(); fs.rmSync(tmp, { recursive: true, force: true }) })

test('gallery: names and paths', () => {
  assert.equal(caseTitle('gap-date-picker'), 'Date picker')
  assert.equal(caseTitle('faq'), 'FAQ')
  assert.equal(caseTitle('new-project-form'), 'New project form')
  const taken = new Set()
  assert.equal(slugFor('@primer/react', taken), 'primer-react')
  assert.equal(slugFor('@primer/react', taken), 'primer-react-2')
  assert.throws(() => locateEval(tmp), /not an eval folder/)
})

test('gallery: a workspace with its config beside the catalog resolves paths from that folder', () => {
  const ws = path.join(tmp, 'nested', '.dsnative', 'lib')
  const run = path.join(ws, 'eval', '2026-12-07T10-00-00')
  fs.mkdirSync(run, { recursive: true })
  fs.writeFileSync(path.join(run, 'results.json'), '{}')
  fs.writeFileSync(path.join(ws, 'catalog.json'), '{}')
  assert.equal(locateEval(run).projectRoot, path.join(tmp, 'nested', '.dsnative'))
  fs.writeFileSync(path.join(ws, 'dsnative.config.json'), '{}')
  assert.equal(locateEval(run).projectRoot, ws)
})

test('gallery: one site with both systems, their numbers and every case', () => {
  assert.deepEqual(data.systems.map(s => [s.slug, s.label, s.cases.length]), [['acme-ds', 'React', 2], ['acme-wc', 'Web components (HTML)', 2]])
  const [react, web] = data.systems
  assert.equal(web.summary.firstAttempt, 1)
  assert.equal(web.summary.afterRetries, 2)
  assert.equal(web.summary.gapsCorrect, 1)
  const picker = web.cases.find(c => c.id === 'plan-picker')
  assert.deepEqual(picker.attempts.map(a => a.ok), [false, true])
  assert.ok(picker.attempts[0].issues.some(i => i.rule === 'raw-html'))
  assert.equal(picker.frame, 'frames/acme-wc/plan-picker.html')
  assert.equal(web.cases.find(c => c.id === 'gap-calendar').gaps[0].missing, 'calendar element')
  // A screen that cannot be bundled is listed with the reason, without a frame.
  const off = react.cases.find(c => c.id === 'off-catalog')
  assert.equal(off.frame, null)
  assert.match(off.buildErrors.join(), /left-pad/)
  assert.deepEqual(gallery.systems[0].failed, ['off-catalog'])
})

test('gallery: data embedded safely; frames sandboxed with their own policy', () => {
  const html = fs.readFileSync(path.join(gallery.outDir, 'index.html'), 'utf8')
  assert.ok(!html.includes('</script><!-- with'))
  assert.equal(data.systems[0].cases[0].prompt, 'A save panel </script><!-- with a brand action')
  assert.match(html, /sandbox="allow-scripts"/)
  const frame = fs.readFileSync(path.join(gallery.outDir, 'frames/acme-wc/plan-picker.html'), 'utf8')
  assert.match(frame, /Content-Security-Policy" content="connect-src 'none'; form-action 'none'; base-uri 'none'"/)
  assert.match(frame, /<x-tabs label="Plan">/)
  assert.match(frame, /src="\.\.\/\.\.\/assets\/acme-wc\/screens\.js"/)
  assert.ok(frame.indexOf('screens.js') < frame.indexOf('<body>'), 'web components load in <head>')
  const reactFrame = fs.readdirSync(path.join(gallery.outDir, 'frames/acme-ds')).find(f => f.endsWith('.html'))
  const react = fs.readFileSync(path.join(gallery.outDir, 'frames/acme-ds', reactFrame), 'utf8')
  assert.ok(react.indexOf('screens.js') > react.indexOf('<body>'), 'React loads after its root')
  for (const s of ['acme-ds', 'acme-wc']) {
    const js = fs.readFileSync(path.join(gallery.outDir, 'assets', s, 'screens.js'), 'utf8')
    assert.ok(js.length > 0)
    assert.doesNotMatch(js, /^import /m) // classic scripts, so they load in an opaque-origin frame
  }
})

test('gallery: every system ships the licence notices of what it bundles', () => {
  const react = fs.readFileSync(path.join(gallery.outDir, 'assets/acme-ds/LICENSES.txt'), 'utf8')
  assert.match(react, /^react \d+\.\d+\.\d+ \(MIT\)$/m)
  assert.match(react, /Copyright \(c\) Meta Platforms/)
  assert.match(react, /^@acme\/ds /m)
  assert.doesNotMatch(react, /dsnative-gallery|^dsnative /m, 'the virtual entry is not a package')
  assert.match(fs.readFileSync(path.join(gallery.outDir, 'assets/acme-wc/LICENSES.txt'), 'utf8'), /^@acme\/wc /m)
  for (const s of ['acme-ds', 'acme-wc']) {
    assert.match(fs.readFileSync(path.join(gallery.outDir, 'assets', s, 'screens.js'), 'utf8'), /^\/\*! Third-party licences: LICENSES\.txt/)
    assert.equal(data.systems.find(x => x.slug === s).licenses, `assets/${s}/LICENSES.txt`)
  }
})

test('gallery: frames render over HTTP', async () => {
  const site = gallery.outDir
  const server = http.createServer((req, res) => {
    const p = path.join(site, decodeURIComponent(new URL(req.url, 'http://x').pathname))
    if (!p.startsWith(site) || !fs.existsSync(p)) { res.writeHead(404); return res.end() }
    res.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' }[path.extname(p)] || 'text/plain' })
    res.end(fs.readFileSync(p))
  }).listen(0, '127.0.0.1')
  await new Promise(r => server.once('listening', r))
  const browser = await chromium.launch({ executablePath: chromiumPath() })
  try {
    const base = `http://127.0.0.1:${server.address().port}`
    const page = await browser.newPage()
    await page.goto(`${base}/frames/acme-ds/save-panel.html`)
    await page.waitForFunction(() => document.getElementById('root').textContent.includes('Save'))
    assert.deepEqual(await page.evaluate(() => window.__dsnative.errors), [])
    await page.goto(`${base}/frames/acme-wc/plan-picker.html`)
    assert.equal(await page.evaluate(() => !!document.querySelector('x-tabs').shadowRoot), true)
    // The page itself: picks a case from the hash and shows its frame.
    await page.goto(`${base}/index.html#acme-wc/gap-calendar`)
    assert.match(await page.textContent('#detail blockquote'), /A calendar/)
    assert.equal(await page.getAttribute('#detail iframe', 'src'), 'frames/acme-wc/gap-calendar.html')
    // The frame loads at once (no lazy loading) and reports back, so no fallback shows.
    assert.equal(await page.getAttribute('#detail iframe', 'loading'), null)
    await page.waitForFunction(() => document.querySelector('#detail iframe').dataset.reported === '1')
    assert.equal(await page.isHidden('#frame-missing'), true)

    // A frame something blocks: after a few seconds the page says so and links to the screen.
    const blocked = await browser.newPage()
    await blocked.route('**/frames/**', r => r.abort('blockedbyclient'))
    await blocked.goto(`${base}/index.html#acme-wc/gap-calendar`)
    await blocked.waitForSelector('#frame-missing:not([hidden])', { timeout: 10_000 })
    assert.equal(await blocked.getAttribute('#frame-missing a', 'href'), 'frames/acme-wc/gap-calendar.html')
  } finally {
    await browser.close()
    server.close()
  }
})
