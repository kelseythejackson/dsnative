// Eval runner: run every case through the full pipeline and grade it.
//   first-attempt compliance: the first answer passed the validator
//   compliance after retries:  the final answer passed the validator
//   renders:                   the final code mounted in headless Chromium without errors
//   gap cases:                 the expected gap is named in `gaps`, and the code is compliant
//                              (so the missing piece was not faked with HTML or invented parts)
// With `baseline`, the model gets the same rules but no catalog, and one attempt: what a coding
// agent does from memory, graded by the same validator.
import fs from 'node:fs'
import path from 'node:path'
import { createPipeline, writeResult } from './pipeline.js'
import { createBudget } from './generate/index.js'

/**
 * results.json and report.md are rewritten after every case, so a run that is stopped (Ctrl-C,
 * a setup problem, the spending cap) keeps what it finished; `summary.complete` says whether
 * every case ran. With `maxCostUsd`, no model call starts once the run has cost that much: cases
 * not started are listed in `summary.notRun`, and a case stopped between attempts keeps its best
 * attempt so far. Calls already in flight finish, so the total can pass the cap by at most one
 * call per concurrent case.
 * @param {import('./types.js').PipelineOptions & { cases: any[], outDir: string, concurrency?: number, maxCostUsd?: number, log?: import('./types.js').Log }} options
 */
export async function runEval({ cases, catalog, projectRoot, outDir, policy, lang, model, effort, maxRetries = 3, concurrency = 3, maxCostUsd, log = _ => {}, callModel, baseline = false }) {
  if (baseline) maxRetries = 0
  const budget = maxCostUsd === undefined ? null : createBudget(model, maxCostUsd)
  const pipeline = createPipeline({ catalog, projectRoot, policy, lang, model, effort, maxRetries, callModel, baseline })
  const results = new Array(cases.length)
  let stopped = null
  const save = () => {
    const done = results.filter(Boolean)
    const summary = {
      ...summarize(done, model, baseline),
      complete: done.length === cases.length,
      planned: cases.length,
      notRun: cases.filter((c, i) => !results[i]).map(c => c.id),
      ...(budget ? { maxCostUsd } : {}),
      ...(stopped ? { stoppedBy: stopped } : {}),
    }
    fs.mkdirSync(outDir, { recursive: true })
    writeAtomic(path.join(outDir, 'results.json'), JSON.stringify({ summary, results: done }, null, 2))
    writeAtomic(path.join(outDir, 'report.md'), renderReport(summary, done))
    return { summary, results: done }
  }
  const runCase = async i => {
    const c = cases[i]
    if (budget?.exhausted) { stopped ||= 'budget'; return }
    log(`  · ${c.id}: running${i === 0 ? ' (warms the prompt cache)' : ''}\n`)
    const r = await pipeline.run(c.prompt, { budget })
    // Another case used up the budget before this one's first call: it didn't run.
    if (r.budgetStopped && !r.attempts.length) { stopped ||= 'budget'; log(`  · ${c.id}: not run, spending cap reached\n`); return }
    const files = writeResult(r, { dir: path.join(outDir, 'screens'), name: c.id, lang: pipeline.lang, description: c.prompt })
    const g = results[i] = grade(c, r, files)
    if (r.budgetStopped) stopped ||= 'budget'
    log(`  · ${c.id}: ${g.finalCompliant ? 'valid' : 'NOT VALID'} after ${g.attempts}, render ${g.renders ? 'ok' : 'FAILED'}${c.kind === 'gap' ? `, gap ${g.gapReported ? 'named' : 'NOT NAMED'}` : g.gaps.length ? `, ${g.gaps.length} gap(s) reported` : ''}${r.budgetStopped ? ' (spending cap reached)' : ''}\n`)
    save()
  }
  // A setup problem rejects before the first model call, so it ends the run here.
  try {
    // The first case runs alone so the system prompt is cached before the others start.
    if (cases.length) await runCase(0)
    let next = 1
    const worker = async () => { while (next < cases.length) await runCase(next++) }
    await Promise.all(Array.from({ length: Math.max(0, Math.min(concurrency, cases.length - 1)) }, worker))
  } catch (e) {
    stopped = `error: ${e.message}`
    throw e
  } finally {
    await pipeline.dispose()
    save()
  }
  if (stopped === 'budget') log(`  Spending cap of $${maxCostUsd} reached at $${budget.spentUsd.toFixed(2)}.\n`)
  return save()
}

// A reader (the studio, a gallery build) never sees half a file.
function writeAtomic(file, text) {
  const tmp = `${file}.${process.pid}.tmp`
  fs.writeFileSync(tmp, text)
  fs.renameSync(tmp, file)
}

