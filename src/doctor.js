// `dsnative doctor`: how well can dsnative work with this design system, and what is in the way?
// Builds the catalog in memory, checks the setup, and renders every component on its own. Makes
// no model calls and writes no files, so it can be pointed at any library from any project.
import fs from 'node:fs'
import path from 'node:path'
import { detectConfig, loadConfig, renderSettings } from './config.js'
import { buildCatalog } from './ingest/index.js'
import { adapterForCatalog } from './adapters/index.js'
import { MADE_UP_PROP } from './validate/selfcheck.js'
import { checkRenderSetup } from './render/headless.js'
import { sameTarget, targetFor } from './workspace.js'

// The default model takes 1M tokens, about 2.5M characters, and its answer needs some of that.
// Past WARN_TOKENS a prompt still fits, but every screen pays for it.
const CHARS_PER_TOKEN = 2.5
const MAX_TOKENS = 850_000
const WARN_TOKENS = 200_000
// More correct components refused than this share means dsnative has misread the library.
const MAX_REJECTED = 0.05
// How libraries say that a component is missing its provider.
const NEEDS_PROVIDER = /\bprovider\b|\bcontext\b|must be (used|rendered|wrapped|placed)\b.*\b(in|within|inside)\b/i
const SHOWN = 8

/**
 * runDoctor({ target, cwd, configPath, log }) -> report
 * Uses the project's config when there is one and `target` is the same design system (or left
 * out), and detects settings otherwise.
 * report: { ok, designSystem, checks: [{ id, title, status, summary, details, fix? }],
 *   components: [{ id, status, message? }] }. A check's status is ok, warn, fail or skipped;
 * `ok` is false when any failed. A component is rendered, empty, failed or untested.
 */
export async function runDoctor({ target, cwd = process.cwd(), configPath, log = _ => {} }) {
  const projectRoot = path.dirname(configPath)
  const wanted = target && targetFor(target, cwd, projectRoot)
  let config = fs.existsSync(configPath) ? loadConfig(configPath) : null
  const own = config && (!wanted || sameTarget(config.target, wanted, projectRoot))
  if (!own) {
    if (!wanted) throw new Error('No dsnative.config.json here. Pass the design system to check: a package name or path.')
    log(`Detecting settings for ${wanted}${config ? ` (${path.basename(configPath)} is for ${config.target}, so it is not used)` : ''}`)
    config = detectConfig(wanted, projectRoot).config
  }
  const catalog = await buildCatalog(config, { projectRoot, log })
  return diagnose(catalog, { projectRoot, policy: config, log })
}

/** The checks themselves, on a catalog already built. */
export async function diagnose(catalog, { projectRoot, policy, log = _ => {} }) {
  const adapter = adapterForCatalog(catalog)
  const usable = Object.values(catalog.components).filter(c => c.allowed)
  const checks = [checkComponents(catalog, usable)]
  let components = []
  if (usable.length) {
    checks.push(checkProps(usable, catalog), checkExamples(usable, catalog), checkTokens(catalog))
    checks.push(checkPrompt(catalog, adapter, policy))
    log('Trying the validator on correct and incorrect code')
    checks.push(checkValidator(adapter.checkValidator(catalog, { projectRoot, policy })))
    const settings = { catalog, projectRoot, ...renderSettings(policy) }
    log('Checking that the design system bundles and Chromium starts')
    const setup = await checkSetup(settings)
    checks.push(setup)
    if (setup.status === 'fail') checks.push({ id: 'rendering', title: 'Rendering', status: 'skipped', summary: 'not checked until the setup works', details: [] })
    else {
      log(`Rendering ${usable.length} components, one at a time`)
      components = await adapter.probeComponents(catalog, settings)
      checks.push(checkRendering(components, adapter))
    }
  }
  if (catalog.quality.diagnostics.length) checks.push({ id: 'notes', title: 'Ingest notes', status: 'warn', summary: count(catalog.quality.diagnostics.length, 'note'), details: catalog.quality.diagnostics })
  const { name, version } = catalog.designSystem
  return { ok: !checks.some(c => c.status === 'fail'), designSystem: { name, version, framework: adapter.name, label: adapter.label }, checks, components }
}

const count = (n, noun) => `${n} ${noun}${n === 1 ? '' : 's'}`

