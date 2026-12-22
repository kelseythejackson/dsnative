// Studio: a local web UI. Type a screen description, watch the attempts, see the rendered
// screen next to its code with violations and gaps; browse earlier screens and eval runs.
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { createPipeline, slugify, writeResult } from '../pipeline.js'
import { createValidator } from '../validate/index.js'
import { renderHeadless, closeBrowser } from '../render/headless.js'
import { adapterForCatalog } from '../adapters/index.js'
import { renderSettings } from '../config.js'
import { fontStyle } from '../fonts.js'

const here = path.dirname(fileURLToPath(import.meta.url))

/**
 * @param {import('../types.js').PipelineOptions & { outDir: string, port?: number, maxPreviews?: number, log?: import('../types.js').Log }} options
 */
export function startStudio({ catalog, projectRoot, outDir, policy, port = 4400, model, effort = 'medium', maxRetries = 3, callModel, maxPreviews = 20, log = _ => {} }) {
  const screensDir = path.join(outDir, 'screens')
  const evalRoot = path.join(outDir, 'eval')
  const pipelines = {}
  const adapter = adapterForCatalog(catalog)
  // A language the framework doesn't write (say, tsx for an HTML design system) falls back to its default.
  const langOf = lang => (adapter.langs.includes(lang) ? lang : adapter.defaultLang)
  const pipelineFor = lang => (pipelines[lang] ||= createPipeline({ catalog, projectRoot, policy, lang, model, effort, maxRetries, callModel }))
  const validator = createValidator({ catalog, projectRoot, policy })
  // hash -> { js, css, errors }. A React preview bundles the whole design system unminified
  // (megabytes each), so only the most recently used are kept; an evicted one is rebuilt when
  // its screen is opened again.
  const bundles = new Map()
  const usePreview = hash => {
    const b = bundles.get(hash)
    if (b) { bundles.delete(hash); bundles.set(hash, b) } // most recent last
    return b
  }
  let busy = false
  // Every API call must carry this token, which only the link the CLI prints contains. The
  // Host, Origin and Sec-Fetch checks below already stop pages in the browser; the token also
  // stops anything that reaches the port without them (another local program, a browser that
  // sends none of those headers). It travels in a custom header, which a cross-origin page
  // cannot add without a preflight the studio never answers.
  const token = crypto.randomBytes(24).toString('base64url')
  const tokenOk = given => {
    const a = Buffer.from(String(given || ''))
    const b = Buffer.from(token)
    return a.length === b.length && crypto.timingSafeEqual(a, b)
  }

  async function previewFor(code, lang) {
    // Keyed with the token, so a preview's address cannot be worked out from its code.
    const hash = crypto.createHmac('sha256', token).update(lang + '\0' + code).digest('hex').slice(0, 16)
    let b = usePreview(hash)
    // A setup module and the theme it imports can change while the studio is open.
    if (!b || policy?.setup) {
      b = await adapter.preview(code, { catalog, projectRoot, lang, ...renderSettings(policy) })
      bundles.set(hash, b)
      for (const old of bundles.keys()) { if (bundles.size <= maxPreviews) break; bundles.delete(old) }
    }
    return { hash, buildErrors: b.errors }
  }

  // Only files inside .dsnative may be read through the API.
  function readJsonInside(rel) {
    const abs = path.resolve(outDir, rel)
    if (!abs.startsWith(path.resolve(outDir) + path.sep) || !abs.endsWith('.json') || !fs.existsSync(abs)) return null
    return JSON.parse(fs.readFileSync(abs, 'utf8'))
  }

  function listScreens() {
    if (!fs.existsSync(screensDir)) return []
    return fs.readdirSync(screensDir).filter(f => f.endsWith('.json')).map(f => {
      const full = path.join(screensDir, f)
      try {
        const r = JSON.parse(fs.readFileSync(full, 'utf8'))
        return { path: path.relative(outDir, full), name: f.replace(/\.json$/, ''), description: r.description, ok: r.ok, status: r.status, gaps: r.gaps?.length || 0, attempts: r.attempts?.length || 0, mtime: fs.statSync(full).mtimeMs }
      } catch { return null }
    }).filter(Boolean).sort((a, b) => b.mtime - a.mtime)
  }

  function listEvals() {
    if (!fs.existsSync(evalRoot)) return []
    return fs.readdirSync(evalRoot).filter(d => fs.existsSync(path.join(evalRoot, d, 'results.json'))).sort().reverse().map(d => {
      const { summary, results } = JSON.parse(fs.readFileSync(path.join(evalRoot, d, 'results.json'), 'utf8'))
      return {
        stamp: d, summary,
        results: results.map(r => ({ ...r, path: r.files?.result ? path.relative(outDir, path.resolve(projectRoot, r.files.result)) : null })),
      }
    })
  }

  // Every response: no caching, no MIME sniffing, and no framing by other sites.
  const send = (res, status, body, type = 'application/json', headers = {}) => {
    res.writeHead(status, {
      'content-type': type, 'cache-control': 'no-store', 'x-content-type-options': 'nosniff',
      'content-security-policy': "frame-ancestors 'self'", ...headers,
    })
    res.end(type === 'application/json' ? JSON.stringify(body) : body)
  }
  const readBody = req => new Promise((resolve, reject) => {
    // Decoded once at the end: a character split across two chunks would otherwise be garbled.
    const chunks = []
    let bytes = 0
    req.on('data', c => {
      chunks.push(c)
      bytes += c.length
      if (bytes > 2e6) { reject(Object.assign(new Error('Request body too large.'), { status: 413 })); req.destroy() }
    })
    req.on('end', () => {
      const data = Buffer.concat(chunks).toString('utf8')
      try { resolve(data ? JSON.parse(data) : {}) } catch { reject(Object.assign(new Error('Request body is not valid JSON.'), { status: 400 })) }
    })
  })

  // The studio listens on loopback only, but a page open in the user's browser can still send
  // requests to it. Refuse anything that did not come from the studio itself:
  // - Host must name the loopback address and port, so a rebinding DNS name cannot reach us;
  // - Origin, when the browser sends one, must be the studio's own (a sandboxed preview frame
  //   sends "null" and is refused too);
  // - a POST must be JSON, which a cross-site form or no-cors request cannot send.
  const allowedOrigins = () => {
    const port = boundPort()
    return { hosts: new Set([`localhost:${port}`, `127.0.0.1:${port}`, `[::1]:${port}`]), origins: new Set([`http://localhost:${port}`, `http://127.0.0.1:${port}`, `http://[::1]:${port}`]) }
  }
  // The preview's own script and stylesheet are the exception to the cross-site rule: the
  // sandboxed frame that loads them has an opaque origin, so the browser labels those requests
  // cross-site. They are plain GETs of bundles that hold no secrets.
  function refuse(req, url) {
    const { hosts, origins } = allowedOrigins()
    if (!hosts.has(String(req.headers.host || '').toLowerCase())) return 'Unexpected Host header.'
    const origin = req.headers.origin
    if (origin !== undefined && !origins.has(origin)) return 'Cross-origin requests are not allowed.'
    const previewAsset = req.method === 'GET' && /^\/preview\/[0-9a-f]{16}\.(js|css)$/.test(url.pathname)
    if (req.headers['sec-fetch-site'] === 'cross-site' && !previewAsset) return 'Cross-site requests are not allowed.'
    if (req.method === 'POST' && !/^application\/json\b/i.test(req.headers['content-type'] || '')) return 'POST bodies must be application/json.'
    return null
  }

  const boundPort = () => /** @type {import('node:net').AddressInfo} */ (server.address()).port
  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost')
    const refusal = refuse(req, url)
    if (refusal) return send(res, 403, { error: refusal })
    if (url.pathname.startsWith('/api/') && !tokenOk(req.headers['x-dsnative-token'])) {
      return send(res, 401, { error: 'Missing or wrong studio token. Open the studio with the link the terminal printed.' })
    }
    try {
      if (req.method === 'GET' && url.pathname === '/') return send(res, 200, fs.readFileSync(path.join(here, 'ui.html'), 'utf8').replace('<!--FONTS-->', () => fontStyle()), 'text/html; charset=utf-8', { 'content-security-policy': "frame-ancestors 'none'" })

      if (req.method === 'GET' && url.pathname === '/api/info') {
        const ds = catalog.designSystem
        const allowed = Object.values(catalog.components).filter(c => c.allowed)
        return send(res, 200, {
          designSystem: { name: ds.name, version: ds.version, framework: adapter.name }, langs: adapter.langs, defaultLang: adapter.defaultLang, renderWarningRule: adapter.renderWarning?.rule || 'react-warning', components: allowed.length,
          tokens: catalog.tokens.length, model: model || 'claude-opus-5-5', maxRetries, busy,
          screens: listScreens(), evals: listEvals().map(e => ({ stamp: e.stamp, summary: e.summary })),
        })
      }

      if (req.method === 'GET' && url.pathname === '/api/result') {
        const r = readJsonInside(url.searchParams.get('path') || '')
        if (!r) return send(res, 404, { error: 'not found' })
        const lang = langOf(r.lang || path.extname(r.files?.code || r.codePath || '').slice(1))
        const preview = r.code ? await previewFor(r.code, lang) : null
        return send(res, 200, { ...r, lang, preview })
      }

      if (req.method === 'GET' && url.pathname === '/api/eval') {
        const all = listEvals()
        const stamp = url.searchParams.get('stamp')
        return send(res, 200, (stamp ? all.find(e => e.stamp === stamp) : all[0]) || null)
      }

      if (req.method === 'POST' && url.pathname === '/api/generate') {
        const body = await readBody(req)
        const description = body.description
        const lang = langOf(body.lang)
        if (!description?.trim()) return send(res, 400, { error: 'Describe the screen first.' })
        if (busy) return send(res, 409, { error: 'A generation is already running.' })
        busy = true
        // Closing the tab (or a dropped connection) stops the generation: no further model calls
        // are paid for and the studio is free for the next request.
        const stop = new AbortController()
        res.on('close', () => { if (!res.writableFinished) stop.abort() })
        res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store', connection: 'keep-alive' })
        const emit = (event, data) => { if (!stop.signal.aborted) res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`) }
        try {
          log(`generate: ${description.slice(0, 80)}`)
          const r = await pipelineFor(lang).run(description, { onEvent: e => emit('progress', e), signal: stop.signal })
          if (stop.signal.aborted) { log('generate: stopped, the studio tab disconnected'); return }
          const name = `${slugify(description)}-${Date.now().toString(36)}`
          const files = writeResult(r, { dir: screensDir, name, lang, description })
          const preview = r.code ? await previewFor(r.code, lang) : null
          emit('result', { ...r, description, lang, preview, path: path.relative(outDir, files.jsonPath) })
        } catch (e) {
          emit('failure', { error: e.message })
        } finally {
          busy = false
          res.end()
        }
        return
      }

      // Re-check code edited in the UI: validator + headless render + fresh preview.
      if (req.method === 'POST' && url.pathname === '/api/check') {
        const body = await readBody(req)
        const code = body.code
        const lang = langOf(body.lang)
        const validation = validator.validate(code || '', { lang })
        const render = validation.violations.some(v => v.rule === 'syntax-error') ? null : await renderHeadless(code, { catalog, projectRoot, lang, ...renderSettings(policy) })
        const preview = render ? await previewFor(code, lang) : null
        return send(res, 200, { validation, render, preview })
      }

      const m = url.pathname.match(/^\/preview\/([0-9a-f]{16})(\.js|\.css)?$/)
      if (req.method === 'GET' && m) {
        const b = usePreview(m[1])
        if (!b) return send(res, 404, 'Preview expired; reload the screen.', 'text/plain')
        if (m[2] === '.js') return send(res, 200, b.js, 'text/javascript; charset=utf-8')
        if (m[2] === '.css') return send(res, 200, b.css, 'text/css; charset=utf-8')
        // The page runs in a sandbox with an opaque origin, so the screen cannot call the
        // studio's API with its origin, nor read what the studio keeps for its own pages. The
        // studio's frame asks for that with sandbox="allow-scripts"; the policy's own sandbox
        // also covers the page opened in a tab of its own ("Open"). It blocks fetch, XHR,
        // WebSocket and beacons from the screen's code too.
        const studioOrigin = `http://${req.headers.host}`
        return send(res, 200, previewHtml(m[1], b, studioOrigin), 'text/html; charset=utf-8', {
          'content-security-policy': "sandbox allow-scripts; connect-src 'none'; form-action 'none'; base-uri 'none'; frame-ancestors 'self'",
        })
      }

      send(res, 404, { error: 'not found' })
    } catch (e) {
      if (!res.headersSent) send(res, e.status || 500, { error: e.message })
      else res.end()
    }
  })

  return new Promise((resolve, reject) => {
    server.on('error', reject)
    server.listen(port, '127.0.0.1', () => resolve({ url: `http://localhost:${boundPort()}`, token, openUrl: `http://localhost:${boundPort()}/?token=${token}`, close: async () => { server.close(); validator.dispose(); await Promise.all(Object.values(pipelines).map(p => p.dispose())); await closeBrowser() } }))
  })
}

