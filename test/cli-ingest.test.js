// `dsnative ingest <target>` with a config already present: the same target keeps the config
// (and its policy edits), another target is detected afresh with the old config kept as .bak.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { closeBrowser } from '../src/render/browser.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const bin = path.join(root, 'bin/dsnative.js')
const acme = path.join(root, 'test/fixtures/acme-ds')
const wc = path.join(root, 'test/fixtures/wc-ds')

test('ingest re-detects when the target changes, and keeps policy edits for the same target', async () => {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-cli-')))
  const run = (...args) => execFileSync(process.execPath, [bin, 'ingest', ...args], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
  const configPath = path.join(dir, 'dsnative.config.json')
  const config = () => JSON.parse(fs.readFileSync(configPath, 'utf8'))
  const catalog = () => JSON.parse(fs.readFileSync(path.join(dir, '.dsnative/catalog.json'), 'utf8'))
  const editPolicy = (key, value) => fs.writeFileSync(configPath, JSON.stringify({ ...config(), [key]: value }, null, 2))
  try {
    run(acme)
    assert.equal(config().target, acme)
    assert.equal(catalog().designSystem.framework, 'react')
    editPolicy('allowedHtmlElements', ['br'])

    // Same target (spelled differently): the config and its edit stay.
    assert.match(run(path.relative(dir, acme)), /Using existing dsnative\.config\.json/)
    assert.deepEqual(config().allowedHtmlElements, ['br'])

    // --force re-detects the same target but keeps the policy edit.
    run(acme, '--force')
    assert.deepEqual(config().allowedHtmlElements, ['br'])
    assert.ok(!fs.existsSync(configPath + '.bak'))

    // Another design system: detected afresh, the old config kept beside it.
    const out = run(wc)
    assert.match(out, /It was for .*acme-ds; the old one is in dsnative\.config\.json\.bak/)
    assert.equal(config().target, wc)
    assert.equal(config().framework, 'html')
    assert.notDeepEqual(config().allowedHtmlElements, ['br'])
    assert.equal(catalog().designSystem.framework, 'html')
    assert.equal(JSON.parse(fs.readFileSync(configPath + '.bak', 'utf8')).target, acme)
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
    await closeBrowser()
  }
})

test('ingest with --config in another folder: paths are written relative to the config, and read back', () => {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-cli-')))
  try {
    // The design system sits beside the project; the config goes in a subfolder.
    fs.cpSync(wc, path.join(dir, 'libs/wc-ds'), { recursive: true })
    fs.mkdirSync(path.join(dir, 'app'))
    const out = execFileSync(process.execPath, [bin, 'ingest', '../libs/wc-ds', '--config=settings/wc.json', '--out=settings/ws'], { cwd: path.join(dir, 'app'), encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
    assert.match(out, /Catalog: \d+ usable components/)
    const config = JSON.parse(fs.readFileSync(path.join(dir, 'app/settings/wc.json'), 'utf8'))
    assert.equal(config.target, '../../libs/wc-ds')
    assert.equal(config.manifest, '../../libs/wc-ds/custom-elements.json')
    // The same target given again, from another folder, is recognised as the same one.
    const again = execFileSync(process.execPath, [bin, 'ingest', 'libs/wc-ds', '--config=app/settings/wc.json', '--out=app/settings/ws'], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
    assert.match(again, /Using existing app\/settings\/wc\.json/)
  } finally { fs.rmSync(dir, { recursive: true, force: true }) }
})
