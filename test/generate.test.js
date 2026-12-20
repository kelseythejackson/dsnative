// Generation loop with a stand-in model (no API calls): retries, feedback, gap reports and
// the never-silent failure path.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { detectConfig } from '../src/config.js'
import { buildCatalog } from '../src/ingest/index.js'
import { createValidator } from '../src/validate/index.js'
import { generateScreen, accessibilityWarnings } from '../src/generate/index.js'
import { buildSystemPrompt } from '../src/adapters/react/prompt.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
let catalog, validator

before(async () => {
  catalog = await buildCatalog(detectConfig('test/fixtures/acme-ds', root).config, { projectRoot: root })
  validator = createValidator({ catalog, projectRoot: root })
})
after(() => validator.dispose())

const reply = (out, usage = {}) => ({
  stop_reason: 'end_turn',
  content: [{ type: 'text', text: JSON.stringify({ status: 'complete', gaps: [], notes: '', ...out }) }],
  usage: { input_tokens: 100, output_tokens: 50, cache_read_input_tokens: 0, cache_creation_input_tokens: 0, ...usage },
})
const scripted = replies => {
  const calls = []
  const fn = async params => { calls.push(structuredClone(params.messages)); return replies[calls.length - 1] }
  fn.calls = calls
  return fn
}

const GOOD = `import { Panel, Action } from '@acme/ds'
export default function Screen() { return <Panel padding="m"><Panel.Body><Action tone="brand">Save</Action></Panel.Body></Panel> }`
const BAD = `import { Panel, Action } from '@acme/ds'
export default function Screen() { return <Panel padding="huge"><div><Action tone="danger">Save</Action></div></Panel> }`

