#!/usr/bin/env node
// dsnative CLI
//   dsnative init <target>              write dsnative.config.json with auto-detected settings
//   dsnative ingest [<target>]          build .dsnative/catalog.json (+ catalog.html report)
//   dsnative validate <file...>         check generated screens against the catalog
//                                    (--json, --no-types, --catalog=path)
//   dsnative generate "<description>"   generate, validate and render-check a screen
//                                    (--tsx, --name=x, --max-retries=3, --effort=medium,
//                                     --model=id, --no-render, --json)
//   dsnative eval <cases.json>          run an eval set (--only=id,id, --concurrency=3;
//                                    --baseline: no catalog, one attempt, for comparison)
//   dsnative gallery <eval-folder...>   a static site of eval results: rendered screens, code,
//                                    attempts and gaps (--to=gallery)
//   dsnative run <target> "<desc>"      one command: build/refresh the catalog, generate,
//                                    validate, render, then open the result in the studio
//                                    (--no-studio to only print, --no-open, --port=4400)
//   dsnative studio [<target>]          local web UI: generate, preview, code, issues, gaps, evals
//                                    (--port=4400, --no-open)
import fs from 'node:fs'
import path from 'node:path'
import { detectConfig, loadConfig } from '../src/config.js'
import { buildCatalog, writeCatalog } from '../src/ingest/index.js'
import { writeCatalogReport } from '../src/report/catalog-report.js'
import { createValidator, formatViolations } from '../src/validate/index.js'
import { adapterForCatalog } from '../src/adapters/index.js'
import { createPipeline, loadCatalog, slugify, writeResult } from '../src/pipeline.js'
import { ensureWorkspace, sameTarget, writeDetectedConfig } from '../src/workspace.js'
import { workspaceDir, configFile } from '../src/names.js'

const args = process.argv.slice(2)
const cmd = args[0]
const flags = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => { const [k, v] = a.slice(2).split('='); return [k, v ?? true] }))
const positional = args.slice(1).filter(a => !a.startsWith('--'))
const cwd = process.cwd()
const outDir = flags.out ? path.resolve(cwd, flags.out) : workspaceDir(cwd)
const configPath = flags.config ? path.resolve(cwd, flags.config) : configFile(cwd)

function getConfig(target) {
  if (target) {
    const { raw, notes } = detectConfig(target, cwd)
    for (const n of notes) console.log(`  · ${n}`)
    const previous = fs.existsSync(configPath) ? JSON.parse(fs.readFileSync(configPath, 'utf8')) : null
    const projectRoot = path.dirname(configPath)
    // An existing config is kept for the same target; another target means another design
    // system, so its settings are detected afresh (the old file is kept as .bak).
    if (!previous || flags.force || !sameTarget(previous.target, raw.target, projectRoot)) {
      const written = writeDetectedConfig({ configPath, detected: { raw }, previous, projectRoot })
      console.log(`  · Wrote ${path.relative(cwd, configPath)} (edit it to adjust detection)${written.replaced ? `. It was for ${written.replaced}; the old one is in ${path.basename(configPath)}.bak` : ''}`)
      return loadConfig(configPath)
    }
    console.log(`  · Using existing ${path.relative(cwd, configPath)} (pass --force to re-detect)`)
  }
  if (!fs.existsSync(configPath)) throw new Error('No dsnative.config.json. Run: dsnative init <package-or-path>')
  return loadConfig(configPath)
}

