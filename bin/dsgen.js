#!/usr/bin/env node
// dsgen CLI
//   dsgen init <target>              write dsgen.config.json with auto-detected settings
//   dsgen ingest [<target>]          build .dsgen/catalog.json (+ catalog.html report)
//   dsgen validate <file...>         check generated screens against the catalog
//                                    (--json, --no-types, --catalog=path)
//   dsgen generate "<description>"   generate, validate and render-check a screen
//                                    (--tsx, --name=x, --max-retries=3, --effort=medium,
//                                     --model=id, --no-render, --json)
import fs from 'node:fs'
import path from 'node:path'
import { detectConfig, loadConfig } from '../src/config.js'
import { buildCatalog, writeCatalog } from '../src/ingest/index.js'
import { writeCatalogReport } from '../src/report/catalog-report.js'
import { createValidator, formatViolations } from '../src/validate/index.js'
import { createPipeline, loadCatalog, slugify, writeResult } from '../src/pipeline.js'

const args = process.argv.slice(2)
const cmd = args[0]
const flags = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => { const [k, v] = a.slice(2).split('='); return [k, v ?? true] }))
const positional = args.slice(1).filter(a => !a.startsWith('--'))
const cwd = process.cwd()
const outDir = path.resolve(cwd, flags.out || '.dsgen')
const configPath = path.resolve(cwd, flags.config || 'dsgen.config.json')

function getConfig(target) {
  if (target) {
    const { config, raw, notes } = detectConfig(target, cwd)
    for (const n of notes) console.log(`  · ${n}`)
    if (!fs.existsSync(configPath) || flags.force) {
      const { baseDir, ...toWrite } = raw
      fs.writeFileSync(configPath, JSON.stringify(toWrite, null, 2) + '\n')
      console.log(`  · Wrote ${path.relative(cwd, configPath)} (edit it to adjust detection)`)
      return config
    }
    console.log(`  · Using existing ${path.relative(cwd, configPath)} (pass --force to re-detect)`)
  }
  if (!fs.existsSync(configPath)) throw new Error('No dsgen.config.json. Run: dsgen init <package-or-path>')
  return loadConfig(configPath)
}

async function main() {
  if (cmd === 'init') {
    if (!positional[0]) throw new Error('Usage: dsgen init <package-or-path>')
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
    console.log(`  ${path.relative(cwd, catalogPath)}\n  ${path.relative(cwd, reportPath)}`)
    return
  }
  if (cmd === 'validate') {
    if (!positional.length) throw new Error('Usage: dsgen validate <file...> [--json] [--no-types]')
    const catalogPath = path.resolve(cwd, flags.catalog || path.join(outDir, 'catalog.json'))
    if (!fs.existsSync(catalogPath)) throw new Error(`No catalog at ${path.relative(cwd, catalogPath)}. Run: dsgen ingest <package-or-path>`)
    const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
    const projectRoot = fs.existsSync(configPath) ? path.dirname(configPath) : cwd
    // Policy edits in dsgen.config.json apply without re-ingesting.
    const policy = fs.existsSync(configPath) ? JSON.parse(fs.readFileSync(configPath, 'utf8')) : {}
    const validator = createValidator({ catalog, projectRoot, typecheck: !flags['no-types'], policy })
    const results = []
    for (const file of positional) {
      const r = validator.validate(fs.readFileSync(path.resolve(cwd, file), 'utf8'))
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
    if (!description) throw new Error('Usage: dsgen generate "<screen description>" [--tsx]')
    const catalog = loadCatalog(path.resolve(cwd, flags.catalog || path.join(outDir, 'catalog.json')))
    const projectRoot = fs.existsSync(configPath) ? path.dirname(configPath) : cwd
    const policy = fs.existsSync(configPath) ? JSON.parse(fs.readFileSync(configPath, 'utf8')) : {}
    const lang = flags.tsx ? 'tsx' : 'jsx'
    const pipeline = createPipeline({
      catalog, projectRoot, policy, lang, model: flags.model, effort: flags.effort || 'medium',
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
    pipeline.dispose()
    const name = flags.name || slugify(description)
    const files = writeResult(r, { dir: path.join(outDir, 'screens'), name, lang, description })
    if (flags.json) { console.log(JSON.stringify({ ...r, files }, null, 2)); process.exit(r.ok ? 0 : 2) }
    printResult(r, files)
    process.exit(r.ok && (!r.render || r.render.ok) ? 0 : 2)
  }
  if (cmd === 'eval') {
    const file = positional[0]
    if (!file) throw new Error('Usage: dsgen eval <cases.json> [--only=id,id] [--concurrency=3]')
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
      cases, catalog, projectRoot, outDir: evalDir, policy, lang: flags.tsx ? 'tsx' : 'jsx', model: flags.model,
      effort: flags.effort || 'medium', maxRetries: flags['max-retries'] != null ? Number(flags['max-retries']) : 3,
      concurrency: Number(flags.concurrency || 3), log: m => process.stdout.write(m),
    })
    console.log(`\n${JSON.stringify(summary, null, 2)}\nReport: ${path.relative(cwd, path.join(evalDir, 'report.md'))}`)
    return
  }
  console.log('Usage: dsgen <init|ingest|validate|generate> [target|files|description] [--config=path] [--out=dir]')
  process.exit(cmd ? 1 : 0)
}

function printResult(r, files) {
  if (r.error) console.log(`\nERROR: ${r.error}`)
  const verdict = r.ok ? 'VALID' : r.code ? 'NOT VALID (shown with its violations)' : 'NO CODE'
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

main().catch(e => { console.error(`dsgen: ${e.message}`); if (flags.debug) console.error(e.stack); process.exit(1) })
