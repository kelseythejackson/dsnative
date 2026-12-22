// Static gallery: eval runs turned into a site anyone can open, with no server and no API calls.
//
//   gallery/index.html                 the page, with every case's data embedded
//   gallery/frames/<system>/<id>.html  one page per screen, shown in a sandboxed frame
//   gallery/assets/<system>/           the design system's code once: screens.js, styles.css,
//                                      and LICENSES.txt with the notice of every package in them
//
// Each eval folder sits in a workspace (<root>/.dsnative/eval/<time>), so its catalog and project
// root are found from it. The design system is bundled once per system by its adapter (a React
// library with every screen in one script; a web component library's runtime), as classic
// scripts so they load in frames with an opaque origin and from file://.
import fs from 'node:fs'
import path from 'node:path'
import { fontStyle } from '../fonts.js'
import { fileURLToPath } from 'node:url'
import { adapterForCatalog } from '../adapters/index.js'
import { readCatalog } from '../catalog.js'
import { licenseNotices } from './licenses.js'
import { configFile } from '../names.js'
import { readConfig, renderSettings } from '../config.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const pkg = JSON.parse(fs.readFileSync(path.join(here, '../../package.json'), 'utf8'))

// The frames' own policy: no fetch, XHR, WebSocket or beacons, no form posts, no <base>.
const FRAME_CSP = "connect-src 'none'; form-action 'none'; base-uri 'none'"

/** Where an eval folder's workspace keeps its catalog, and the root the catalog's paths start from. */
export function locateEval(evalDir) {
  const dir = path.resolve(evalDir)
  if (!fs.existsSync(path.join(dir, 'results.json'))) throw new Error(`${evalDir} is not an eval folder (no results.json). Pass a folder from .dsnative/eval/.`)
  const outDir = path.resolve(dir, '..', '..')
  const catalogPath = path.join(outDir, 'catalog.json')
  if (!fs.existsSync(catalogPath)) throw new Error(`No catalog next to ${evalDir} (looked for ${catalogPath}).`)
  // The catalog's paths start from its config's folder: usually the workspace's parent, but a
  // workspace made with --out and --config in the same folder keeps its config beside the catalog.
  const projectRoot = fs.existsSync(configFile(outDir)) ? outDir : path.dirname(outDir)
  return { dir, catalogPath, projectRoot }
}

export function caseTitle(id) {
  const words = id.replace(/^gap-/, '').split('-')
  return words.map((w, i) => (w.length <= 3 && /^[a-z]+$/.test(w) && !['and', 'the', 'of', 'to', 'in', 'a', 'an', 'for', 'on', 'new'].includes(w) ? w.toUpperCase() : i === 0 ? w[0].toUpperCase() + w.slice(1) : w)).join(' ')
}

