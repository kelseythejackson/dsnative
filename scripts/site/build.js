#!/usr/bin/env node
// The public demo site: a landing page with the eval numbers, and the gallery under gallery/.
//
//   node scripts/site/build.js --to <dir> <eval-run>[,<baseline-run>] ...
//
// One argument per design system: its eval run, and optionally a baseline run of the same cases
// (`dsnative eval --baseline`: same model and prompts, no catalog). Every number on the page is
// read from those runs' results.json, so the page can't drift from the evidence behind it.
// This is the portfolio site, not part of the npm package: it lives in scripts/, not src/.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildGallery } from '../../src/gallery/index.js'
import { fontStyle } from '../../src/fonts.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(here, '../..')
const pkg = JSON.parse(fs.readFileSync(path.join(repoRoot, 'package.json'), 'utf8'))

// Friendlier names for systems a visitor may know; anything else shows its package name.
const DISPLAY = {
  '@primer/react': { name: 'GitHub Primer', note: 'React. The model already knows it from training.' },
  'gesso-ui': { name: 'Gesso', note: 'Web components (Lit). New to the model: not in its training data.' },
}
// Screens shown live at the top, in order; any that are missing from the runs are skipped.
const HERO = [['gesso-ui', 'pricing'], ['@primer/react', 'issue-list'], ['gesso-ui', 'orders-table']]
// The gap example, if present; otherwise the first gap case that named something.
const GAP = ['gesso-ui', 'gap-chart']

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const readJson = file => JSON.parse(fs.readFileSync(file, 'utf8'))

function parseArgs(argv) {
  let to = null
  const runs = []
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a === '--to') to = argv[++i]
    else if (a.startsWith('--to=')) to = a.slice(5)
    else if (a === '--help' || a === '-h') return { help: true }
    else if (a.startsWith('-')) throw new Error(`Unknown option ${a}`)
    else {
      const [run, baseline] = a.split(',')
      runs.push({ run: path.resolve(run), baseline: baseline ? path.resolve(baseline) : null })
    }
  }
  if (!to) throw new Error('Pass --to <dir>, the folder to build the site in.')
  if (!runs.length) throw new Error('Pass at least one eval run: <run>[,<baseline-run>].')
  return { to: path.resolve(to), runs }
}

// The same pass rule as `dsnative eval`; older runs don't store `passed`, so it's recomputed.
const passedOf = r => r.passed ?? (r.kind === 'gap' ? !!r.gapCorrect : !!(r.finalCompliant && r.renders))

function loadRun(dir) {
  const { summary, results } = readJson(path.join(dir, 'results.json'))
  const screen = id => {
    const f = path.join(dir, 'screens', `${id}.json`)
    return fs.existsSync(f) ? readJson(f) : null
  }
  const build = results.filter(r => r.kind !== 'gap')
  const gap = results.filter(r => r.kind === 'gap')
  return {
    summary, results, screen,
    cases: results.length,
    passed: summary.passed ?? results.filter(passedOf).length,
    firstAttempt: summary.firstAttemptCompliance?.count ?? null,
    buildCases: build.length,
    buildOk: build.filter(passedOf).length,
    gapCases: gap.length,
    gapOk: gap.filter(passedOf).length,
    costUsd: summary.costUsd ?? null,
    model: summary.model,
    complete: summary.complete !== false,
  }
}

const pct = (n, of) => (of ? Math.round((n / of) * 100) : 0)
const money = n => (n == null ? '–' : `$${n.toFixed(2)}`)

function bar(label, n, of, cls) {
  return `<div class="bar ${cls}">
        <div class="bar-label"><span>${esc(label)}</span><b>${n}/${of}</b></div>
        <div class="bar-track" aria-hidden="true"><div class="bar-fill" style="width:${pct(n, of)}%"></div></div>
      </div>`
}

function systemCard(sys) {
  const { run, base, display, catalogName, version } = sys
  const rows = [bar('With the catalog', run.passed, run.cases, 'main')]
  if (run.firstAttempt != null) rows.push(bar('…of those, on the first attempt', Math.min(run.firstAttempt, run.passed), run.cases, 'first'))
  if (base) rows.push(bar('Same model, no catalog', base.passed, base.cases, 'base'))
  const bits = [`${run.buildCases} build cases, ${run.gapCases} gap cases`]
  if (run.costUsd != null) bits.push(`${money(run.costUsd / run.cases)} per screen with the catalog${base?.costUsd != null ? `, ${money(base.costUsd / base.cases)} without` : ''}`)
  const without = base
    ? `<p class="sys-without">Without the catalog, ${base.buildOk} of ${base.buildCases} build cases followed the system's rules, and ${base.gapOk} of ${base.gapCases} missing pieces were named honestly.</p>`
    : ''
  return `<article class="sys">
      <header class="sys-head">
        <div><h3>${esc(display.name)}</h3><p class="sys-note">${esc(display.note || '')}</p></div>
        <code>${esc(catalogName)}${version ? ` ${esc(version)}` : ''}</code>
      </header>
      <div class="bars">${rows.join('')}</div>
      ${without}
      <p class="sys-meta">${esc(bits.join(' · '))}</p>
      <a class="sys-link" href="gallery/#${esc(sys.slug)}/">See all ${run.cases} ${esc(display.name)} screens →</a>
    </article>`
}