test('system prompt lists catalog components and the policy', () => {
  const s = buildSystemPrompt(catalog)
  assert.match(s, /### <Panel> — import \{ Panel \} from "@acme\/ds"/)
  assert.match(s, /#### <Panel\.Header> \[must be inside <Panel>\]/)
  assert.match(s, /tone\?: "neutral" \| "brand" \| "critical" \| "positive"/)
  assert.doesNotMatch(s, /### <Box>/) // deprecated
  assert.doesNotMatch(s, /### <ThemeProvider>/) // provider
  assert.match(s, /\[experimental\]/)
  assert.match(s, /never use className, style, sx/)
})

test('passes on the first attempt', async () => {
  const call = scripted([reply({ code: GOOD })])
  const r = await generateScreen({ description: 'a save panel', catalog, validator, callModel: call })
  assert.equal(r.ok, true)
  assert.equal(r.firstAttemptOk, true)
  assert.equal(r.attempts.length, 1)
  assert.ok(r.costUsd > 0)
})

test('feeds violations back and passes on retry', async () => {
  const call = scripted([reply({ code: BAD }), reply({ code: GOOD })])
  const r = await generateScreen({ description: 'a save panel', catalog, validator, callModel: call })
  assert.equal(r.ok, true)
  assert.equal(r.firstAttemptOk, false)
  assert.equal(r.attempts.length, 2)
  const feedback = call.calls[1].at(-1).content[0].text
  assert.match(feedback, /raw-html/)
  assert.match(feedback, /"critical"/) // the allowed values travel with the error
  assert.equal(call.calls[1].length, 3) // user, assistant (kept whole), user feedback
})

test('never fails silently: returns the last code with its violations', async () => {
  const call = scripted([reply({ code: BAD }), reply({ code: BAD }), reply({ code: BAD })])
  const r = await generateScreen({ description: 'x', catalog, validator, callModel: call, maxRetries: 2 })
  assert.equal(r.ok, false)
  assert.equal(r.attempts.length, 3)
  assert.equal(r.code, BAD)
  assert.ok(r.violations.some(v => v.rule === 'raw-html'))
})

test('gap reports pass through', async () => {
  const gaps = [{ missing: 'date picker component', kind: 'component', neededFor: 'check-in date', instead: 'left out' }]
  const call = scripted([reply({ code: GOOD, status: 'partial', gaps })])
  const r = await generateScreen({ description: 'booking', catalog, validator, callModel: call })
  assert.equal(r.status, 'partial')
  assert.deepEqual(r.gaps, gaps)
})

test('an unsupported request with no code is a gap report, not a failure', async () => {
  const call = scripted([reply({ code: '', status: 'unsupported', gaps: [{ missing: '3D globe', kind: 'component', neededFor: 'map', instead: 'nothing' }] })])
  const r = await generateScreen({ description: 'a spinning 3D globe', catalog, validator, callModel: call })
  assert.equal(r.ok, true)
  assert.equal(r.status, 'unsupported')
})

test('model errors are reported', async () => {
  const call = async () => ({ stop_reason: 'max_tokens', content: [], usage: {} })
  const r = await generateScreen({ description: 'x', catalog, validator, callModel: call })
  assert.equal(r.ok, false)
  assert.match(r.error, /output tokens/)
})

test('render problems feed the loop; a worse retry never replaces compliant code', async () => {
  let n = 0
  const renderCheck = async () => (++n === 1 ? { errors: [], warnings: [{ message: 'In HTML, <div> cannot be a descendant of <p>.' }] } : { errors: [], warnings: [] })
  const call = scripted([reply({ code: GOOD }), reply({ code: BAD })])
  const r = await generateScreen({ description: 'x', catalog, validator, callModel: call, renderCheck, maxRetries: 1 })
  assert.match(call.calls[1].at(-1).content[0].text, /cannot be a descendant/)
  assert.equal(r.ok, true)
  assert.equal(r.code, GOOD)
  assert.equal(r.chosenAttempt, 1)
})

test('a render crash is an error', async () => {
  const renderCheck = async () => ({ errors: [{ message: 'items is undefined' }], warnings: [] })
  const call = scripted([reply({ code: GOOD })])
  const r = await generateScreen({ description: 'x', catalog, validator, callModel: call, renderCheck, maxRetries: 0 })
  assert.equal(r.ok, false)
  assert.ok(r.violations.some(v => v.rule === 'render-error'))
})

test('info notes never trigger a retry', async () => {
  const renderCheck = async () => ({ errors: [], warnings: [] })
  const info = { ...validator, validate: code => { const r = validator.validate(code); return { ...r, violations: [...r.violations, { rule: 'usually-set-prop', severity: 'info', message: 'note', line: 1 }] } } }
  const call = scripted([reply({ code: GOOD }), reply({ code: GOOD })])
  const r = await generateScreen({ description: 'x', catalog, validator: info, callModel: call, renderCheck, maxRetries: 2 })
  assert.equal(r.attempts.length, 1)
})

// A render result with axe findings: `critical` and `serious` are lists of axe rule ids.
const a11yRender = ({ critical = [], serious = [], inShadowDom = 0 } = {}) => ({
  errors: [], warnings: [],
  accessibility: { ms: 1, violations: [
    ...critical.map(rule => ({ rule, impact: 'critical', help: `Help for ${rule}`, nodes: 1, inShadowDom, targets: ['button'], summary: 'Fix any of the following: no name' })),
    ...serious.map(rule => ({ rule, impact: 'serious', help: `Help for ${rule}`, nodes: 1, inShadowDom: 0, targets: ['a'], summary: '' })),
  ] },
})
const GOOD_NAMED = GOOD.replace('>Save<', '>Save changes<')

test('a critical accessibility finding earns a retry, and the fixed answer is kept', async () => {
  let n = 0
  const renderCheck = async () => (++n === 1 ? a11yRender({ critical: ['button-name'] }) : a11yRender())
  const call = scripted([reply({ code: GOOD }), reply({ code: GOOD_NAMED })])
  const r = await generateScreen({ description: 'x', catalog, validator, callModel: call, renderCheck, maxRetries: 3 })
  assert.equal(call.calls.length, 2)
  const feedback = call.calls[1].at(-1).content[0].text
  assert.match(feedback, /critical accessibility ones \(WCAG A\/AA, found by axe-core\)/)
  assert.match(feedback, /accessibility: Help for button-name \(axe button-name, critical, WCAG A\/AA\) on 1 element: button\. Fix any of the following: no name/)
  assert.doesNotMatch(feedback, /leaves out props/)
  assert.equal(r.ok, true)
  assert.equal(r.code, GOOD_NAMED)
  assert.equal(r.chosenAttempt, 2)
  assert.equal(r.attempts[0].warnings, 1)
})

test('each critical accessibility rule is sent back once: a finding that stays ends the retries', async () => {
  const renderCheck = async () => a11yRender({ critical: ['button-name'] })
  const call = scripted([reply({ code: GOOD }), reply({ code: GOOD_NAMED }), reply({ code: GOOD })])
  const r = await generateScreen({ description: 'x', catalog, validator, callModel: call, renderCheck, maxRetries: 3 })
  assert.equal(call.calls.length, 2)
  assert.equal(r.ok, true)
  assert.deepEqual(r.violations.map(v => v.rule), ['accessibility'])
})

test('serious findings, and critical ones inside a component\'s shadow root, are reported but not sent back', async () => {
  for (const found of [{ serious: ['target-size'] }, { critical: ['button-name'], inShadowDom: 1 }]) {
    const call = scripted([reply({ code: GOOD })])
    const r = await generateScreen({ description: 'x', catalog, validator, callModel: call, renderCheck: async () => a11yRender(found), maxRetries: 3 })
    assert.equal(call.calls.length, 1, JSON.stringify(found))
    assert.equal(r.ok, true)
    assert.equal(r.render.accessibility.violations.length, 1)
  }
  assert.deepEqual(accessibilityWarnings(null), [])
  assert.deepEqual(accessibilityWarnings(a11yRender({ critical: ['image-alt', 'label'], serious: ['color-contrast'] }).accessibility).map(w => w.axeRule), ['image-alt', 'label'])
})