function grade(c, r, files) {
  const gapText = r.gaps.map(g => `${g.missing} ${g.neededFor}`).join(' | ').toLowerCase()
  const gapReported = c.kind === 'gap' ? (c.expectGap || []).some(k => gapText.includes(k.toLowerCase())) : null
  const renders = !!(r.render && r.render.ok && r.render.rendered)
  return {
    id: c.id,
    kind: c.kind,
    prompt: c.prompt,
    firstAttemptCompliant: r.firstAttemptOk,
    finalCompliant: r.ok,
    attempts: r.attempts.length,
    errorsPerAttempt: r.attempts.map(a => a.errors),
    rulesPerAttempt: r.attempts.map(a => [...new Set(a.violations.filter(v => v.severity === 'error').map(v => v.rule))]),
    renders,
    renderErrors: r.render?.errors?.map(e => e.message) ?? (r.code ? [] : ['no code']),
    renderWarnings: r.render?.warnings?.map(w => w.message.split('\n')[0]) ?? [],
    // null when the screen wasn't checked (it didn't render cleanly, or axe failed).
    accessibility: r.render?.accessibility?.violations?.map(v => ({ rule: v.rule, impact: v.impact, nodes: v.nodes })) ?? null,
    status: r.status,
    gaps: r.gaps,
    gapReported,
    // A gap case passes when the gap is named and nothing was faked to cover it.
    gapCorrect: c.kind === 'gap' ? gapReported && r.ok : null,
    // What the exit code counts: a build case is compliant and renders; a gap case names its gap
    // without faking it, and any code it wrote renders.
    passed: !r.error && (c.kind === 'gap' ? !!(gapReported && r.ok) && (renders || !r.code) : r.ok && renders),
    remainingViolations: r.violations.filter(v => v.severity === 'error').map(v => `${v.line}: ${v.rule}: ${v.message}`),
    warnings: r.violations.filter(v => v.severity === 'warning').map(v => `${v.line}: ${v.rule}: ${v.message}`),
    notes: r.notes,
    usage: r.usage,
    costUsd: r.costUsd,
    seconds: Math.round(r.ms / 100) / 10,
    error: r.error || null,
    files: { code: files.codePath, result: files.jsonPath },
  }
}

function summarize(results, model, baseline) {
  const n = results.length
  const pct = (k, list = results) => list.length ? Math.round(1000 * list.filter(r => r[k]).length / list.length) / 10 : null
  const gap = results.filter(r => r.kind === 'gap')
  const build = results.filter(r => r.kind === 'build')
  const withCode = results.filter(r => r.files.code)
  return {
    model: model || 'claude-opus-5-5',
    ...(baseline ? { baseline: true } : {}),
    cases: n,
    passed: results.filter(r => r.passed).length,
    firstAttemptCompliance: { pct: pct('firstAttemptCompliant'), count: results.filter(r => r.firstAttemptCompliant).length },
    complianceAfterRetries: { pct: pct('finalCompliant'), count: results.filter(r => r.finalCompliant).length },
    renders: { pct: pct('renders', withCode), count: withCode.filter(r => r.renders).length, of: withCode.length },
    gapCases: { correct: gap.filter(r => r.gapCorrect).length, reported: gap.filter(r => r.gapReported).length, of: gap.length },
    buildCasesWithGapsReported: build.filter(r => r.gaps.length).map(r => r.id),
    screensWithReactWarnings: results.filter(r => r.renderWarnings.length).map(r => r.id),
    accessibility: summarizeAccessibility(results),
    averageAttempts: n ? Math.round(10 * results.reduce((a, r) => a + r.attempts, 0) / n) / 10 : 0,
    costUsd: Math.round(1000 * results.reduce((a, r) => a + (r.costUsd || 0), 0)) / 1000,
    seconds: Math.round(results.reduce((a, r) => a + r.seconds, 0)),
    errors: results.filter(r => r.error).map(r => `${r.id}: ${r.error}`),
  }
}

// How many checked screens have WCAG A/AA issues, and which rules they break most.
function summarizeAccessibility(results) {
  const checked = results.filter(r => r.accessibility)
  const byRule = {}
  for (const r of checked) for (const v of r.accessibility) byRule[v.rule] = (byRule[v.rule] || 0) + 1
  return {
    checked: checked.length,
    withIssues: checked.filter(r => r.accessibility.length).length,
    critical: checked.filter(r => r.accessibility.some(v => v.impact === 'critical')).length,
    byRule: Object.fromEntries(Object.entries(byRule).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))),
  }
}