async function main() {
  if (cmd === 'init') {
    if (!positional[0]) throw new Error('Usage: dsnative init <package-or-path>')
    flags.force = true
    getConfig(positional[0])
    return
  }
  if (cmd === 'ingest') {
    const config = getConfig(positional[0])
    const catalog = await buildCatalog(config, { projectRoot: config.baseDir, log: m => console.log(`  · ${m}`) })
    const catalogPath = path.join(outDir, 'catalog.json')
    writeCatalog(catalog, catalogPath)
    const reportPath = path.join(outDir, 'catalog.html')
    writeCatalogReport(catalog, reportPath)
    const q = catalog.quality
    console.log(`\nCatalog: ${q.allowedComponents} usable components (${q.components} found), ${q.propsTotal} props, ${q.tokens} tokens`)
    const missing = (q.runtime?.undefined || []).filter(t => catalog.components[t]?.allowed)
    if (missing.length) console.log(`\nWarning: the design system's script never defines ${missing.map(t => `<${t}>`).join(', ')}. Screens using ${missing.length === 1 ? 'it' : 'them'} render unknown elements. Rebuild the library, then re-ingest.`)
    console.log(`  ${path.relative(cwd, catalogPath)}\n  ${path.relative(cwd, reportPath)}`)
    return
  }
  if (cmd === 'validate') {
    if (!positional.length) throw new Error('Usage: dsnative validate <file...> [--json] [--no-types]')
    const catalogPath = path.resolve(cwd, flags.catalog || path.join(outDir, 'catalog.json'))
    if (!fs.existsSync(catalogPath)) throw new Error(`No catalog at ${path.relative(cwd, catalogPath)}. Run: dsnative ingest <package-or-path>`)
    const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
    const projectRoot = fs.existsSync(configPath) ? path.dirname(configPath) : cwd
    // Policy edits in dsnative.config.json apply without re-ingesting.
    const policy = fs.existsSync(configPath) ? JSON.parse(fs.readFileSync(configPath, 'utf8')) : {}
    const validator = createValidator({ catalog, projectRoot, typecheck: !flags['no-types'], policy })
    const adapter = adapterForCatalog(catalog)
    const langOf = file => { const ext = path.extname(file).slice(1); return adapter.langs.includes(ext) ? ext : adapter.defaultLang }
    const results = []
    for (const file of positional) {
      const r = validator.validate(fs.readFileSync(path.resolve(cwd, file), 'utf8'), { lang: langOf(file) })
      results.push({ file, ...r })
      if (!flags.json) {
        console.log(`${r.ok ? 'PASS' : 'FAIL'} ${file}  (${r.errors} errors, ${r.warnings} warnings, ${r.ms} ms)`)
        const text = formatViolations(r.violations, { includeInfo: !!flags.verbose })
        if (text) console.log(text.replace(/^/gm, '  '))
      }
    }
    validator.dispose()
    if (flags.json) console.log(JSON.stringify(results, null, 2))
    process.exit(results.every(r => r.ok) ? 0 : 2)
  }
  if (cmd === 'generate') {
    const description = positional.join(' ').trim()
    if (!description) throw new Error('Usage: dsnative generate "<screen description>" [--tsx]')
    const catalog = loadCatalog(path.resolve(cwd, flags.catalog || path.join(outDir, 'catalog.json')))
    const projectRoot = fs.existsSync(configPath) ? path.dirname(configPath) : cwd
    const policy = fs.existsSync(configPath) ? JSON.parse(fs.readFileSync(configPath, 'utf8')) : {}
    const pipeline = createPipeline({
      catalog, projectRoot, policy, lang: flags.tsx ? 'tsx' : undefined, model: flags.model, effort: flags.effort || 'medium',
      maxRetries: flags['max-retries'] != null ? Number(flags['max-retries']) : 3, render: !flags['no-render'],
    })
    const log = flags.json ? () => {} : m => process.stderr.write(m)
    const r = await pipeline.run(description, {
      onEvent: e => {
        if (e.type === 'request') log(`  · attempt ${e.attempt}: generating…`)
        if (e.type === 'validated') log(e.ok ? ' ok\n' : ` ${e.errors} errors\n`)
        if (e.type === 'render') log(' rendering…')
      },
    })
    await pipeline.dispose()
    const name = flags.name || slugify(description)
    const files = writeResult(r, { dir: path.join(outDir, 'screens'), name, lang: pipeline.lang, description })
    if (flags.json) { console.log(JSON.stringify({ ...r, files }, null, 2)); process.exit(r.ok ? 0 : 2) }
    printResult(r, files)
    process.exit(r.ok && (!r.render || r.render.ok) ? 0 : 2)
  }
  if (cmd === 'eval') {
    const file = positional[0]
    if (!file) throw new Error('Usage: dsnative eval <cases.json> [--only=id,id] [--concurrency=3] [--baseline]')
    const spec = JSON.parse(fs.readFileSync(path.resolve(cwd, file), 'utf8'))
    const only = flags.only ? new Set(String(flags.only).split(',')) : null
    const cases = spec.cases.filter(c => !only || only.has(c.id))
    const catalog = loadCatalog(path.resolve(cwd, flags.catalog || path.join(outDir, 'catalog.json')))
    const projectRoot = fs.existsSync(configPath) ? path.dirname(configPath) : cwd
    const policy = fs.existsSync(configPath) ? JSON.parse(fs.readFileSync(configPath, 'utf8')) : {}
    const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)
    const evalDir = path.join(outDir, 'eval', stamp)
    console.log(`Running ${cases.length} cases → ${path.relative(cwd, evalDir)}`)
    const { runEval } = await import('../src/eval.js')
    const { summary } = await runEval({
      cases, catalog, projectRoot, outDir: evalDir, policy, lang: flags.tsx ? 'tsx' : undefined, model: flags.model,
      effort: flags.effort || 'medium', maxRetries: flags['max-retries'] != null ? Number(flags['max-retries']) : 3,
      concurrency: Number(flags.concurrency || 3), baseline: !!flags.baseline, log: m => process.stdout.write(m),
    })
    console.log(`\n${JSON.stringify(summary, null, 2)}\nReport: ${path.relative(cwd, path.join(evalDir, 'report.md'))}`)
    return
  }
  if (cmd === 'gallery') {
    if (!positional.length) throw new Error('Usage: dsnative gallery <eval-folder...> [--to=gallery]')
    const { buildGallery } = await import('../src/gallery/index.js')
    const g = await buildGallery({ evalDirs: positional.map(p => path.resolve(cwd, p)), outDir: path.resolve(cwd, typeof flags.to === 'string' ? flags.to : 'gallery'), log: m => process.stdout.write(m) })
    const rel = path.relative(cwd, g.outDir) || '.'
    console.log(`\nGallery: ${path.join(rel, 'index.html')} (${g.systems.map(s => `${s.name}: ${s.cases} screens`).join(', ')})`)
    console.log(`It is static: publish the folder to any static host, or serve it locally (npx serve ${rel}).`)
    console.log('Opened straight from the file system, its previews stay blank: browsers keep sandboxed frames from loading local scripts.')
    return
  }
  if (cmd === 'run' || cmd === 'studio') {
    const target = positional[0]
    const description = cmd === 'run' ? positional.slice(1).join(' ').trim() : ''
    if (cmd === 'run' && !description) throw new Error('Usage: dsnative run <package-or-path> "<screen description>" [--tsx]')
    const ws = await ensureWorkspace({ target, cwd, outDir, configPath, force: !!flags.force, log: m => console.error(m) })
    console.error(`${ws.catalog.designSystem.name} ${ws.catalog.designSystem.version}: ${ws.catalog.quality.allowedComponents} components${ws.rebuilt ? ' (catalog rebuilt)' : ''}`)
    const opts = { model: flags.model, effort: flags.effort || 'medium', maxRetries: flags['max-retries'] != null ? Number(flags['max-retries']) : 3 }
    let screenPath = null
    if (cmd === 'run') {
      const pipeline = createPipeline({ catalog: ws.catalog, projectRoot: ws.projectRoot, policy: ws.policy, lang: flags.tsx ? 'tsx' : undefined, render: true, ...opts })
      const r = await pipeline.run(description, {
        onEvent: e => {
          if (e.type === 'request') process.stderr.write(`  · attempt ${e.attempt}: generating…`)
          if (e.type === 'render') process.stderr.write(' rendering…')
          if (e.type === 'validated') process.stderr.write(e.ok ? ' ok\n' : ` ${e.errors} errors\n`)
        },
      })
      await pipeline.dispose()
      const files = writeResult(r, { dir: path.join(outDir, 'screens'), name: flags.name || `${slugify(description)}-${Date.now().toString(36)}`, lang: pipeline.lang, description })
      printResult(r, files)
      if (flags['no-studio']) process.exit(r.ok && (!r.render || r.render.ok) ? 0 : 2)
      screenPath = path.relative(outDir, files.jsonPath)
    }
    const { startStudio } = await import('../src/studio/server.js')
    const studio = await startStudio({ catalog: ws.catalog, projectRoot: ws.projectRoot, outDir, policy: ws.policy, port: Number(flags.port || 4400), ...opts, log: m => console.error(`  · ${m}`) })
    const url = studio.openUrl + (screenPath ? `/#screen=${encodeURIComponent(screenPath)}` : '')
    console.error(`\nStudio: ${url}  (Ctrl+C to stop)`)
    if (!flags['no-open']) {
      const { spawn } = await import('node:child_process')
      const opener = process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'explorer' : 'xdg-open'
      spawn(opener, [url], { stdio: 'ignore', detached: true }).on('error', () => {}).unref()
    }
    process.on('SIGINT', () => { studio.close(); process.exit(0) })
    return
  }
  console.log('Usage: dsnative <init|ingest|validate|generate|eval|gallery|run|studio> [target|files|description] [--config=path] [--out=dir]')
  process.exit(cmd ? 1 : 0)
}