// The preview page reports runtime errors to the studio frame that hosts it.
function previewHtml(hash, b, studioOrigin) {
  if (b.errors.length) return `<!doctype html><meta charset="utf-8"><pre style="font:13px ui-monospace,monospace;color:#b42318;padding:16px;white-space:pre-wrap">Build failed:\n${b.errors.map(e => e.message).join('\n').replace(/</g, '&lt;')}</pre>`
  // Custom-element libraries load in <head>, as apps include them (deferred when they are ES
  // modules); React needs its root first.
  const script = `<script${b.scriptDefer ? ' defer' : ''} src="/preview/${hash}.js"></script>`
  return `<!doctype html>
<html data-color-mode="light" data-light-theme="light"><head><meta charset="utf-8"><title>preview</title>
<link rel="stylesheet" href="/preview/${hash}.css">
<script>
window.__dsnative = { errors: [] }
addEventListener('error', e => window.__dsnative.errors.push({ kind: 'uncaught', message: String(e.error && e.error.message || e.message) }))
addEventListener('unhandledrejection', e => window.__dsnative.errors.push({ kind: 'unhandled-rejection', message: String(e.reason && e.reason.message || e.reason) }))
let last = -1
setInterval(() => { const n = window.__dsnative.errors.length; if (n !== last) { last = n; parent.postMessage({ type: 'dsnative-preview', errors: window.__dsnative.errors }, ${JSON.stringify(studioOrigin)}) } }, 300)
</script>${b.scriptInHead ? '\n' + script : ''}</head>
<body>${b.body || '<div id="root"></div>'}${b.scriptInHead ? '' : '\n' + script}
</body></html>`
}
