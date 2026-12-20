// Generation loop: description -> model -> validator -> (feedback -> model)* -> result.
// The validator decides compliance; the model never gets the last word. If the code still
// has errors after the retry budget, the result says so and lists them.
import Anthropic from '@anthropic-ai/sdk'
import { OUTPUT_SCHEMA } from './schema.js'
import { adapterForCatalog } from '../adapters/index.js'
import { formatViolations } from '../validate/index.js'

// Warnings worth another attempt: props the examples always set, plus the adapter's render
// warnings when it says they are the code's fault (React's own are).
const STOPPED = 'Stopped before finishing.'
const DEFAULT_RENDER_WARNING = { rule: 'react-warning', label: 'React reported while rendering', retry: true }

/**
 * Critical accessibility findings (axe-core, WCAG A/AA) as warnings for the model. Only those on
 * elements the screen writes itself: one inside a component's shadow root is the library's to
 * fix. Serious and lesser findings are reported with the render, not sent back.
 * @param {any} accessibility a render result's `accessibility`
 */
export function accessibilityWarnings(accessibility) {
  return (accessibility?.violations || [])
    .filter(v => v.impact === 'critical' && v.nodes > (v.inShadowDom || 0))
    .map(v => ({
      rule: 'accessibility', axeRule: v.rule, severity: 'warning', line: null, column: null,
      message: `${v.help} (axe ${v.rule}, critical, WCAG A/AA) on ${v.nodes} element${v.nodes === 1 ? '' : 's'}: ${v.targets.join(', ')}${v.nodes > v.targets.length ? ', …' : ''}.${v.summary ? ` ${v.summary}` : ''}`,
    }))
}

export const DEFAULT_MODEL = 'claude-opus-5-5'

// USD per million tokens. Unknown models report token counts without a cost.
const PRICES = {
  'claude-opus-5-5': { input: 4, output: 20, cacheRead: 0.2, cacheWrite: 5 },
  'claude-sonnet-5-5': { input: 2, output: 10, cacheRead: 0.1, cacheWrite: 2.5 },
}

/**
 * A spending cap shared by every call of a run. `charge` records what a call cost; `exhausted`
 * is true once the total reaches the cap. Throws for a model with no known price, since its
 * cost can't be counted.
 * @param {string} model
 * @param {number} maxUsd
 */
export function createBudget(model = DEFAULT_MODEL, maxUsd) {
  if (!PRICES[model]) throw new Error(`No price is known for ${model}, so a spending cap can't be kept. Known: ${Object.keys(PRICES).join(', ')}.`)
  let spentUsd = 0
  return {
    maxUsd,
    get spentUsd() { return spentUsd },
    get exhausted() { return spentUsd >= maxUsd },
    /** @param {number} usd */
    charge(usd) { spentUsd += usd },
  }
}

/** @typedef {ReturnType<typeof createBudget>} Budget */

export function estimateCost(model, usage) {
  const p = PRICES[model]
  if (!p) return null
  return (usage.input_tokens * p.input + usage.output_tokens * p.output +
    usage.cache_read_input_tokens * p.cacheRead + usage.cache_creation_input_tokens * p.cacheWrite) / 1e6
}

/** The default model call: streamed (long outputs), structured JSON, cached system prompt. */
export function anthropicCaller({ client = new Anthropic(), maxTokens = 32000 } = {}) {
  return async ({ model, system, messages, effort, signal }) => {
    const stream = client.messages.stream({
      model,
      max_tokens: maxTokens,
      system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }],
      messages,
      output_config: { effort, format: { type: 'json_schema', schema: OUTPUT_SCHEMA } },
    }, { signal })
    return stream.finalMessage()
  }
}

function parseOutput(message) {
  if (message.stop_reason === 'refusal') throw new GenerationError('The model declined this request.', 'refusal')
  if (message.stop_reason === 'max_tokens') throw new GenerationError('The model ran out of output tokens before finishing.', 'max_tokens')
  const text = message.content.filter(b => b.type === 'text').map(b => b.text).join('')
  try {
    const out = JSON.parse(text)
    return { status: out.status, code: stripFences(out.code || ''), gaps: out.gaps || [], notes: out.notes || '' }
  } catch {
    throw new GenerationError('The model did not return valid JSON.', 'bad_json')
  }
}