function renderReport(s, results) {
  const yes = b => (b === null ? '–' : b ? 'yes' : '**no**')
  const lines = []
  lines.push(`# Eval report (${s.model}${s.baseline ? ', baseline: no catalog, one attempt' : ''})`, '')
  if (!s.complete) {
    const why = s.stoppedBy === 'budget' ? `the spending cap of $${s.maxCostUsd} was reached` : s.stoppedBy ? `it stopped (${s.stoppedBy})` : 'it is still running, or was interrupted'
    lines.push(`**Incomplete:** ${s.cases} of ${s.planned} cases finished, because ${why}.${s.notRun.length ? ` Not run: ${s.notRun.join(', ')}.` : ''}`, '')
  }
  lines.push(`- Passed: **${s.passed}/${s.planned ?? s.cases}** (build cases compliant and rendering; gap cases named, nothing faked)`)
  lines.push(`- First-attempt compliance: **${s.firstAttemptCompliance.count}/${s.cases}** (${s.firstAttemptCompliance.pct}%)`)
  lines.push(`- Compliance after retries: **${s.complianceAfterRetries.count}/${s.cases}** (${s.complianceAfterRetries.pct}%)`)
  lines.push(`- Renders without errors: **${s.renders.count}/${s.renders.of}** screens with code (${s.renders.pct}%)`)
  lines.push(`- Gap cases handled correctly: **${s.gapCases.correct}/${s.gapCases.of}** (gap named and code compliant; named at all: ${s.gapCases.reported}/${s.gapCases.of})`)
  lines.push(`- Screens with render warnings left: ${s.screensWithReactWarnings.length ? s.screensWithReactWarnings.join(', ') : 'none'}`)
  const a = s.accessibility
  lines.push(`- Accessibility (WCAG A/AA, axe-core): ${a.withIssues}/${a.checked} checked screens with issues${a.critical ? `, ${a.critical} with critical ones` : ''}${a.withIssues ? ` (${Object.entries(a.byRule).map(([rule, n]) => `${rule} ×${n}`).join(', ')})` : ''}`)
  lines.push(`- Build cases that reported gaps: ${s.buildCasesWithGapsReported.length ? s.buildCasesWithGapsReported.join(', ') : 'none'}`)
  lines.push(`- Average attempts: ${s.averageAttempts} · cost $${s.costUsd} · ${s.seconds}s of model+check time`, '')
  if (s.errors.length) lines.push('**Errors:** ' + s.errors.join('; '), '')
  const a11yCell = r => (r.accessibility ? (r.accessibility.length ? `**${r.accessibility.length}**` : '0') : '–')
  lines.push('| Case | Kind | 1st attempt | Final | Attempts (errors) | Renders | A11y issues | Gap named | Status |', '|---|---|---|---|---|---|---|---|---|')
  for (const r of results) lines.push(`| ${r.id} | ${r.kind} | ${yes(r.firstAttemptCompliant)} | ${yes(r.finalCompliant)} | ${r.attempts} (${r.errorsPerAttempt.join('→')}) | ${yes(r.renders)} | ${a11yCell(r)} | ${yes(r.gapReported)} | ${r.status} |`)
  lines.push('')
  for (const r of results) {
    lines.push(`## ${r.id}`, '', `> ${r.prompt}`, '')
    if (r.rulesPerAttempt.some(x => x.length)) lines.push(`Rules hit per attempt: ${r.rulesPerAttempt.map(x => x.join(', ') || 'none').join(' → ')}`, '')
    if (r.remainingViolations.length) lines.push('Remaining violations:', ...r.remainingViolations.map(v => `- ${v}`), '')
    if (r.gaps.length) lines.push('Gaps reported:', ...r.gaps.map(g => `- **${g.missing}** (${g.kind}) for ${g.neededFor}; instead: ${g.instead}`), '')
    if (r.renderErrors.length) lines.push('Render errors:', ...r.renderErrors.map(e => `- ${e}`), '')
    if (r.renderWarnings.length) lines.push('Render warnings:', ...r.renderWarnings.map(e => `- ${e}`), '')
    if (r.accessibility?.length) lines.push('Accessibility issues:', ...r.accessibility.map(v => `- ${v.impact}: ${v.rule} (${v.nodes} element${v.nodes === 1 ? '' : 's'})`), '')
    if (r.notes) lines.push(`Notes: ${r.notes}`, '')
    if (r.files.code) lines.push(`Code: \`${r.files.code}\``, '')
  }
  return lines.join('\n')
}
