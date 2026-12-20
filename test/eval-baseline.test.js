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
