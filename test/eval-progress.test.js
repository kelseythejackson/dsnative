// An eval run saves its results after every case, and a spending cap stops it from starting
// model calls once the run has cost that much.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { detectConfig } from '../src/config.js'
import { buildCatalog } from '../src/ingest/index.js'
import { runEval } from '../src/eval.js'
import { createBudget } from '../src/generate/index.js'
import { closeBrowser } from '../src/render/headless.js'
import { parseCommandLine } from '../src/cli/args.js'
import { linkPackages } from './helpers/link-packages.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const GOOD = `import { Panel, Action } from '@acme/ds'
export default function Screen() { return <Panel padding="m"><Panel.Body><Action tone="brand">Save</Action></Panel.Body></Panel> }`
const BAD = GOOD.replace('<Panel.Body>', '<div>').replace('</Panel.Body>', '</div>')
const cases = ['a', 'b', 'c'].map(id => ({ id, kind: 'build', prompt: `screen ${id}` }))
// $1 a call at the default model's price ($4 per million input tokens).
const DOLLAR = { input_tokens: 250_000, output_tokens: 0 }
let tmp, catalog, projectRoot

before(async () => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-eval-progress-'))
  catalog = await buildCatalog(detectConfig('test/fixtures/acme-ds', root).config, { projectRoot: root })
  projectRoot = path.join(tmp, 'project')
  fs.mkdirSync(projectRoot)
  linkPackages(projectRoot, path.join(root, 'test/fixtures/acme-ds'))
})
after(async () => { await closeBrowser(); fs.rmSync(tmp, { recursive: true, force: true }) })

/** A model that answers with `codeFor(prompt, attempt)` and counts its calls. */
function model(codeFor) {
  const seen = {}
  const fn = async ({ messages }) => {
    const prompt = JSON.stringify(messages[0].content)
    const id = cases.find(c => prompt.includes(c.prompt)).id
    seen[id] = (seen[id] || 0) + 1
    fn.calls.push(id)
    return { stop_reason: 'end_turn', usage: DOLLAR, content: [{ type: 'text', text: JSON.stringify({ status: 'complete', gaps: [], notes: '', code: codeFor(id, seen[id]) }) }] }
  }
  fn.calls = []
  return fn
}
const read = dir => JSON.parse(fs.readFileSync(path.join(dir, 'results.json'), 'utf8'))

test('results.json and report.md are written after every case, then marked complete', async () => {
  const outDir = path.join(tmp, 'progress')
  const seenOnDisk = []
  const inner = model(() => GOOD)
  const callModel = async req => {
    // What a reader of the folder sees while the run is going.
    seenOnDisk.push(fs.existsSync(path.join(outDir, 'results.json')) ? read(outDir).results.map(r => r.id) : null)
    return inner(req)
  }
  const { summary } = await runEval({ cases, catalog, projectRoot, outDir, callModel, concurrency: 1 })
  assert.deepEqual(seenOnDisk, [null, ['a'], ['a', 'b']])
  assert.equal(summary.complete, true)
  assert.deepEqual(summary.notRun, [])
  assert.equal(read(outDir).summary.complete, true)
  // Every screen rendered, so every one was checked for accessibility.
  assert.deepEqual([summary.accessibility.checked, summary.accessibility.withIssues], [3, 0])
  assert.match(fs.readFileSync(path.join(outDir, 'report.md'), 'utf8'), /Accessibility \(WCAG A\/AA, axe-core\): 0\/3 checked screens with issues/)
  assert.equal(fs.readdirSync(outDir).filter(f => f.endsWith('.tmp')).length, 0)
  assert.doesNotMatch(fs.readFileSync(path.join(outDir, 'report.md'), 'utf8'), /Incomplete/)
})

test('the spending cap lets a case finish its retries, then starts no new case', async () => {
  const outDir = path.join(tmp, 'cap-between')
  const callModel = model((id, attempt) => (attempt === 1 ? BAD : GOOD))
  const { summary, results } = await runEval({ cases, catalog, projectRoot, outDir, callModel, concurrency: 1, maxCostUsd: 1.5 })
  // a: $1 for a bad answer, under the cap, so it retries: $2. Then nothing else starts.
  assert.deepEqual(callModel.calls, ['a', 'a'])
  assert.deepEqual(results.map(r => r.id), ['a'])
  assert.equal(results[0].finalCompliant, true)
  assert.equal(summary.costUsd, 2)
  assert.equal(summary.complete, false)
  assert.equal(summary.stoppedBy, 'budget')
  assert.equal(summary.maxCostUsd, 1.5)
  assert.deepEqual(summary.notRun, ['b', 'c'])
  assert.deepEqual(read(outDir).summary.notRun, ['b', 'c'])
  assert.match(fs.readFileSync(path.join(outDir, 'report.md'), 'utf8'), /\*\*Incomplete:\*\* 1 of 3 cases finished, because the spending cap of \$1\.5 was reached\. Not run: b, c\./)
})

test('a cap reached mid-case stops its retries and keeps the attempt it has', async () => {
  const outDir = path.join(tmp, 'cap-within')
  const callModel = model(() => BAD)
  const { summary, results } = await runEval({ cases, catalog, projectRoot, outDir, callModel, concurrency: 1, maxCostUsd: 0.5 })
  assert.deepEqual(callModel.calls, ['a'])
  assert.equal(results[0].attempts, 1)
  assert.equal(results[0].finalCompliant, false)
  assert.match(results[0].error, /spending cap of \$0\.5 was reached before attempt 2/)
  assert.ok(fs.existsSync(results[0].files.code), 'the code it has is saved')
  assert.deepEqual(summary.notRun, ['b', 'c'])
})

test('a cap needs a known price, and --max-cost takes dollars', () => {
  assert.throws(() => createBudget('claude-unknown-1', 5), /No price is known for claude-unknown-1/)
  const b = createBudget(undefined, 1)
  b.charge(0.4); assert.equal(b.exhausted, false); b.charge(0.6); assert.equal(b.exhausted, true)
  assert.equal(parseCommandLine(['eval', 'cases.json', '--max-cost', '2.50']).flags['max-cost'], 2.5)
  assert.equal(parseCommandLine(['eval', 'cases.json', '--max-cost=.5']).flags['max-cost'], 0.5)
  for (const bad of ['abc', '0', '-1', '1e3', '20000']) assert.throws(() => parseCommandLine(['eval', 'x.json', `--max-cost=${bad}`]), /--max-cost must be a number from 0\.01 to 10000/)
  assert.throws(() => parseCommandLine(['generate', 'x', '--max-cost=1']), /--max-cost is not an option of "dsnative generate"/)
})
