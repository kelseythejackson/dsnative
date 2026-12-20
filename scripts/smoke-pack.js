#!/usr/bin/env node
// Installs dsnative the way a user would, from the packed tarball into an empty project, and
// runs its commands there. Catches what the test suite can't see from the repo: a file left out
// of the package, a dependency only the repo has, or a path that only works from the checkout.
//   node scripts/smoke-pack.js [--keep]
// Needs network access, for npm and the headless Chromium build the installed playwright-core
// uses (downloaded into the temporary folder, so nothing else on the machine changes). The model is a local stand-in: nothing is sent to the Claude API.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import assert from 'node:assert/strict'
import { execFile, execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { startFakeClaude } from '../test/helpers/fake-claude.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const keep = process.argv.includes('--keep')
const win = process.platform === 'win32'
const step = m => console.log(`\n▸ ${m}`)
// npm is a .cmd script on Windows, which only runs through a shell.
const npm = (args, cwd) => execFileSync(win ? 'npm.cmd' : 'npm', args, { cwd, encoding: 'utf8', shell: win, stdio: ['ignore', 'pipe', 'inherit'] })
const installed = name => JSON.parse(fs.readFileSync(path.join(root, 'node_modules', name, 'package.json'), 'utf8')).version

const GOOD = `import { Panel, Action } from '@acme/ds'
export default function Screen() { return <Panel padding="m"><Panel.Body><Action tone="brand">Save</Action></Panel.Body></Panel> }
`

const work = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'dsnative-smoke-')))
const project = path.join(work, 'app')
const browserEnv = { ...process.env, PLAYWRIGHT_BROWSERS_PATH: path.join(work, 'browsers') }
let fake
try {
  step('Packing')
  // npm 10 and 11 print a list; npm 12 an object keyed by package name.
  const report = JSON.parse(npm(['pack', '--json', '--pack-destination', work], root))
  const packed = Array.isArray(report) ? report[0] : report[pkg.name]
  const files = packed.files.map(f => f.path)
  for (const f of ['bin/dsnative.js', 'src/cli/args.js', 'src/studio/ui.html', 'src/gallery/page.html', 'README.md', 'LICENSE']) assert.ok(files.includes(f), `${f} is not in the package`)
  const stray = files.filter(f => !/^(bin|src)\/|^(README\.md|LICENSE|package\.json)$/.test(f))
  assert.deepEqual(stray, [], 'files outside bin/ and src/ are in the package')
  console.log(`  ${packed.filename}: ${files.length} files, ${(packed.size / 1024).toFixed(0)} kB`)

  step('Installing it into an empty project, with React and two small design systems')
  fs.mkdirSync(project)
  fs.writeFileSync(path.join(project, 'package.json'), JSON.stringify({ name: 'smoke-app', private: true, type: 'module' }, null, 2))
  for (const ds of ['acme-ds', 'wc-ds']) fs.cpSync(path.join(root, 'test/fixtures', ds), path.join(project, 'design-systems', ds), { recursive: true })
  // The same React the repo tests with, so a failure here is about the package, not a new React.
  npm(['install', '--no-audit', '--no-fund', path.join(work, packed.filename),
    `react@${installed('react')}`, `react-dom@${installed('react-dom')}`, `@types/react@${installed('@types/react')}`,
    './design-systems/acme-ds', './design-systems/wc-ds'], project)

  // The README's next step. The project may get a newer playwright-core than the repo has, with
  // a Chromium build of its own. It goes in a folder of its own: installing into the shared one
  // lets Playwright delete builds it thinks are unused, such as the one the repo's tests need.
  step('Installing headless Chromium, as the README says')
  execFileSync(win ? 'npx.cmd' : 'npx', ['playwright-core', 'install', 'chromium-headless-shell'], { cwd: project, shell: win, stdio: 'inherit', env: browserEnv })

  fake = await startFakeClaude(() => ({ code: GOOD }))
  const cli = (...args) => new Promise(resolve => {
    // The installed bin, as `npx dsnative` would find it.
    const binPath = path.join(project, 'node_modules', 'dsnative', 'bin', 'dsnative.js')
    execFile(process.execPath, [binPath, ...args], { cwd: project, env: { ...fake.env, PLAYWRIGHT_BROWSERS_PATH: browserEnv.PLAYWRIGHT_BROWSERS_PATH }, timeout: 120_000 }, (error, stdout, stderr) => resolve({ code: error ? error.code ?? 1 : 0, stdout, stderr }))
  })
  const expect = async (args, code, pattern) => {
    const r = await cli(...args)
    const out = r.stdout + r.stderr
    assert.equal(r.code, code, `dsnative ${args.join(' ')} exited ${r.code}, expected ${code}:\n${out}`)
    if (pattern) assert.match(out, pattern, `dsnative ${args.join(' ')}`)
    console.log(`  ok  dsnative ${args.join(' ')}`)
    return r
  }

  step('Running the installed CLI')
  await expect(['--version'], 0, new RegExp(`^${pkg.version.replace(/\./g, '\\.')}\\n$`))
  await expect(['--help'], 0, /Usage: dsnative <command>/)
  await expect(['ingest', '@acme/ds'], 0, /Catalog: \d+ usable components/)
  fs.writeFileSync(path.join(project, 'good.jsx'), GOOD)
  fs.writeFileSync(path.join(project, 'bad.jsx'), GOOD.replace('<Panel.Body>', '<div>').replace('</Panel.Body>', '</div>'))
  await expect(['validate', 'good.jsx'], 0, /PASS good\.jsx/)
  await expect(['validate', 'bad.jsx'], 2, /raw-html/)
  // Bundles with the project's React and renders in headless Chromium: the packaged path end to end.
  await expect(['generate', 'a save panel', '--name=save'], 0, /VALID after 1 attempt[^]*Render: OK/)
  assert.equal(fake.requests.length, 1)
  assert.ok(fs.existsSync(path.join(project, '.dsnative/screens/save.jsx')))

  step('A web component library in the same project')
  await expect(['ingest', '@acme/wc', '--out=.dsnative-wc', '--config=wc.config.json'], 0, /Catalog: \d+ usable components/)
  fs.writeFileSync(path.join(project, 'screen.html'), '<section class="x-stack"><x-button variant="primary">Go</x-button></section>\n')
  await expect(['validate', 'screen.html', '--out=.dsnative-wc', '--config=wc.config.json'], 0, /PASS screen\.html/)

  console.log('\nThe packed package installs and runs.')
} finally {
  await fake?.close()
  if (keep) console.log(`\nKept ${work}`)
  else fs.rmSync(work, { recursive: true, force: true })
}