function printResult(r, files) {
  if (r.error) console.log(`\nERROR: ${r.error}`)
  const verdict = r.environment ? 'NOT RENDERED (setup problem)' : r.ok ? 'VALID' : r.code ? 'NOT VALID (shown with its violations)' : 'NO CODE'
  console.log(`\n${verdict} after ${r.attempts.length} attempt${r.attempts.length === 1 ? '' : 's'} · status: ${r.status ?? 'n/a'}`)
  const shown = r.violations.filter(v => v.severity !== 'info')
  if (shown.length) console.log(formatViolations(shown).replace(/^/gm, '  '))
  if (r.gaps.length) {
    console.log('\nGaps (not in the design system):')
    for (const g of r.gaps) console.log(`  - ${g.missing} [${g.kind}] for ${g.neededFor}; instead: ${g.instead}`)
  }
  if (r.notes) console.log(`\nNotes: ${r.notes}`)
  if (r.render) {
    console.log(`\nRender: ${r.render.ok ? 'OK' : 'FAILED'}${r.render.rendered ? '' : ' (nothing rendered)'}`)
    for (const e of r.render.errors) console.log(`  error: ${e.message}`)
    for (const w of r.render.warnings) console.log(`  warning: ${w.message.split('\n')[0]}`)
  }
  const u = r.usage
  console.log(`\nTokens: ${u.input_tokens} in, ${u.cache_read_input_tokens} cached, ${u.cache_creation_input_tokens} cache-write, ${u.output_tokens} out${r.costUsd != null ? ` · $${r.costUsd.toFixed(3)}` : ''} · ${(r.ms / 1000).toFixed(1)}s`)
  if (files.codePath) console.log(`Code: ${path.relative(cwd, files.codePath)}`)
  console.log(`Result: ${path.relative(cwd, files.jsonPath)}`)
}

main().catch(e => { console.error(`dsnative: ${e.message}`); if (flags.debug) console.error(e.stack); process.exit(1) })