// The first build case whose first attempt failed the validator and a later one passed.
function retryExample(systems) {
  for (const sys of systems) {
    for (const r of sys.run.results) {
      if (r.kind === 'gap') continue
      const f = sys.run.screen(r.id)
      const atts = f?.attempts || []
      if (atts.length < 2 || atts[0].ok || !atts.at(-1).ok) continue
      const errors = (atts[0].violations || []).filter(v => v.severity === 'error')
      if (!errors.length) continue
      return { sys, r, atts, errors }
    }
  }
  return null
}

function gapExample(systems) {
  const pick = (sys, r) => {
    const f = sys.run.screen(r.id)
    return f?.gaps?.length ? { sys, r, gaps: f.gaps } : null
  }
  const preferred = systems.find(s => s.catalogName === GAP[0])
  const hit = preferred && preferred.run.results.find(r => r.id === GAP[1])
  if (hit && pick(preferred, hit)) return pick(preferred, hit)
  for (const sys of systems) for (const r of sys.run.results) if (r.kind === 'gap' && pick(sys, r)) return pick(sys, r)
  return null
}

const clip = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s)

function retryHtml(ex) {
  if (!ex) return ''
  const { sys, r, atts, errors } = ex
  const shown = errors.slice(0, 2).map(e => `<li><code class="rule">${esc(e.rule)}</code>${e.line ? ` <span class="ln">line ${e.line}</span>` : ''}<span class="msg">${esc(clip(e.message, 200))}</span></li>`).join('')
  const more = errors.length > 2 ? `<li class="more">and ${errors.length - 2} more</li>` : ''
  return `<div class="example">
      <div class="ex-label">Caught and fixed · ${esc(sys.display.name)}</div>
      <blockquote>${esc(r.prompt)}</blockquote>
      <ol class="timeline">
        <li class="t-bad"><b>Attempt 1</b> failed the validator with ${errors.length} error${errors.length === 1 ? '' : 's'}:<ul class="issues">${shown}${more}</ul></li>
        <li class="t-mid">The errors went back to the model as feedback.</li>
        <li class="t-ok"><b>Attempt ${atts.length}</b> passed every check and rendered.</li>
      </ol>
      <a href="gallery/#${esc(sys.slug)}/${esc(r.id)}">Compare the attempts →</a>
    </div>`
}

function gapHtml(ex) {
  if (!ex) return ''
  const { sys, r, gaps } = ex
  return `<div class="example">
      <div class="ex-label">Said what's missing · ${esc(sys.display.name)}</div>
      <blockquote>${esc(r.prompt)}</blockquote>
      ${gaps.slice(0, 2).map(g => `<div class="gap"><span class="gap-kind">missing ${esc(g.kind || 'piece')}</span><b>${esc(g.missing)}</b><p><span>Needed for</span> ${esc(g.neededFor)}</p><p><span>Instead</span> ${esc(g.instead)}</p></div>`).join('')}
      <a href="gallery/#${esc(sys.slug)}/${esc(r.id)}">See the screen it built instead →</a>
    </div>`
}

function heroHtml(systems) {
  const shots = []
  for (const [name, id] of HERO) {
    const sys = systems.find(s => s.catalogName === name)
    const r = sys?.run.results.find(x => x.id === id)
    if (!sys || !r || !sys.frames.has(id)) continue
    shots.push({ sys, r, frame: `gallery/frames/${sys.slug}/${id}.html` })
  }
  if (!shots.length) return ''
  const tabs = shots.map((s, i) => `<button role="tab" id="tab-${i}" aria-controls="shot" aria-selected="${i === 0}" data-i="${i}">${esc(s.sys.display.name)}: ${esc(s.r.id.replace(/-/g, ' '))}</button>`).join('')
  const data = shots.map(s => ({ frame: s.frame, prompt: s.r.prompt, link: `gallery/#${s.sys.slug}/${s.r.id}`, name: s.sys.display.name }))
  return `<figure class="shot-card">
      <div class="shot-tabs" role="tablist" aria-label="Example screens">${tabs}</div>
      <div class="shot" id="shot" role="tabpanel" aria-labelledby="tab-0">
        <iframe id="shot-frame" title="A generated screen, rendered live" sandbox="allow-scripts" src="${esc(shots[0].frame)}"></iframe>
      </div>
      <figcaption><span class="cap-label">Request</span> <q id="shot-prompt">${esc(shots[0].r.prompt)}</q> <a id="shot-link" href="${esc(data[0].link)}">Code and checks →</a></figcaption>
      <script type="application/json" id="shots">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
    </figure>`
}

