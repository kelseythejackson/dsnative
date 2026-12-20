// A stand-in for the Claude API on localhost, for tests that run the real CLI: the Anthropic SDK
// talks to it through ANTHROPIC_BASE_URL, so the whole path from flags to request to result is
// exercised without network access or cost. It streams replies the way the Messages API does.
import http from 'node:http'

/**
 * startFakeClaude(reply) -> { url, requests, env, close }
 * `reply(body, index)` returns what the model says: { code, status, gaps, notes } (the JSON the
 * schema asks for), { stop_reason } with no content, or { error: { status, type, message } }.
 * `requests` collects every request body. `env` is the environment for a child process: the
 * caller's own, without any Anthropic settings, pointed at this server.
 */
export async function startFakeClaude(reply) {
  const requests = []
  const server = http.createServer((req, res) => {
    const chunks = []
    req.on('data', c => chunks.push(c))
    req.on('end', () => {
      if (req.method !== 'POST' || !req.url.startsWith('/v1/messages')) { res.writeHead(404).end(); return }
      const body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
      requests.push({ body, headers: req.headers })
      const out = reply(body, requests.length - 1)
      if (out.error) {
        res.writeHead(out.error.status, { 'content-type': 'application/json' })
        res.end(JSON.stringify({ type: 'error', error: { type: out.error.type, message: out.error.message } }))
        return
      }
      stream(res, body, out)
    })
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(undefined)))
  const url = `http://127.0.0.1:${/** @type {import('node:net').AddressInfo} */ (server.address()).port}`
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('ANTHROPIC_')))
  Object.assign(env, { ANTHROPIC_BASE_URL: url, ANTHROPIC_API_KEY: 'test-key' })
  return { url, requests, env, close: () => new Promise(resolve => server.close(resolve)) }
}

function stream(res, body, out) {
  res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache' })
  const send = (type, data) => res.write(`event: ${type}\ndata: ${JSON.stringify({ type, ...data })}\n\n`)
  const text = out.stop_reason ? null : JSON.stringify({ status: 'complete', gaps: [], notes: '', ...out })
  send('message_start', {
    message: {
      id: 'msg_test', type: 'message', role: 'assistant', model: body.model, content: [], stop_reason: null, stop_sequence: null,
      usage: { input_tokens: 1000, output_tokens: 0, cache_read_input_tokens: 0, cache_creation_input_tokens: 0 },
    },
  })
  if (text !== null) {
    send('content_block_start', { index: 0, content_block: { type: 'text', text: '' } })
    // In two pieces, as a real stream splits text.
    const half = Math.floor(text.length / 2)
    for (const piece of [text.slice(0, half), text.slice(half)]) send('content_block_delta', { index: 0, delta: { type: 'text_delta', text: piece } })
    send('content_block_stop', { index: 0 })
  }
  send('message_delta', { delta: { stop_reason: out.stop_reason || 'end_turn', stop_sequence: null }, usage: { output_tokens: 200 } })
  send('message_stop', {})
  res.end()
}
