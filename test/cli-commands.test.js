// The CLI as people run it: a child process in a project folder, talking to a stand-in for the
// Claude API (test/helpers/fake-claude.js). Covers what each command prints and writes, what it
// sends to the model, and its exit code: 0 done, 1 could not run, 2 ran and the code is not valid.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { startFakeClaude } from './helpers/fake-claude.js'
import { linkPackages } from './helpers/link-packages.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const bin = path.join(root, 'bin/dsnative.js')
const acme = path.join(root, 'test/fixtures/acme-ds')
const GOOD = `import { Panel, Action } from '@acme/ds'
export default function Screen() { return <Panel padding="m"><Panel.Body><Action tone="brand">Save</Action></Panel.Body></Panel> }`
const BAD = `import { Panel, Action } from '@acme/ds'
export default function Screen() { return <Panel padding="huge"><div><Action tone="brand">Save</Action></div></Panel> }`
const GAP = { missing: 'date picker component', kind: 'component', neededFor: 'check-in date', instead: 'left out' }

let dir, fake, replies

// Each test sets `replies`: a list of model answers given in order, or a function of the request.
before(async () => {
  dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-cmd-')))
  linkPackages(dir, acme)
  fake = await startFakeClaude((body, i) => (typeof replies === 'function' ? replies(body, i) : replies[i] ?? { error: { status: 500, type: 'api_error', message: 'no more replies in this test' } }))
  const ingest = await cli('ingest', acme)
  assert.equal(ingest.code, 0, ingest.stderr)
})
after(async () => {
  await fake?.close()
  fs.rmSync(dir, { recursive: true, force: true })
})

/** Runs the CLI in the project folder. Async, so the stand-in API in this process can answer. */
function cli(...args) {
  const env = typeof args.at(-1) === 'object' ? args.pop() : {}
  return new Promise(resolve => {
    execFile(process.execPath, [bin, ...args], { cwd: dir, env: { ...fake.env, ...env }, timeout: 90_000 }, (error, stdout, stderr) => {
      resolve({ code: error ? error.code ?? 1 : 0, stdout, stderr })
    })
  })
}
const fresh = () => { fake.requests.length = 0 }
const write = (name, text) => fs.writeFileSync(path.join(dir, name), text)
const read = name => fs.readFileSync(path.join(dir, name), 'utf8')
const lastUserText = body => body.messages.at(-1).content[0].text