async function main() {
  let args
  try { args = parseArgs(process.argv.slice(2)) } catch (e) { console.error(e.message); process.exit(1) }
  if (args.help) { console.log('node scripts/site/build.js --to <dir> <eval-run>[,<baseline-run>] ...'); return }
  const { to, runs } = args
  fs.mkdirSync(to, { recursive: true })

  const gallery = await buildGallery({
    evalDirs: runs.map(r => r.run),
    outDir: path.join(to, 'gallery'),
    home: { href: '../', label: 'Overview' },
    log: m => process.stdout.write(m),
  })

  const systems = runs.map((r, i) => {
    const g = gallery.systems[i]
    const run = loadRun(r.run)
    const base = r.baseline ? loadRun(r.baseline) : null
    if (!run.complete) console.warn(`warning: ${g.name}'s run is incomplete; its numbers cover only the cases that ran`)
    if (base && base.cases !== run.cases) console.warn(`warning: ${g.name}'s baseline has ${base.cases} cases and its run ${run.cases}`)
    const catalog = readJson(path.join(r.run, '..', '..', 'catalog.json'))
    const frames = new Set(fs.readdirSync(path.join(to, 'gallery', 'frames', g.slug)).map(f => f.replace(/\.html$/, '')))
    return { slug: g.slug, catalogName: g.name, version: catalog.designSystem?.version, display: DISPLAY[g.name] || { name: g.name }, run, base, frames }
  })

  const models = [...new Set(systems.flatMap(s => [s.run.model, s.base?.model]).filter(Boolean))]
  const totals = systems.reduce((t, s) => ({ cases: t.cases + s.run.cases, passed: t.passed + s.run.passed, base: t.base + (s.base?.passed ?? 0), baseCases: t.baseCases + (s.base?.cases ?? 0) }), { cases: 0, passed: 0, base: 0, baseCases: 0 })
  const repository = (typeof pkg.repository === 'string' ? pkg.repository : pkg.repository?.url || '').replace(/^git\+/, '').replace(/\.git$/, '')

  const fill = {
    FONTS: fontStyle(),
    REPO: esc(repository),
    MODEL: esc(models.join(' and ')),
    TOTAL_PASSED: String(totals.passed),
    TOTAL_CASES: String(totals.cases),
    TOTAL_BASE: String(totals.base),
    TOTAL_BASE_CASES: String(totals.baseCases),
    SYSTEM_COUNT: String(systems.length),
    HERO: heroHtml(systems),
    SYSTEMS: systems.map(systemCard).join('\n'),
    RETRY: retryHtml(retryExample(systems)),
    GAP: gapHtml(gapExample(systems)),
    AUTHOR: esc(pkg.author || ''),
    VERSION: esc(pkg.version),
    BUILT: new Date().toISOString().slice(0, 10),
    RUNS: esc(systems.map((s, i) => `${s.display.name}: run ${path.basename(runs[i].run)}${runs[i].baseline ? `, baseline ${path.basename(runs[i].baseline)}` : ''}`).join(' · ')),
  }
  let page = fs.readFileSync(path.join(here, 'landing.html'), 'utf8')
  page = page.replace(/<!--(\w+)-->|\{\{(\w+)\}\}/g, (m, a, b) => {
    const k = a || b
    if (!(k in fill)) throw new Error(`landing.html: no value for ${k}`)
    return fill[k]
  })
  fs.writeFileSync(path.join(to, 'index.html'), page)
  fs.writeFileSync(path.join(to, '.nojekyll'), '')
  console.log(`\nSite: ${path.join(to, 'index.html')} (landing) and gallery/ (${gallery.systems.map(s => `${s.name}: ${s.cases}`).join(', ')})`)
  console.log(`Totals on the page: ${totals.passed}/${totals.cases} with the catalog${totals.baseCases ? `, ${totals.base}/${totals.baseCases} without` : ''}`)
}

main().catch(e => { console.error(e.stack || e.message); process.exit(1) })