function checkComponents(catalog, usable) {
  const all = Object.keys(catalog.components).length
  const base = { id: 'components', title: 'Components', details: [] }
  if (!usable.length) return { ...base, status: 'fail', summary: all ? `none of the ${all} found can be used` : 'none found', fix: all ? 'Every component is deprecated, experimental or a provider. See includeExperimental and includeDeprecated in dsnative.config.json.' : 'Check that the target is the package that exports the components, and that it is built.' }
  return { ...base, status: 'ok', summary: `${usable.length} usable${all > usable.length ? ` of ${all} found` : ''}` }
}

function checkProps(usable, catalog) {
  const total = usable.reduce((n, c) => n + c.props.length, 0)
  const base = { id: 'props', title: 'Props', details: [] }
  if (catalog.designSystem.propSource !== 'react-docgen') return { ...base, status: 'ok', summary: `${total} props` }
  return { ...base, status: 'warn', summary: `${total} props, read from source, since there are no type declarations`, fix: 'Ship type declarations: they describe props more exactly than the source does.' }
}

function checkPrompt(catalog, adapter, policy) {
  const tokens = Math.round(adapter.prompts.buildSystemPrompt(catalog, { policy }).length / CHARS_PER_TOKEN)
  const size = tokens >= 1e6 ? `${(tokens / 1e6).toFixed(1)}M` : `${Math.max(1, Math.round(tokens / 1000))}K`
  const base = { id: 'prompt', title: 'Prompt', details: [] }
  if (tokens <= WARN_TOKENS) return { ...base, status: 'ok', summary: `about ${size} tokens to describe the system` }
  // What takes the room: props repeated on most components, or simply many components.
  const uses = new Map()
  const usable = Object.values(catalog.components).filter(c => c.allowed)
  for (const c of usable) for (const p of c.props) uses.set(p.name, (uses.get(p.name) || 0) + 1)
  const common = [...uses].filter(([, n]) => usable.length >= 10 && n > usable.length / 2).map(([name]) => name)
  const details = common.length > 50 ? [`${common.length} props are on more than half of the components: ${common.slice(0, 6).join(', ')}, …`] : []
  const fix = 'Leave out what screens don\'t need: set includeExperimental to false, or target an entry point with fewer components.'
  if (tokens <= MAX_TOKENS) return { ...base, status: 'warn', summary: `about ${size} tokens to describe the system, paid for on every screen`, details, fix }
  return { ...base, status: 'fail', summary: `about ${size} tokens to describe the system, more than a model can take`, details, fix: details.length ? 'dsnative can\'t yet describe style props shared by every component once, so this library does not fit.' : fix }
}

function checkValidator(result) {
  const base = { id: 'validator', title: 'Validator', details: [] }
  if (result.skipped) return { ...base, status: 'skipped', summary: `not tested: ${result.skipped}` }
  const { tested, rejected, accepted } = result
  // One line per prop name, however many ways the library types it.
  const props = new Map()
  for (const { prop, usedBy } of accepted) props.set(prop, new Set([...(props.get(prop) || []), ...usedBy]))
  const loose = [...props].sort((a, b) => b[1].size - a[1].size)
  const names = set => [...set].slice(0, 4).map(n => `<${n}>`).join(', ') + (set.size > 4 ? ` and ${set.size - 4} more` : '')
  const made = props.get(MADE_UP_PROP)
  const styles = loose.length - (made ? 1 : 0)
  const details = [
    ...rejected.map(r => `rejects correct code: <${r.id}> ${r.message}`),
    ...loose.map(([prop, set]) => prop === MADE_UP_PROP ? `accepts props that don't exist: ${names(set)}` : `accepts any value: ${prop} on ${names(set)}`),
  ]
  if (!tested) return { ...base, status: 'warn', summary: 'no component could be tested', details }
  const fix = rejected.length ? 'dsnative has misread these components and would refuse correct code. Please report it with this output.'
    : styles ? 'A misspelled value for these props won\'t be noticed. If they take names from the theme, type them as a union of those names.' : undefined
  return {
    ...base, details,
    status: rejected.length > tested * MAX_REJECTED ? 'fail' : details.length ? 'warn' : 'ok',
    summary: [rejected.length ? `rejects correct code for ${count(rejected.length, 'component')} of ${tested}` : `accepts correct code for all ${tested} components tested`, styles ? `misses wrong values for ${count(styles, 'style prop')}` : 'catches wrong style values'].join('; '),
    ...(fix && { fix }),
  }
}

