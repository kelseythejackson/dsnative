// Eval case files are checked before a run: the shipped sets pass, and mistakes are named.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkCases } from '../src/eval-cases.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

test('the eval sets in evals/ are sound', () => {
  const files = fs.readdirSync(path.join(root, 'evals')).filter(f => f.endsWith('.json'))
  assert.ok(files.length >= 4)
  for (const f of files) assert.deepEqual(checkCases(JSON.parse(fs.readFileSync(path.join(root, 'evals', f), 'utf8'))), [], f)
})

test('a case file must hold a list of cases', () => {
  assert.deepEqual(checkCases([]), ['It must hold a JSON object with a "cases" list.'])
  assert.match(checkCases({}).join('\n'), /"cases" must be a list of cases/)
  assert.deepEqual(checkCases({ cases: [] }), ['"cases" is empty.'])
  assert.deepEqual(checkCases({ cases: ['a sign-in form'] }), ['Case 1 must be an object with "id", "kind" and "prompt".'])
})

test('ids name files, so they stay plain and unique (case-insensitively)', () => {
  const ids = ['a/b', '..', '.hidden', 'has space', 'x'.repeat(81)]
  for (const id of ids) assert.match(checkCases({ cases: [{ id, kind: 'build', prompt: 'p' }] }).join('\n'), /"id" may hold only/, id)
  assert.match(checkCases({ cases: [{ id: 'Sign-In', kind: 'build', prompt: 'p' }, { id: 'sign-in', kind: 'build', prompt: 'q' }] }).join('\n'), /Case "sign-in": another case has the same id/)
  assert.deepEqual(checkCases({ cases: [{ id: 'v2.sign_in-1', kind: 'build', prompt: 'p' }] }), [])
})

test('expectGap belongs to gap cases, as a list of words', () => {
  assert.match(checkCases({ cases: [{ id: 'g', kind: 'gap', prompt: 'p', expectGap: 'date picker' }] }).join('\n'), /a gap case needs "expectGap"/)
  assert.match(checkCases({ cases: [{ id: 'b', kind: 'build', prompt: 'p', expectGap: ['x'] }] }).join('\n'), /"expectGap" applies only to gap cases/)
  assert.deepEqual(checkCases({ designSystem: '@acme/ds', note: 'n', cases: [{ id: 'g', kind: 'gap', prompt: 'p', expectGap: ['date picker'], note: 'why' }] }), [])
})
