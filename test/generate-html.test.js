// Generating, rendering and previewing HTML screens for a web component library
// (test/fixtures/wc-ds), with a stand-in model (no API calls) and headless Chromium.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { detectConfig } from '../src/config.js'
import { buildCatalog } from '../src/ingest/index.js'
import { createPipeline } from '../src/pipeline.js'
import { closeBrowser, renderInBrowser } from '../src/render/browser.js'
import { buildSystemPrompt, buildUserPrompt, compactUtilities } from '../src/adapters/html/prompt.js'
import { renderHtmlScreen, screenBody } from '../src/adapters/html/render.js'
import { buildRuntime } from '../src/adapters/html/runtime.js'
import { startStudio } from '../src/studio/server.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
let cat, tmp
before(async () => {
  cat = await buildCatalog(detectConfig('test/fixtures/wc-ds', root).config, { projectRoot: root })
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-html-'))
})
after(async () => { await closeBrowser(); fs.rmSync(tmp, { recursive: true, force: true }) })

const reply = out => ({
  stop_reason: 'end_turn',
  content: [{ type: 'text', text: JSON.stringify({ status: 'complete', gaps: [], notes: '', ...out }) }],
  usage: { input_tokens: 100, output_tokens: 50, cache_read_input_tokens: 0, cache_creation_input_tokens: 0 },
})
const scripted = replies => {
  const calls = []
  const fn = async params => { calls.push(structuredClone(params)); return replies[calls.length - 1] }
  fn.calls = calls
  return fn
}
const TABS = '<x-tabs label="Plan"><x-tab slot="tab" selected>Monthly</x-tab><x-tab-panel><p>€9</p></x-tab-panel></x-tabs>'

const studioApi = (studio, pathname, opts = {}) => fetch(studio.url + pathname, { ...opts, headers: { ...opts.headers, 'x-dsnative-token': studio.token } })

test('html prompt: utilities fold into families with a responsive marker', () => {
  const { text, breakpoints } = compactUtilities(['a-gap--1', 'a-gap--2', 'a-gap--1@md', 'a-gap--2@md', 'a-stack', 'a-hide@sm', 'a-text--lg', 'a-text--sm', 'a-text--lg@md'])
  assert.equal(text, 'a-gap--{1|2}*, a-hide*, a-stack, a-text--{lg*|sm}')
  assert.deepEqual(breakpoints, ['sm', 'md'])
})