test('validate: 0 when every file passes, 2 when any fails, with the rule and line', async () => {
  write('good.jsx', GOOD)
  write('bad.jsx', BAD)
  const ok = await cli('validate', 'good.jsx')
  assert.equal(ok.code, 0)
  assert.match(ok.stdout, /^PASS good\.jsx {2}\(0 errors, 0 warnings/)

  const mixed = await cli('validate', 'good.jsx', 'bad.jsx')
  assert.equal(mixed.code, 2)
  assert.match(mixed.stdout, /FAIL bad\.jsx {2}\(\d+ errors/)
  assert.match(mixed.stdout, /line 2: \[error\] raw-html: Raw HTML element <div>/)
  assert.match(mixed.stdout, /line 2: \[error\] invalid-prop-value: .*"huge"\. Allowed: "none"/)
})

test('validate --json: one entry per file, and still exit 2', async () => {
  const r = await cli('validate', 'good.jsx', 'bad.jsx', '--json', '--no-types')
  assert.equal(r.code, 2)
  const results = JSON.parse(r.stdout)
  assert.deepEqual(results.map(x => [x.file, x.ok]), [['good.jsx', true], ['bad.jsx', false]])
  assert.ok(results[1].violations.some(v => v.rule === 'raw-html' && v.line === 2))
})

test('validate: a missing catalog or file is exit 1 with a message, not a stack trace', async () => {
  const noCatalog = await cli('validate', 'good.jsx', '--catalog=missing.json')
  assert.equal(noCatalog.code, 1)
  assert.match(noCatalog.stderr, /^dsnative: No catalog at missing\.json\. Run: dsnative ingest/)
  const noFile = await cli('validate', 'nope.jsx')
  assert.equal(noFile.code, 1)
  assert.match(noFile.stderr, /^dsnative: .*nope\.jsx/)
  assert.doesNotMatch(noFile.stderr, /\n\s+at /)
})

test('generate: one request with the cached catalog prompt, then the screen is checked, rendered and saved', async () => {
  fresh()
  replies = [{ code: GOOD }]
  const r = await cli('generate', 'a', 'save', 'panel')
  assert.equal(r.code, 0, r.stdout + r.stderr)
  assert.match(r.stdout, /VALID after 1 attempt · status: complete/)
  assert.match(r.stdout, /Render: OK/)
  assert.match(r.stdout, /Tokens: 1000 in, 0 cached, 0 cache-write, 200 out · \$0\.008/)
  assert.match(r.stderr, /attempt 1: generating… rendering… ok/)

  assert.equal(fake.requests.length, 1)
  const { body } = fake.requests[0]
  assert.equal(body.model, 'claude-opus-5-5')
  assert.equal(body.stream, true)
  assert.deepEqual(body.output_config.effort, 'medium')
  assert.equal(body.output_config.format.type, 'json_schema')
  assert.deepEqual(body.system[0].cache_control, { type: 'ephemeral' })
  assert.match(body.system[0].text, /### <Panel> — import \{ Panel \} from "@acme\/ds"/)
  assert.match(lastUserText(body), /a save panel/)

  assert.equal(read('.dsnative/screens/a-save-panel.jsx'), GOOD + '\n')
  const saved = JSON.parse(read('.dsnative/screens/a-save-panel.json'))
  assert.equal(saved.description, 'a save panel')
  assert.equal(saved.render.ok, true)
})

test('generate: violations go back to the model, and the retry is kept when it passes', async () => {
  fresh()
  replies = [{ code: BAD }, { code: GOOD, status: 'partial', gaps: [GAP] }]
  const r = await cli('generate', 'a booking form', '--name=booking')
  assert.equal(r.code, 0, r.stdout + r.stderr)
  assert.match(r.stderr, /attempt 1: generating… \d+ errors\n.*attempt 2: generating… rendering… ok/)
  assert.match(r.stdout, /VALID after 2 attempts · status: partial/)
  assert.match(r.stdout, /Gaps \(not in the design system\):\n {2}- date picker component \[component\] for check-in date; instead: left out/)
  assert.equal(fake.requests.length, 2)
  const second = fake.requests[1].body
  assert.deepEqual(second.messages.map(m => m.role), ['user', 'assistant', 'user'])
  assert.match(lastUserText(second), /raw-html/)
  assert.ok(fs.existsSync(path.join(dir, '.dsnative/screens/booking.jsx')))
})

test('generate: still invalid when the retries run out is exit 2, with the code and its violations', async () => {
  fresh()
  replies = [{ code: BAD }, { code: BAD }]
  const r = await cli('generate', 'x', '--max-retries=1', '--name=still-bad')
  assert.equal(r.code, 2)
  assert.equal(fake.requests.length, 2)
  assert.match(r.stdout, /NOT VALID \(shown with its violations\) after 2 attempts/)
  assert.match(r.stdout, /\[error\] raw-html/)
  assert.equal(read('.dsnative/screens/still-bad.jsx'), BAD + '\n')
})

test('generate: --model, --effort and --tsx reach the request and the saved file', async () => {
  fresh()
  replies = [{ code: GOOD }]
  const r = await cli('generate', 'x', '--model', 'claude-sonnet-5-5', '--effort=high', '--tsx', '--name=typed', '--no-render')
  assert.equal(r.code, 0, r.stdout + r.stderr)
  const { body } = fake.requests[0]
  assert.equal(body.model, 'claude-sonnet-5-5')
  assert.equal(body.output_config.effort, 'high')
  assert.match(lastUserText(body), /TSX|TypeScript/)
  assert.ok(fs.existsSync(path.join(dir, '.dsnative/screens/typed.tsx')))
  assert.doesNotMatch(r.stdout, /Render:/)
})

test('generate --json: the whole result on stdout and nothing else', async () => {
  fresh()
  replies = [{ code: GOOD }]
  const r = await cli('generate', 'x', '--json', '--name=as-json')
  assert.equal(r.code, 0, r.stderr)
  const out = JSON.parse(r.stdout)
  assert.equal(out.ok, true)
  assert.equal(out.code, GOOD)
  assert.equal(out.attempts.length, 1)
  assert.equal(out.files.codePath, path.join(dir, '.dsnative/screens/as-json.jsx'))
})

test('generate: API errors and refusals end the run with the reason, without retrying', async () => {
  for (const [reply, message] of [
    [{ error: { status: 400, type: 'invalid_request_error', message: 'prompt is too long' } }, /ERROR: API error 400: .*prompt is too long/],
    [{ stop_reason: 'refusal' }, /ERROR: The model declined this request\./],
    [{ stop_reason: 'max_tokens' }, /ERROR: The model ran out of output tokens/],
  ]) {
    fresh()
    replies = [reply]
    const r = await cli('generate', 'x', '--name=failed')
    assert.equal(r.code, 2, r.stdout + r.stderr)
    assert.equal(fake.requests.length, 1)
    assert.match(r.stdout, message)
    assert.match(r.stdout, /NO CODE after 0 attempts/)
  }
})

test('generate: a setup problem is exit 1 before any request', async () => {
  fresh()
  replies = [{ code: GOOD }]
  const r = await cli('generate', 'x', { DSNATIVE_CHROMIUM_PATH: path.join(dir, 'no-chromium') })
  assert.equal(r.code, 1)
  assert.match(r.stderr, /^dsnative: Headless Chromium is not installed/)
  assert.equal(fake.requests.length, 0)
})

test('eval: grades every case, writes results.json and report.md, and runs only the cases asked for', async () => {
  write('cases.json', JSON.stringify({
    cases: [
      { id: 'save', kind: 'build', prompt: 'a save panel' },
      { id: 'booking', kind: 'gap', prompt: 'a booking form with a date picker', expectGap: ['date picker'] },
      { id: 'skipped', kind: 'build', prompt: 'not run' },
    ],
  }))
  fresh()
  replies = body => (/date picker/.test(body.messages[0].content[0].text) ? { code: GOOD, status: 'partial', gaps: [GAP] } : { code: GOOD })
  const r = await cli('eval', 'cases.json', '--only=save,booking', '--concurrency=2')
  assert.equal(r.code, 0, r.stdout + r.stderr)
  assert.equal(fake.requests.length, 2)
  assert.match(r.stdout, /Running 2 cases → \.dsnative\/eval\/[\dT-]+/)
  assert.match(r.stdout, /save: valid after 1, render ok/)
  assert.match(r.stdout, /booking: valid after 1, render ok, gap named/)
  assert.match(r.stdout, /PASSED: 2 of 2 cases\n/)

  const evalDir = path.join(dir, r.stdout.match(/→ (\S+)/)[1])
  const { summary, results } = JSON.parse(fs.readFileSync(path.join(evalDir, 'results.json'), 'utf8'))
  assert.deepEqual(results.map(x => x.id), ['save', 'booking'])
  assert.equal(summary.complianceAfterRetries.count, 2)
  assert.deepEqual(summary.gapCases, { correct: 1, reported: 1, of: 1 })
  assert.match(fs.readFileSync(path.join(evalDir, 'report.md'), 'utf8'), /\| booking \| gap \| yes \| yes \| 1 \(0\) \| yes \| 0 \| yes \| partial \|/)
})

test('eval --baseline: one attempt per case, without the catalog in the prompt', async () => {
  fresh()
  replies = () => ({ code: BAD })
  const r = await cli('eval', 'cases.json', '--only=save', '--baseline')
  // The baseline's answer isn't compliant, so the run didn't pass.
  assert.equal(r.code, 2, r.stdout + r.stderr)
  assert.match(r.stdout, /NOT PASSED: 0 of 1 cases/)
  assert.equal(fake.requests.length, 1)
  assert.doesNotMatch(fake.requests[0].body.system[0].text, /### <Panel>/)
  assert.match(r.stdout, /save: NOT VALID after 1/)
  assert.match(r.stdout, /"baseline": true/)
})

test('eval --max-cost: starts no case once the run has cost that much, and says which did not run', async () => {
  fresh()
  replies = () => ({ code: GOOD })
  // Each fake call costs $0.008: the first two cases fit under $0.01, the third doesn't start.
  const r = await cli('eval', 'cases.json', '--max-cost=0.01', '--concurrency=1')
  // Not every case ran (and the gap case, answered without its gap, didn't pass).
  assert.equal(r.code, 2, r.stdout + r.stderr)
  assert.match(r.stdout, /NOT PASSED: 1 of 3 cases/)
  assert.equal(fake.requests.length, 2)
  assert.match(r.stdout, /Spending cap of \$0\.01 reached at \$0\.02/)
  assert.match(r.stdout, /Incomplete: 2 of 3 cases ran before the spending cap\. Not run: skipped/)
  const evalDir = path.join(dir, r.stdout.match(/→ (\S+)/)[1])
  const { summary } = JSON.parse(fs.readFileSync(path.join(evalDir, 'results.json'), 'utf8'))
  assert.deepEqual([summary.complete, summary.stoppedBy, summary.notRun], [false, 'budget', ['skipped']])
})

test('eval: a case file with mistakes stops before any model call, listing each one', async () => {
  write('broken.json', JSON.stringify({ designSytem: '@acme/ds', cases: [
    { id: 'ok', kind: 'build', prompt: 'a panel' },
    { id: '../escape', kind: 'build', prompt: 'x' },
    { id: 'ok', kind: 'gap', prompt: 'a calendar' },
    { id: 'p', kind: 'bulid', promt: 'x' },
  ] }))
  fresh()
  const r = await cli('eval', 'broken.json')
  assert.equal(r.code, 1)
  assert.equal(fake.requests.length, 0)
  assert.match(r.stderr, /^dsnative: broken\.json has 7 problems:/)
  assert.match(r.stderr, /unknown key "designSytem" \(did you mean "designSystem"\?\)/)
  assert.match(r.stderr, /Case "\.\.\/escape": "id" may hold only letters, digits, dots, dashes and underscores/)
  assert.match(r.stderr, /Case "ok": another case has the same id/)
  assert.match(r.stderr, /Case "ok": a gap case needs "expectGap"/)
  assert.match(r.stderr, /Case "p": unknown key "promt" \(did you mean "prompt"\?\)/)
  assert.match(r.stderr, /Case "p": "kind" must be "build" .* not "bulid"/)
  assert.match(r.stderr, /Case "p": "prompt" must be the screen's description/)
})
