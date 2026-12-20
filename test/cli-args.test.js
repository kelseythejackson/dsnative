// The command line: values, typos and out-of-range numbers are settled before anything runs.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { parseCommandLine, helpText } from '../src/cli/args.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const parse = (...argv) => parseCommandLine(argv)
const rejects = (argv, message) => assert.throws(() => parseCommandLine(argv), { name: 'UsageError', message }, argv.join(' '))

test('a value follows a space or an equals sign, and never leaks into the arguments', () => {
  for (const argv of [['--port', '4555'], ['--port=4555']]) {
    const r = parse('studio', ...argv)
    assert.equal(r.flags.port, 4555)
    assert.deepEqual(r.positional, [])
  }
  const g = parse('generate', 'a billing page', '--model', 'some-model', '--tsx')
  assert.deepEqual(g.positional, ['a billing page'])
  assert.equal(g.flags.model, 'some-model')
  assert.equal(g.flags.tsx, true)
})

test('flags may come before the command; defaults fill in; unquoted descriptions stay whole', () => {
  const r = parse('--out', 'work', 'generate', 'a', 'billing', 'page')
  assert.equal(r.command, 'generate')
  assert.equal(r.flags.out, 'work')
  assert.deepEqual(r.positional, ['a', 'billing', 'page'])
  assert.equal(r.flags['max-retries'], 3)
  assert.equal(r.flags.effort, 'medium')
  assert.equal(parse('generate', 'x', '--max-retries=0').flags['max-retries'], 0)
})

test('unknown flags and commands are refused, with a suggestion', () => {
  rejects(['generate', 'x', '--max-retry=1'], /Unknown option --max-retry\. Did you mean --max-retries\?/)
  rejects(['generate', 'x', '--zzzzzzzz'], /Unknown option --zzzzzzzz\. Run: dsnative generate --help/)
  rejects(['validate', 'a.jsx', '--port=1'], /--port is not an option of "dsnative validate"/)
  rejects(['genrate', 'x'], /Unknown command "genrate"\. Did you mean generate\?/)
  rejects(['constructor'], /Unknown command/)
})

test('bad values are refused', () => {
  for (const v of ['abc', '0', '-1', '1.5', '99', '']) rejects(['eval', 'c.json', `--concurrency=${v}`], /--concurrency/)
  rejects(['studio', '--port=70000'], /from 0 to 65535/)
  rejects(['generate', 'x', '--effort=hgih'], /--effort must be one of low, medium/)
  rejects(['generate', 'x', '--model'], /--model needs a value/)
  rejects(['generate', 'x', '--model', '--tsx'], /--model needs a value/)
  rejects(['generate', 'x', '--tsx=false'], /--tsx takes no value/)
})

test('missing and extra arguments are refused', () => {
  rejects(['generate'], /Usage: dsnative generate/)
  rejects(['generate', ' '], /Usage: dsnative generate/)
  rejects(['run', 'pkg'], /Usage: dsnative run/)
  rejects(['studio', 'pkg', 'extra'], /Unexpected argument "extra"/)
})

test('help covers every command without needing its arguments', () => {
  for (const cmd of ['init', 'ingest', 'validate', 'generate', 'eval', 'gallery', 'run', 'studio']) {
    assert.match(helpText(null), new RegExp(`^  ${cmd} `, 'm'))
    assert.equal(parse(cmd, '--help').flags.help, true)
    assert.match(helpText(cmd), new RegExp(`Usage: dsnative ${cmd}`))
  }
  assert.equal(parse('help', 'eval').command, 'eval')
})

test('the executable: exit codes, streams, and no work after a mistake', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-args-'))
  const cli = (...argv) => spawnSync(process.execPath, [path.join(root, 'bin/dsnative.js'), ...argv], { cwd: dir, encoding: 'utf8' })
  try {
    const version = cli('--version')
    assert.equal(version.status, 0)
    assert.equal(version.stdout.trim(), JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version)
    for (const argv of [[], ['--help'], ['eval', '-h']]) {
      const r = cli(...argv)
      assert.equal(r.status, 0)
      assert.match(r.stdout, /Usage: dsnative/)
    }
    const typo = cli('ingest', path.join(root, 'test/fixtures/acme-ds'), '--forse')
    assert.equal(typo.status, 1)
    assert.equal(typo.stdout, '')
    assert.match(typo.stderr, /^dsnative: Unknown option --forse\. Did you mean --force\?/)
    assert.deepEqual(fs.readdirSync(dir), [])

    fs.writeFileSync(path.join(dir, 'cases.json'), JSON.stringify({ cases: [{ id: 'billing', kind: 'build', prompt: 'x' }] }))
    const only = cli('eval', 'cases.json', '--only=biling')
    assert.equal(only.status, 1)
    assert.match(only.stderr, /no such case: biling\. Cases: billing/)
  } finally { fs.rmSync(dir, { recursive: true, force: true }) }
})