test('html prompt: built from the catalog and the policy the validator enforces', () => {
  const s = buildSystemPrompt(cat)
  assert.match(s, /plain HTML that uses only the @acme\/wc web components/)
  assert.match(s, /### <x-tabs>/)
  assert.match(s, /### <x-tab> \[must be inside <x-tabs>; always with slot="tab"\]/)
  assert.match(s, /- variant: "default" \| "primary" \| "danger" = "default"/)
  assert.match(s, /- disabled: boolean \(present = on; leave it out for off\)/)
  assert.match(s, /- "start"/) // x-button's named slot
  assert.match(s, /```html\n<x-tabs label="Product details">/) // an on-system docs example
  assert.match(s, /Native HTML elements allowed: p, span, form, h1/)
  assert.match(s, /Nothing else: no div, button, input, select, textarea, label, dialog, details\./)
  assert.match(s, /x-gap--\{m\|s\}/)
  assert.match(s, /inline <svg> is allowed only inside one of the library's elements/)
  assert.doesNotMatch(s, /x-legacy/) // deprecated
  // Off-system examples never reach the prompt.
  assert.doesNotMatch(s, /onclick="go\(\)"/)
  assert.equal(buildSystemPrompt(cat), s) // deterministic, so it caches
  assert.doesNotMatch(buildSystemPrompt(cat, { policy: { inlineSvgIcons: false } }), /inline <svg> is allowed/)
  assert.match(buildUserPrompt('  A plan picker '), /single HTML fragment:\n\nA plan picker$/)
})

test('html runtime: the library script is bundled with its imports, stylesheets with it', async () => {
  const rt = await buildRuntime(cat, root)
  assert.deepEqual(rt.errors, [])
  assert.match(rt.js, /customElements\.define/)
  assert.doesNotMatch(rt.js, /^import /m) // one classic script, imports resolved
  assert.match(rt.css, /x-stack/)
  assert.equal(await buildRuntime(cat, root), rt) // built once
  const missing = await buildRuntime({ ...cat, designSystem: { ...cat.designSystem, runtime: { script: 'nope.js', styles: [] } } }, root)
  assert.match(missing.errors[0].message, /script is missing: nope\.js/)
  assert.match(screenBody('<p>x</p>', 'a{}</style><script>'), /^<style>a\{\}<\\\/style><script><\/style><div id="root"><p>x<\/p><\/div>$/)
})

test('html render: elements upgrade; undefined elements warn; a throwing element fails', async () => {
  const ok = await renderHtmlScreen(TABS, { catalog: cat, projectRoot: root })
  assert.equal(ok.ok, true, JSON.stringify(ok.errors))
  assert.deepEqual(ok.warnings, [])
  assert.ok(ok.textLength > 0)

  const legacy = await renderHtmlScreen('<x-button>Go</x-button><x-legacy></x-legacy>', { catalog: cat, projectRoot: root })
  assert.equal(legacy.ok, true)
  assert.match(legacy.warnings[0].message, /<x-legacy> was never defined/)

  const boom = await renderHtmlScreen('<x-button mystery="throw">Go</x-button>', { catalog: cat, projectRoot: root })
  assert.equal(boom.ok, false)
  assert.match(boom.errors[0].message, /cannot render mystery="throw"/)
})

test('html render: the library loads in <head>, so elements are created defined, not upgraded', async () => {
  // Like Polaris's s-query-container: an element that breaks when it upgrades parsed markup.
  const lib = `customElements.define('t-strict', class extends HTMLElement {
    constructor() { super(); if (this.isConnected) throw new Error('upgraded, not created') }
    connectedCallback() { this.textContent = 'ready' }
  })`
  const body = '<div id="root"><t-strict></t-strict></div>'
  const head = await renderInBrowser({ body, headScripts: [lib] })
  assert.equal(head.ok, true, JSON.stringify(head.errors))
  assert.ok(head.textLength > 0)
  const after = await renderInBrowser({ body, scripts: [lib] })
  assert.match(after.errors[0].message, /upgraded, not created/)

  // An ES module library runs once the page is parsed: like Carbon's cds-table, an element that
  // reads its children when it connects finds them.
  const table = `customElements.define('t-table', class extends HTMLElement {
    connectedCallback() { if (!this.children.length) throw new Error('no children yet'); this.dataset.rows = this.children.length }
  })`
  const tbody = '<div id="root"><t-table><p>row</p></t-table></div>'
  assert.match((await renderInBrowser({ body: tbody, headScripts: [table] })).errors[0].message, /no children yet/)
  const deferred = await renderInBrowser({ body: tbody, headScripts: [{ content: table, defer: true }] })
  assert.equal(deferred.ok, true, JSON.stringify(deferred.errors))
})

test('html pipeline: validator feedback, retry, then a render check', async () => {
  const call = scripted([reply({ code: '<div><x-button variant="huge">Go</x-button></div>' }), reply({ code: TABS })])
  const p = createPipeline({ catalog: cat, projectRoot: root, maxRetries: 2, callModel: call })
  try {
    assert.equal(p.lang, 'html')
    const r = await p.run('a plan picker')
    assert.equal(r.ok, true)
    assert.equal(r.attempts.length, 2)
    assert.equal(r.render.ok, true)
    assert.match(call.calls[0].messages[0].content[0].text, /HTML fragment/)
    const feedback = call.calls[1].messages.at(-1).content[0].text
    assert.match(feedback, /raw-html/)
    assert.match(feedback, /Allowed: "default", "primary", "danger"/)
    assert.throws(() => createPipeline({ catalog: cat, projectRoot: root, lang: 'jsx', callModel: call }), /written as html, not jsx/)
  } finally { await p.dispose() }
})

test('html pipeline: console errors while rendering are warnings, not retries', async () => {
  const call = scripted([reply({ code: '<x-button>Go</x-button><x-legacy-ish-not-real></x-legacy-ish-not-real>' })])
  // An element that validates but the runtime never defines: x-legacy is deprecated, so allow it.
  const lenient = { ...cat, components: { ...cat.components, 'x-legacy-ish-not-real': { ...cat.components['x-button'], id: 'x-legacy-ish-not-real', tag: 'x-legacy-ish-not-real', usuallySet: undefined } } }
  const p = createPipeline({ catalog: lenient, projectRoot: root, maxRetries: 2, callModel: call })
  try {
    const r = await p.run('a button')
    assert.equal(r.ok, true)
    assert.equal(r.attempts.length, 1)
    const w = r.violations.find(v => v.rule === 'browser-warning')
    assert.match(w.message, /^The browser console reported while rendering: <x-legacy-ish-not-real> was never defined/)
  } finally { await p.dispose() }
})

test('html studio: info, check and a preview page that loads the library', async () => {
  const studio = await startStudio({ catalog: cat, projectRoot: root, outDir: tmp, policy: {}, port: 0, maxRetries: 0, callModel: scripted([]) })
  try {
    const info = await (await studioApi(studio, '/api/info')).json()
    assert.deepEqual([info.designSystem.framework, info.langs, info.defaultLang, info.renderWarningRule], ['html', ['html'], 'html', 'browser-warning'])
    const res = await (await studioApi(studio, '/api/check', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ code: TABS, lang: 'html' }) })).json()
    assert.equal(res.validation.ok, true)
    assert.equal(res.render.ok, true)
    const { hash } = res.preview
    const page = await (await fetch(`${studio.url}/preview/${hash}`)).text()
    assert.ok(page.includes(TABS))
    assert.ok(page.indexOf(`/preview/${hash}.js`) < page.indexOf('<body>'), 'library script loads in <head>')
    assert.equal(page.includes(`<script defer src="/preview/${hash}.js">`), !!cat.designSystem.runtime.module, 'an ES module library is deferred')
    assert.match(await (await fetch(`${studio.url}/preview/${hash}.js`)).text(), /customElements\.define/)
    assert.match(await (await fetch(`${studio.url}/preview/${hash}.css`)).text(), /x-stack/)
  } finally { await studio.close() }
})