// Models sometimes wrap code in a Markdown fence even inside JSON.
function stripFences(code) {
  const m = code.trim().match(/^```[\w-]*\n([\s\S]*?)\n```$/)
  return m ? m[1] : code
}

// React formats warnings with %s placeholders; the component stack after them is what matters.
function cleanReactMessage(m) {
  return m.replace(/%s/g, '').replace(/\s+/g, ' ').slice(0, 400)
}

export class GenerationError extends Error {
  constructor(message, code) { super(message); this.code = code }
}

const score = c => (c.validation.ok ? 1e6 : 0) - c.validation.errors * 1000 - c.validation.warnings

const addUsage = (a, u) => ({
  input_tokens: a.input_tokens + (u.input_tokens || 0),
  output_tokens: a.output_tokens + (u.output_tokens || 0),
  cache_read_input_tokens: a.cache_read_input_tokens + (u.cache_read_input_tokens || 0),
  cache_creation_input_tokens: a.cache_creation_input_tokens + (u.cache_creation_input_tokens || 0),
})

/**
 * generateScreen({ description, catalog, validator, ... }) -> {
 *   ok, status, code, gaps, notes, violations, attempts: [{ ok, errors, violations, ms }],
 *   firstAttemptOk, usage, costUsd, ms, error?, environment? }
 * `environment` means a setup problem stopped the render check, so the code is unproven.
 * `ok` is the validator's verdict on the final code. On failure the code is still returned,
 * with its violations, so nothing is hidden.
 */