function checkExamples(usable, catalog) {
  const q = catalog.quality
  const base = { id: 'examples', title: 'Examples', details: [] }
  if (q.allowedWithCleanExamples) return { ...base, status: 'ok', summary: `${q.allowedWithCleanExamples} of ${usable.length} components have one that follows the system` }
  return { ...base, status: 'warn', summary: q.allowedWithExamples ? "none follow the system's own rules" : 'none found', fix: 'Point "stories" or "docs" in dsnative.config.json at the library\'s examples. npm packages often leave them out; its repository has them.' }
}

function checkTokens(catalog) {
  const base = { id: 'tokens', title: 'Tokens', details: [] }
  const n = catalog.tokens.length
  if (n) return { ...base, status: 'ok', summary: `${n} (${Object.entries(catalog.quality.tokensByCategory).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, v]) => `${v} ${k}`).join(', ')})` }
  return { ...base, status: 'warn', summary: 'none found', fix: 'Point "tokens" in dsnative.config.json at CSS custom properties or token JSON.' }
}

async function checkSetup(settings) {
  const base = { id: 'setup', title: 'Setup', details: [] }
  try {
    await checkRenderSetup(settings)
    return { ...base, status: 'ok', summary: `the library loads${settings.setup ? ` inside the Wrapper from ${settings.setup}` : ''}` }
  } catch (e) {
    if (e.name !== 'EnvironmentError') throw e
    return { ...base, status: 'fail', summary: 'screens cannot be rendered', details: e.message.split('\n'), fix: 'Fix the setup problem above, then run doctor again.' }
  }
}

function checkRendering(components, adapter) {
  const by = status => components.filter(c => c.status === status)
  const [rendered, empty, failed, untested] = ['rendered', 'empty', 'failed', 'untested'].map(by)
  const tested = components.length - untested.length
  const line = c => `<${c.id}> ${c.message}`
  const details = [
    ...failed.map(c => `threw: ${line(c)}`),
    ...untested.map(c => `not tested: ${line(c)}`),
    ...(empty.length ? [`showed nothing, which is normal for closed menus and dialogs: ${empty.map(c => `<${c.id}>`).join(', ')}`] : []),
  ]
  const wantProvider = failed.filter(c => NEEDS_PROVIDER.test(c.message))
  // Most of the library failing is a problem with how it is loaded, not with its components.
  const status = !tested || failed.length > tested / 2 ? 'fail' : failed.length ? 'warn' : 'ok'
  return {
    id: 'rendering', title: 'Rendering', status, details,
    summary: [`${rendered.length} of ${components.length} render with only their required props`, failed.length && `${failed.length} threw`, empty.length && `${empty.length} showed nothing`, untested.length && `${untested.length} not tested`].filter(Boolean).join(', '),
    ...(wantProvider.length && adapter.name === 'react'
      ? { fix: `${count(wantProvider.length, 'component')} seem${wantProvider.length === 1 ? 's' : ''} to need a provider. Supply it with a "setup" module (see the README).` }
      : failed.length ? { fix: 'Look at each component that threw. Most often it needs more than its types say: mark that as required, or add examples that show it.' } : {}),
  }
}

const MARK = { ok: '✓', warn: '!', fail: '✗', skipped: '-' }

/** The report as text. Long lists are cut short; --json has everything. */
export function formatDoctor(report) {
  const { designSystem: ds, checks } = report
  const width = Math.max(...checks.map(c => c.title.length))
  const lines = [`${ds.name} ${ds.version || ''} · ${ds.label}`, '']
  let cut = false
  for (const c of checks) {
    lines.push(`${MARK[c.status]} ${c.title.padEnd(width)}  ${c.summary}`)
    for (const d of c.details.slice(0, SHOWN)) lines.push(`    ${d}`)
    if (c.details.length > SHOWN) { cut = true; lines.push(`    … and ${c.details.length - SHOWN} more`) }
  }
  const fails = checks.filter(c => c.status === 'fail').length
  const warns = checks.filter(c => c.status === 'warn').length
  const tally = [fails && count(fails, 'problem'), warns && count(warns, 'warning')].filter(Boolean).join(', ')
  lines.push('', `${report.ok ? 'Ready' : 'Not ready'}${tally ? `: ${tally}` : ''}`)
  const fixes = [...checks].filter(c => c.fix).sort((a, b) => (a.status === 'fail' ? 0 : 1) - (b.status === 'fail' ? 0 : 1))
  if (fixes.length) lines.push('', 'What to do:', ...fixes.map((c, i) => `  ${i + 1}. ${c.title}: ${c.fix}`))
  if (cut) lines.push('', 'Run with --json for the full lists.')
  return lines.join('\n')
}
