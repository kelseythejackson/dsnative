// Renders many components one at a time, for `dsnative doctor` and ingest's nesting check. The adapter's script defines
// window.__dsnativeProbe.mount(id, host, report) -> cleanup, and optionally shown(id, host); this
// runs it for every id and says whether each rendered something, nothing, or threw.
//
// Components share pages, a batch each, because loading the library is the slow part. Anything
// that fails in a batch is tried again on a page of its own, so one component can't take the
// blame for what another left behind. A batch cut short (an endless loop, a navigation) is
// redone the same way, one page at a time, since a page that hangs restarts the browser.
import { probeInBrowser } from './browser.js'

const BATCH = 20
const PAGES = 4
const BATCH_TIMEOUT_MS = 20_000
const SINGLE_TIMEOUT_MS = 8_000

/**
 * `retryFailed: false` skips the second try, for a caller with its own way to tell.
 * @param {{ ids: string[], scripts: string[], retryFailed?: boolean, singleTimeoutMs?: number, batchTimeoutMs?: number }} options
 * @returns {Promise<Map<string, { status: 'rendered' | 'empty' | 'failed', message?: string }>>}
 */
export async function runProbes({ ids, scripts, retryFailed = true, singleTimeoutMs = SINGLE_TIMEOUT_MS, batchTimeoutMs = BATCH_TIMEOUT_MS }) {
  const done = new Map()
  const run = async (list, timeoutMs) => {
    const { result, errors } = await probeInBrowser({ scripts, evaluate: probePage, arg: list, timeoutMs })
    for (const r of result || []) done.set(r.id, { status: r.status, ...(r.message && { message: r.message }) })
    return { finished: !!result, errors }
  }
  const batches = []
  for (let i = 0; i < ids.length; i += BATCH) batches.push(ids.slice(i, i + BATCH))
  await pool(batches, PAGES, b => run(b, batchTimeoutMs))

  if (retryFailed) await pool(ids.filter(id => done.get(id)?.status === 'failed'), PAGES, async id => {
    const first = done.get(id)
    done.delete(id)
    await run([id], singleTimeoutMs)
    if (!done.has(id)) done.set(id, first)
  })
  for (const id of ids.filter(id => !done.has(id))) {
    const { finished, errors } = await run([id], singleTimeoutMs)
    if (!finished) done.set(id, { status: 'failed', message: errors.some(e => e.kind === 'timeout') ? `Did not finish rendering within ${singleTimeoutMs / 1000}s.` : errors.map(e => e.message).join('; ') || 'The page closed while it rendered.' })
  }
  return done
}

async function pool(items, size, work) {
  const queue = [...items]
  await Promise.all(Array.from({ length: Math.min(size, queue.length) }, async () => { while (queue.length) await work(queue.shift()) }))
}

// Runs in the page.
async function probePage(ids) {
  const sleep = ms => new Promise(r => setTimeout(r, ms))
  const text = e => String((e && e.message) || e).replace(/\s+/g, ' ').trim()
  const probe = /** @type {any} */ (window).__dsnativeProbe
  let errors = []
  window.addEventListener('error', e => errors.push(text(e.error || e.message)))
  window.addEventListener('unhandledrejection', e => errors.push(text(e.reason)))
  // What the providers put on the page around nothing; a component has to add to it. Counting the
  // whole body takes in portals.
  let around = 0
  if (!probe.shown) {
    const host = document.createElement('div')
    document.body.append(host)
    const before = document.body.innerHTML.length
    const cleanup = probe.mount(null, host, () => {})
    await sleep(100)
    around = document.body.innerHTML.length - before
    cleanup?.()
    host.remove()
  }
  const out = []
  for (const id of ids) {
    errors = []
    const mine = errors
    const host = document.createElement('div')
    document.body.append(host)
    const before = document.body.innerHTML.length
    const shown = () => probe.shown ? probe.shown(id, host) : document.body.innerHTML.length - before > around
    let cleanup
    try { cleanup = probe.mount(id, host, e => mine.push(text(e))) } catch (e) { mine.push(text(e)) }
    for (let waited = 0; waited < 300 && !shown() && !mine.length; waited += 10) await sleep(10)
    await sleep(40) // effects and element updates run just after the first render
    out.push(mine.length ? { id, status: 'failed', message: mine[0].slice(0, 300) } : { id, status: shown() ? 'rendered' : 'empty' })
    try { cleanup?.() } catch { /* only rendering is being checked */ }
    host.remove()
  }
  return out
}