export function slugFor(name, taken) {
  const base = name.toLowerCase().replace(/^@/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'system'
  let slug = base
  for (let i = 2; taken.has(slug); i++) slug = `${base}-${i}`
  taken.add(slug)
  return slug
}

function framePage({ id, title, slug, body, htmlAttributes, scriptInHead, scriptDefer }) {
  const attrs = htmlAttributes ? ` ${htmlAttributes}` : ''
  // Custom-element libraries load in <head>, as apps include them (deferred when they are ES
  // modules); React needs its root first.
  const script = `<script${scriptDefer ? ' defer' : ''} src="../../assets/${slug}/screens.js"></script>`
  return `<!doctype html>
<html lang="en" data-screen="${escAttr(id)}"${attrs}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${FRAME_CSP}">
<title>${escText(title)}</title>
<link rel="stylesheet" href="../../assets/${slug}/styles.css">
<script>
window.__dsnative = { errors: [] }
addEventListener('error', e => window.__dsnative.errors.push({ kind: 'uncaught', message: String(e.error && e.error.message || e.message) }))
let lastHeight = 0
const report = () => { const h = Math.ceil(document.documentElement.scrollHeight); if (h !== lastHeight && parent !== window) { lastHeight = h; parent.postMessage({ type: 'dsnative-frame', height: h, errors: window.__dsnative.errors.length }, '*') } }
addEventListener('load', () => { report(); new ResizeObserver(report).observe(document.documentElement) })
</script>${scriptInHead ? '\n' + script : ''}</head>
<body>${body}${scriptInHead ? '' : '\n' + script}
</body></html>
`
}

const escText = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))
const escAttr = s => escText(s).replace(/"/g, '&quot;')

// JSON inside a <script> element: nothing in it may close the element or start a comment.
const scriptJson = data => JSON.stringify(data).replace(/</g, '\\u003c').replace(/[\u2028\u2029]/g, c => (c === '\u2028' ? '\\u2028' : '\\u2029'))

const issuesOf = violations => (violations || []).filter(v => v.severity !== 'info').map(v => ({ rule: v.rule, severity: v.severity, message: v.message, hint: v.hint || null, line: v.line ?? null }))

/**
 * buildGallery({ evalDirs, outDir, home, log }) -> { outDir, systems: [{ slug, name, cases, failed }] }
 * Replaces outDir's index.html, frames/ and assets/; leaves anything else in it alone.
 * home: optional { href, label } for a link back to a site the gallery sits in.
 */
export async function buildGallery({ evalDirs, outDir, home = null, log = _ => {} }) {
  if (!evalDirs?.length) throw new Error('Pass at least one eval folder.')
  const out = path.resolve(outDir)
  fs.mkdirSync(out, { recursive: true })
  for (const sub of ['frames', 'assets']) fs.rmSync(path.join(out, sub), { recursive: true, force: true })
  const taken = new Set()
  const systems = []

  for (const evalDir of evalDirs) {
    const { dir, catalogPath, projectRoot } = locateEval(evalDir)
    const catalog = readCatalog(catalogPath)
    const adapter = adapterForCatalog(catalog)
    if (!adapter.gallery) throw new Error(`The ${adapter.label} adapter cannot build gallery files.`)
    const { summary, results } = JSON.parse(fs.readFileSync(path.join(dir, 'results.json'), 'utf8'))
    const ds = catalog.designSystem
    const slug = slugFor(ds.name, taken)
    const shown = path.relative(process.cwd(), dir)
    log(`${ds.name}: ${results.length} screens from ${!shown || shown.startsWith('..') ? dir : shown}\n`)

    const full = new Map()
    for (const r of results) {
      const file = path.join(dir, 'screens', `${r.id}.json`)
      if (fs.existsSync(file)) full.set(r.id, JSON.parse(fs.readFileSync(file, 'utf8')))
    }
    const screens = results.map(r => ({ id: r.id, code: full.get(r.id)?.code || '', lang: full.get(r.id)?.lang || adapter.defaultLang })).filter(s => s.code.trim())
    // The same providers or setup module the eval's render checks used.
    const configPath = configFile(projectRoot)
    const settings = renderSettings(fs.existsSync(configPath) ? readConfig(configPath) : null)
    const built = await adapter.gallery(screens, { catalog, projectRoot, ...settings })
    if (built.errors.length) throw new Error(`Bundling ${ds.name} for the gallery failed:\n${built.errors.map(e => e.message).join('\n')}`)

    const assetDir = path.join(out, 'assets', slug)
    fs.mkdirSync(assetDir, { recursive: true })
    for (const [name, content] of Object.entries(built.assets)) fs.writeFileSync(path.join(assetDir, name), content)
    const notices = licenseNotices(built.inputs || [], { title: `${ds.name}'s gallery files (${Object.keys(built.assets).join(', ')})` })
    fs.writeFileSync(path.join(assetDir, 'LICENSES.txt'), notices.text)
    log(`  licences: ${notices.packages.length} packages in assets/${slug}/LICENSES.txt\n`)
    if (notices.missing.length) log(`  warning: no licence file ships with ${notices.missing.join(', ')}; check their terms before publishing\n`)
    if (notices.unpackaged.length) log(`  warning: ${notices.unpackaged.length} bundled file(s) belong to no package (${notices.unpackaged.map(f => path.basename(f)).slice(0, 3).join(', ')}${notices.unpackaged.length > 3 ? ', ...' : ''}); check their terms before publishing\n`)
    const frameDir = path.join(out, 'frames', slug)
    fs.mkdirSync(frameDir, { recursive: true })

    const cases = results.map(r => {
      const f = full.get(r.id) || {}
      const code = f.code || ''
      const buildErrors = code.trim() ? built.failed[r.id] || null : null
      let frame = null
      if (code.trim() && !buildErrors) {
        fs.writeFileSync(path.join(frameDir, `${r.id}.html`), framePage({ id: r.id, title: caseTitle(r.id), slug, body: built.body({ id: r.id, code }), htmlAttributes: built.htmlAttributes, scriptInHead: built.scriptInHead, scriptDefer: built.scriptDefer }))
        frame = `frames/${slug}/${r.id}.html`
      }
      return {
        id: r.id,
        title: caseTitle(r.id),
        kind: r.kind,
        prompt: r.prompt,
        status: r.status,
        finalOk: !!r.finalCompliant,
        gapCorrect: !!r.gapCorrect,
        renders: !!r.renders,
        renderErrors: r.renderErrors || [],
        renderWarnings: r.renderWarnings || [],
        lang: f.lang || adapter.defaultLang,
        code,
        gaps: f.gaps || [],
        notes: f.notes || '',
        chosen: f.chosenAttempt ?? null,
        attempts: (f.attempts || []).map(a => ({ attempt: a.attempt, ok: !!a.ok, errors: a.errors ?? 0, warnings: a.warnings ?? 0, issues: issuesOf(a.violations), code: a.code || '' })),
        costUsd: r.costUsd ?? null,
        seconds: r.seconds ?? null,
        frame,
        buildErrors: buildErrors || [],
      }
    })
    const withCode = cases.filter(c => c.code.trim()).length
    systems.push({
      slug,
      name: ds.name,
      version: ds.version,
      label: adapter.label,
      licenses: `assets/${slug}/LICENSES.txt`,
      model: summary.model,
      evaluatedAt: path.basename(dir).replace(/T(\d\d)-(\d\d)-(\d\d)$/, ' $1:$2'),
      summary: {
        cases: summary.cases,
        firstAttempt: summary.firstAttemptCompliance.count,
        afterRetries: summary.complianceAfterRetries.count,
        renders: summary.renders.count,
        withCode,
        gapsCorrect: summary.gapCases.correct,
        gapCases: summary.gapCases.of,
        avgAttempts: summary.averageAttempts,
        costPerScreen: summary.costUsd != null && summary.cases ? summary.costUsd / summary.cases : null,
      },
      cases,
    })
    const failed = Object.keys(built.failed)
    if (failed.length) log(`  left out (did not bundle): ${failed.join(', ')}\n`)
  }

  const repository = typeof pkg.repository === 'string' ? pkg.repository : pkg.repository?.url
  const data = {
    dsnativeVersion: pkg.version,
    generatedAt: new Date().toISOString().slice(0, 10),
    repository: repository ? repository.replace(/^git\+/, '').replace(/\.git$/, '') : null,
    home: home?.href ? { href: String(home.href), label: String(home.label || 'Overview') } : null,
    systems,
  }
  const page = fs.readFileSync(path.join(here, 'page.html'), 'utf8').replace('<!--FONTS-->', () => fontStyle()).replace('/*DATA*/', () => scriptJson(data))
  fs.writeFileSync(path.join(out, 'index.html'), page)
  return { outDir: out, systems: systems.map(s => ({ slug: s.slug, name: s.name, cases: s.cases.length, failed: s.cases.filter(c => !c.frame).map(c => c.id) })) }
}