export async function generateScreen({
  description, catalog, validator, model = DEFAULT_MODEL, effort = 'medium', lang = 'jsx',
  maxRetries = 3, callModel = anthropicCaller(), policy, system, onEvent = _ => {},
  renderCheck = null, signal, budget = null,
}) {
  const t0 = Date.now()
  // The framework's own wording for the system prompt, the request and the retry feedback.
  const adapter = adapterForCatalog(catalog)
  const { buildSystemPrompt, buildUserPrompt, buildFeedbackPrompt } = adapter.prompts
  const renderWarning = adapter.renderWarning || DEFAULT_RENDER_WARNING
  const RETRY_WARNINGS = new Set(['usually-set-prop', ...(renderWarning.retry ? [renderWarning.rule] : [])])
  system ||= buildSystemPrompt(catalog, { policy, lang })
  /** @type {{ role: string, content: any }[]} */
  const messages = [{ role: 'user', content: [{ type: 'text', text: buildUserPrompt(description, { lang }) }] }]
  let usage = { input_tokens: 0, output_tokens: 0, cache_read_input_tokens: 0, cache_creation_input_tokens: 0 }
  const attempts = []
  let last = null
  // Each critical accessibility rule is sent back once: if the next answer still breaks it, the
  // cause is likely in the library, and another retry would only cost more.
  const accessibilityFedBack = new Set()

  for (let attempt = 1; attempt <= maxRetries + 1; attempt++) {
    if (signal?.aborted) return finish({ error: STOPPED, stopped: true })
    if (budget?.exhausted) return finish({ error: `The spending cap of $${budget.maxUsd} was reached before attempt ${attempt}.`, budgetStopped: true })
    onEvent({ type: 'request', attempt })
    const ta = Date.now()
    let message
    try {
      message = await callModel({ model, system, messages, effort, signal })
    } catch (e) {
      if (signal?.aborted) return finish({ error: STOPPED, stopped: true })
      return finish({ error: e instanceof Anthropic.APIError ? `API error ${e.status}: ${e.message}` : e.message })
    }
    const before = estimateCost(model, usage)
    usage = addUsage(usage, message.usage || {})
    budget?.charge(estimateCost(model, usage) - before)
    let out
    try { out = parseOutput(message) } catch (e) { return finish({ error: e.message }) }

    let result
    let render = null
    let setupError = null
    if (!out.code.trim()) {
      // Nothing to validate: a pure gap report ("unsupported").
      result = { ok: out.status === 'unsupported', errors: 0, warnings: 0, violations: [] }
    } else {
      result = validator.validate(out.code)
      // Only compliant code is worth rendering. A crash blocks; console errors (React's: bad
      // nesting, missing keys) are warnings, which earn a retry when the adapter says so.
      if (result.ok && renderCheck) {
        onEvent({ type: 'render', attempt })
        render = await renderCheck(out.code)
        // Not the code's fault, and nothing the model can fix: stop below, without a retry.
        if (render.environment) setupError = render.errors.map(e => e.message).join('\n')
        const extra = setupError ? [] : [
          ...render.errors.map(e => ({ rule: 'render-error', severity: 'error', message: `Rendering failed: ${e.message}`, line: null, column: null })),
          ...render.warnings.map(w => ({ rule: renderWarning.rule, severity: 'warning', message: `${renderWarning.label}: ${cleanReactMessage(w.message)}`, line: null, column: null })),
          ...accessibilityWarnings(render.accessibility),
        ]
        const violations = [...result.violations, ...extra]
        const errors = violations.filter(v => v.severity === 'error').length
        result = { ...result, ok: errors === 0, errors, warnings: violations.filter(v => v.severity === 'warning').length, violations }
      }
    }
    attempts.push({ attempt, code: out.code, ok: result.ok, errors: result.errors, warnings: result.warnings, violations: result.violations, status: out.status, gaps: out.gaps.length, ms: Date.now() - ta })
    const candidate = { ...out, validation: result, render, attempt }
    // Keep the best answer so far: compliant beats non-compliant, then fewer warnings. A retry
    // for React warnings must never replace compliant code with something worse.
    if (!last || score(candidate) >= score(last)) last = candidate
    onEvent({ type: 'validated', attempt, ok: result.ok, errors: result.errors })
    if (setupError) return finish({ error: `The screen could not be rendered: ${setupError}`, environment: true })
    const retryWarnings = result.violations.some(v => v.severity === 'warning' && (RETRY_WARNINGS.has(v.rule) || (v.rule === 'accessibility' && !accessibilityFedBack.has(v.axeRule))))
    if ((result.ok && !retryWarnings) || attempt > maxRetries) break

    // Feed the violations back. Keep the whole assistant turn (thinking included).
    messages.push({ role: 'assistant', content: message.content })
    const formatted = formatViolations(result.violations.filter(v => v.severity !== 'info' && (v.severity === 'error' || RETRY_WARNINGS.has(v.rule) || v.rule === 'accessibility' || !result.ok)))
    for (const v of result.violations) if (v.rule === 'accessibility') accessibilityFedBack.add(v.axeRule)
    messages.push({ role: 'user', content: [{ type: 'text', text: buildFeedbackPrompt(result.violations, formatted) }] })
  }
  return finish({})

  /**
   * @param {{ error?: string, stopped?: boolean, environment?: boolean, budgetStopped?: boolean }} outcome
   */
  function finish({ error, stopped, environment, budgetStopped }) {
    const v = last?.validation
    return {
      // A cap that stops the retries leaves the best attempt so far to stand on its own.
      ok: (!error || !!budgetStopped) && !!v?.ok,
      status: last?.status ?? null,
      code: last?.code ?? '',
      gaps: last?.gaps ?? [],
      notes: last?.notes ?? '',
      violations: v?.violations ?? [],
      render: last?.render ?? null,
      attempts,
      firstAttemptOk: attempts[0]?.ok ?? false,
      chosenAttempt: last?.attempt ?? null,
      usage,
      costUsd: estimateCost(model, usage),
      model,
      ms: Date.now() - t0,
      ...(error ? { error } : {}),
      ...(stopped ? { stopped: true } : {}),
      ...(environment ? { environment: true } : {}),
      ...(budgetStopped ? { budgetStopped: true } : {}),
    }
  }
}
