// The eval's baseline mode: same rules, no catalog, one attempt, same validator.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { detectConfig } from '../src/config.js'
import { buildCatalog } from '../src/ingest/index.js'
import { runEval } from '../src/eval.js'
import { linkPackages } from './helpers/link-packages.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

test('baseline runs get the rules without the catalog, and no retry', async () => {
  const catalog = await buildCatalog(detectConfig('test/fixtures/acme-ds', root).config, { projectRoot: root })
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-baseline-'))
  linkPackages(outDir, path.join(root, 'test/fixtures/acme-ds'))
  const systems = []
  const callModel = async ({ system }) => {
    systems.push(system)
    return {
      stop_reason: 'end_turn',
      content: [{ type: 'text', text: JSON.stringify({ status: 'complete', gaps: [], notes: '', code: `import { Panel } from '@acme/ds'\nexport default function Screen() { return <Panel padding="huge" /> }` }) }],
      usage: { input_tokens: 10, output_tokens: 10 },
    }
  }
  try {
    const { summary, results } = await runEval({ cases: [{ id: 'a', kind: 'build', prompt: 'a panel' }], catalog, projectRoot: outDir, outDir, baseline: true, maxRetries: 3, callModel })
    assert.equal(systems.length, 1)
    assert.match(systems[0], /"@acme\/ds"/)
    assert.match(systems[0], /never use className, style, sx/)
    assert.doesNotMatch(systems[0], /## Components|<Panel>|tone/)
    assert.equal(summary.baseline, true)
    assert.equal(summary.complianceAfterRetries.count, 0)
    assert.equal(results[0].attempts, 1)
    assert.match(fs.readFileSync(path.join(outDir, 'report.md'), 'utf8'), /baseline: no catalog/)
  } finally { fs.rmSync(outDir, { recursive: true, force: true }) }
})

test('baseline for a web component library: the same rules and output, no elements or classes', async () => {
  const { buildCatalog: build } = await import('../src/ingest/index.js')
  const { detectConfig: detect } = await import('../src/config.js')
  const { buildSystemPrompt, buildBaselinePrompt } = await import('../src/adapters/html/prompt.js')
  const wc = await build(detect('test/fixtures/wc-ds', root).config, { projectRoot: root })
  const real = buildSystemPrompt(wc)
  const base = buildBaselinePrompt(wc)
  assert.match(base, /uses only the @acme\/wc web components \(version 1\.2\.0\), whose elements are named x-\*/)
  assert.match(base, /<x-element><\/x-element>, never self-closed/)
  assert.doesNotMatch(base, /x-button/)
  assert.match(base, /The class attribute takes only the library's utility classes\./)
  // The real prompt's catalog sections are left out.
  for (const section of ['## Elements', '## Utility classes']) {
    assert.ok(real.includes(section), section)
    assert.ok(!base.includes(section), section)
  }
  assert.doesNotMatch(base, /x-stack|x-gap--|Example \(from the library/)
  // Both state the same rules about native elements and escape hatches.
  const nativeRule = real.match(/- Native HTML elements allowed: [^\n]+/)[0]
  assert.ok(base.includes(nativeRule))
})
