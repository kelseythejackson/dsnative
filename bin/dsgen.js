#!/usr/bin/env node
// dsgen CLI
//   dsgen init <target>              write dsgen.config.json with auto-detected settings
//   dsgen ingest [<target>]          build .dsgen/catalog.json (+ catalog.html report)
//   dsgen validate <file...>         check generated screens against the catalog
//                                    (--json, --no-types, --catalog=path)
import fs from 'node:fs'
import path from 'node:path'
import { detectConfig, loadConfig } from '../src/config.js'
import { buildCatalog, writeCatalog } from '../src/ingest/index.js'
import { writeCatalogReport } from '../src/report/catalog-report.js'
import { createValidator, formatViolations } from '../src/validate/index.js'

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
  console.log('Usage: dsgen <init|ingest|validate> [target|files] [--config=path] [--out=dir]')
  process.exit(cmd ? 1 : 0)
}

main().catch(e => { console.error(`dsgen: ${e.message}`); if (flags.debug) console.error(e.stack); process.exit(1) })
