// The render check runs axe-core (WCAG A and AA) on a screen that rendered cleanly, and reports
// what it finds without failing the render.
import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { renderInBrowser, closeBrowser } from '../src/render/browser.js'
import { renderHeadless } from '../src/render/headless.js'
import { detectConfig } from '../src/config.js'
import { buildCatalog } from '../src/ingest/index.js'
import { linkPackages } from './helpers/link-packages.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
after(() => closeBrowser())

test('accessibility: problems are listed by rule and impact, and the render still passes', async () => {
  const r = await renderInBrowser({ body: '<div id="root"><img src="x.png"><button></button><input type="text"><button>Save</button></div>' })
  assert.equal(r.ok, true)
  const rules = r.accessibility.violations.map(v => v.rule)
  // The empty button is also too small to hit (WCAG 2.2 target size).
  assert.deepEqual(rules, ['button-name', 'image-alt', 'label', 'target-size'])
  const button = r.accessibility.violations[0]
  assert.equal(button.impact, 'critical')
  assert.equal(button.nodes, 1)
  assert.deepEqual(button.targets, ['button:nth-child(2)'])
  assert.match(button.helpUrl, /^https:\/\/dequeuniversity\.com\/rules\/axe\//)
  assert.ok(button.summary.length > 0 && button.summary.length <= 300)
})

test('accessibility: a screen is a fragment, so rules about the whole document are off', async () => {
  // No <title>, no lang on <html>, no skip link: the app around the screen supplies those.
  const r = await renderInBrowser({ body: '<div id="root"><h2>Settings</h2><label>Name <input></label><button>Save</button></div>' })
  assert.deepEqual(r.accessibility.violations, [])
  assert.equal(typeof r.accessibility.ms, 'number')
})

test('accessibility: shadow roots are checked too', async () => {
  const define = `customElements.define('x-icon-button', class extends HTMLElement {
    connectedCallback() { this.attachShadow({ mode: 'open' }).innerHTML = '<button><svg width="8" height="8"></svg></button>' }
  })`
  const r = await renderInBrowser({ body: '<div id="root"><x-icon-button></x-icon-button></div>', scripts: [define] })
  assert.deepEqual(r.accessibility.violations.map(v => v.rule), ['button-name'])
})

test('accessibility: not checked when the screen failed to render', async () => {
  const r = await renderInBrowser({ body: '<div id="root"></div>', scripts: ['throw new Error("boom")'] })
  assert.equal(r.ok, false)
  assert.equal(r.accessibility, null)
})

test('accessibility: a React screen from the pipeline carries its findings', async () => {
  const catalog = await buildCatalog(detectConfig('test/fixtures/acme-ds', root).config, { projectRoot: root })
  const code = `import { Panel, Action } from '@acme/ds'
export default function Screen() { return <Panel padding="m"><Panel.Body><Action tone="brand">Save</Action></Panel.Body></Panel> }`
  const projectRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-a11y-'))
  try {
    linkPackages(projectRoot, path.join(root, 'test/fixtures/acme-ds'))
    const r = await renderHeadless(code, { catalog, projectRoot })
    assert.equal(r.ok, true, JSON.stringify(r.errors))
    assert.deepEqual(r.accessibility.violations, [])
  } finally { fs.rmSync(projectRoot, { recursive: true, force: true }) }
})
