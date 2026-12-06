// Render the catalog as a single self-contained, browsable HTML page for human review.
import fs from 'node:fs'
import path from 'node:path'

export function writeCatalogReport(catalog, outPath) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, renderCatalogReport(catalog))
}

export function renderCatalogReport(catalog) {
  const data = JSON.stringify(catalog).replace(/</g, '\\u003c')
  const title = `${catalog.designSystem.name}@${catalog.designSystem.version} catalog`
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>
:root {
  --bg: #f7f7f5; --panel: #ffffff; --ink: #1c1c1a; --muted: #6b6b66; --line: #e4e3df;
  --accent: #2f5bd3; --accent-soft: #e8eefc; --ok: #1d7a46; --ok-soft: #e3f3ea;
  --warn: #9a5b00; --warn-soft: #fbf0dc; --bad: #b42318; --bad-soft: #fbe9e7;
  --mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
* { box-sizing: border-box; }
body { margin: 0; font: 14px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif; color: var(--ink); background: var(--bg); }
header.top { display: flex; align-items: baseline; gap: 16px; padding: 14px 24px; border-bottom: 1px solid var(--line); background: var(--panel); position: sticky; top: 0; z-index: 2; }
header.top h1 { font-size: 16px; margin: 0; font-weight: 650; }
header.top .meta { color: var(--muted); font-size: 13px; }
nav.tabs { margin-left: auto; display: flex; gap: 4px; }
nav.tabs button { border: 1px solid transparent; background: none; padding: 6px 12px; border-radius: 6px; font: inherit; color: var(--muted); cursor: pointer; }
nav.tabs button[aria-selected="true"] { background: var(--accent-soft); color: var(--accent); font-weight: 600; }
.layout { display: grid; grid-template-columns: 300px 1fr; min-height: calc(100vh - 53px); }
aside { border-right: 1px solid var(--line); background: var(--panel); padding: 12px; position: sticky; top: 53px; height: calc(100vh - 53px); overflow: auto; }
aside input[type=search] { width: 100%; padding: 8px 10px; border: 1px solid var(--line); border-radius: 6px; font: inherit; }
.filters { display: flex; flex-wrap: wrap; gap: 6px; margin: 10px 0; }
.filters label { font-size: 12px; color: var(--muted); display: flex; gap: 4px; align-items: center; }
ul.list { list-style: none; margin: 0; padding: 0; }
ul.list li { padding: 5px 8px; border-radius: 5px; cursor: pointer; display: flex; justify-content: space-between; gap: 8px; align-items: center; }
ul.list li:hover { background: var(--bg); }
ul.list li[aria-current="true"] { background: var(--accent-soft); color: var(--accent); }
ul.list li.sub { padding-left: 22px; font-size: 13px; }
ul.list .count { font-size: 11px; color: var(--muted); }
main { padding: 24px 32px 80px; max-width: 1100px; }
h2 { font-size: 22px; margin: 0 0 4px; }
h3 { font-size: 14px; text-transform: uppercase; letter-spacing: .04em; color: var(--muted); margin: 28px 0 10px; font-weight: 600; }
.badge { display: inline-block; font-size: 11px; padding: 1px 7px; border-radius: 999px; border: 1px solid var(--line); color: var(--muted); white-space: nowrap; }
.badge.stable { background: var(--ok-soft); color: var(--ok); border-color: transparent; }
.badge.experimental { background: var(--warn-soft); color: var(--warn); border-color: transparent; }
.badge.deprecated, .badge.excluded { background: var(--bad-soft); color: var(--bad); border-color: transparent; }
.badge.provider { background: #eee; color: #555; border-color: transparent; }
code, pre { font-family: var(--mono); font-size: 12.5px; }
code.inline { background: var(--bg); padding: 1px 5px; border-radius: 4px; border: 1px solid var(--line); }
table { width: 100%; border-collapse: collapse; background: var(--panel); border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }
th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid var(--line); vertical-align: top; }
th { font-size: 12px; color: var(--muted); font-weight: 600; background: #fafaf8; }
tr:last-child td { border-bottom: none; }
td .desc { color: var(--muted); font-size: 13px; margin-top: 2px; white-space: pre-line; }
.values { display: flex; flex-wrap: wrap; gap: 4px; }
.values code { background: var(--accent-soft); color: var(--accent); padding: 0 6px; border-radius: 4px; }
.values code.used::after { content: attr(data-n); font-size: 10px; margin-left: 4px; opacity: .7; }
.panel { background: var(--panel); border: 1px solid var(--line); border-radius: 8px; padding: 14px 16px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px; }
.stat .n { font-size: 26px; font-weight: 650; }
.stat .l { color: var(--muted); font-size: 12px; }
pre.code { background: #1e1f22; color: #e6e6e6; padding: 14px; border-radius: 8px; overflow: auto; max-height: 420px; margin: 6px 0 0; }
.example { margin-bottom: 18px; }
.example .head { display: flex; gap: 8px; align-items: center; font-size: 12px; color: var(--muted); }
.issues { color: var(--bad); font-size: 12px; }
.rule { padding: 10px 12px; border-radius: 8px; font-size: 13px; }
.rule.strong { background: var(--ok-soft); }
.rule.weak { background: var(--warn-soft); }
.rule.none { background: var(--bg); border: 1px solid var(--line); }
.kv { display: flex; flex-wrap: wrap; gap: 6px; }
.kv span { background: var(--bg); border: 1px solid var(--line); border-radius: 4px; padding: 1px 6px; font-size: 12px; font-family: var(--mono); }
.swatch { width: 18px; height: 18px; border-radius: 4px; border: 1px solid rgba(0,0,0,.15); display: inline-block; vertical-align: middle; margin-right: 8px; }
details summary { cursor: pointer; color: var(--accent); font-size: 13px; }
.muted { color: var(--muted); }
.hidden { display: none !important; }
</style>
</head>
<body>
<header class="top">
  <h1>${escapeHtml(title)}</h1>
  <span class="meta" id="meta"></span>
  <nav class="tabs" role="tablist">
    <button role="tab" data-tab="components" aria-selected="true">Components</button>
    <button role="tab" data-tab="tokens" aria-selected="false">Tokens</button>
    <button role="tab" data-tab="quality" aria-selected="false">Catalog quality</button>
  </nav>
</header>
<div class="layout" id="view-components">
  <aside>
    <input type="search" id="q" placeholder="Search components and props" aria-label="Search components">
    <div class="filters">
      <label><input type="checkbox" data-status="stable" checked> stable</label>
      <label><input type="checkbox" data-status="experimental" checked> experimental</label>
      <label><input type="checkbox" data-status="deprecated"> deprecated</label>
      <label><input type="checkbox" data-status="provider"> providers</label>
    </div>
    <ul class="list" id="list"></ul>
  </aside>
  <main id="detail"></main>
</div>
<div id="view-tokens" class="hidden"><main id="tokens"></main></div>
<div id="view-quality" class="hidden"><main id="quality"></main></div>
<script id="catalog" type="application/json">${data}</script>
<script>
const C = JSON.parse(document.getElementById('catalog').textContent)
const comps = Object.values(C.components)
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const statusOf = c => c.role === 'provider' ? 'provider' : c.status
document.getElementById('meta').textContent = C.quality.allowedComponents + ' usable components · ' + C.quality.propsTotal + ' props · ' + C.tokens.length + ' tokens · props from ' + C.designSystem.propSource

function renderList() {
  const q = document.getElementById('q').value.trim().toLowerCase()
  const show = new Set([...document.querySelectorAll('.filters input:checked')].map(i => i.dataset.status))
  const items = comps.filter(c => show.has(statusOf(c)) && (!q || c.id.toLowerCase().includes(q) || c.props.some(p => p.name.toLowerCase().includes(q))))
    .sort((a, b) => a.id.localeCompare(b.id))
  document.getElementById('list').innerHTML = items.map(c =>
    '<li data-id="' + esc(c.id) + '" class="' + (c.parentId ? 'sub' : '') + '"' + (c.id === current ? ' aria-current="true"' : '') + '><span>' + esc(c.parentId ? c.id.replace(/^.*\\./, '.') : c.id) + '</span>' +
    (statusOf(c) !== 'stable' ? '<span class="badge ' + statusOf(c) + '">' + statusOf(c) + '</span>' : '<span class="count">' + c.props.length + '</span>') + '</li>').join('')
}
let current = null
function valueChips(p, used) {
  if (!p.values || !p.values.length) return ''
  return '<div class="values">' + p.values.map(v => { const n = used && used[String(v)]; return '<code' + (n ? ' class="used" data-n="×' + n + '"' : '') + '>' + esc(v) + '</code>' }).join('') +
    (p.kind === 'string' ? '<span class="muted" style="font-size:12px">or any string</span>' : '') + '</div>'
}
function renderDetail(id) {
  current = id
  const c = C.components[id]
  const st = statusOf(c)
  const inherited = c.inheritedPropsSet ? C.attributeSets[c.inheritedPropsSet] : []
  const subs = comps.filter(x => x.parentId === id)
  let h = '<h2>' + esc(c.name) + '</h2>'
  h += '<div style="display:flex;gap:8px;align-items:center;margin-bottom:8px"><span class="badge ' + st + '">' + st + '</span>' +
    (c.allowed ? '' : '<span class="badge excluded">not used for generation</span>') +
    '<code class="inline">import { ' + esc(c.exportName) + ' } from \\'' + esc(c.importPath) + '\\'</code></div>'
  if (c.deprecatedMessage) h += '<p class="issues">Deprecated: ' + esc(c.deprecatedMessage) + '</p>'
  if (c.description) h += '<p>' + esc(c.description) + '</p>'
  if (subs.length) h += '<p class="muted">Subcomponents: ' + subs.map(s => '<a href="#" data-go="' + esc(s.id) + '">' + esc(s.name) + '</a>').join(', ') + '</p>'

  h += '<h3>Props (' + c.props.length + ' own' + (inherited.length ? ' + ' + inherited.length + ' inherited HTML/ARIA' : '') + ')</h3>'
  if (c.props.length) {
    h += '<table><thead><tr><th style="width:24%">Prop</th><th style="width:14%">Kind</th><th>Values / type</th></tr></thead><tbody>'
    for (const p of c.props) {
      const used = c.usage?.propValues?.[p.name]
      const policy = C.policy.escapeHatchProps.includes(p.name) ? '<span class="badge deprecated">escape hatch: banned</span>' :
        (C.policy.polymorphicProps || []).includes(p.name) && p.kind !== 'enum' ? '<span class="badge deprecated">open polymorphic: banned</span>' : ''
      h += '<tr><td><code>' + esc(p.name) + '</code>' + (p.required ? ' <span class="badge">required</span>' : '') +
        (p.deprecated ? ' <span class="badge deprecated">deprecated</span>' : '') + (p.responsive ? ' <span class="badge">responsive</span>' : '') +
        (p.scale ? ' <span class="badge">' + p.scale + ' scale</span>' : '') + ' ' + policy + '</td>' +
        '<td>' + esc(p.kind) + (p.default != null ? '<div class="desc">default: <code>' + esc(p.default) + '</code></div>' : '') + '</td>' +
        '<td>' + (valueChips(p, used) || '<code>' + esc(p.type) + '</code>') + (p.description ? '<div class="desc">' + esc(p.description) + '</div>' : '') + '</td></tr>'
    }
    h += '</tbody></table>'
  } else h += '<p class="muted">No own props.</p>'
  if (inherited.length) h += '<details style="margin-top:8px"><summary>Inherited HTML/ARIA props' + (c.openProps ? ' (types accept any prop; validator allows global HTML attributes)' : '') + '</summary><div class="kv" style="margin-top:8px">' + inherited.map(n => '<span>' + esc(n) + '</span>').join('') + '</div></details>'
  if (c.propsSeenInStoriesButNotInTypes) h += '<p class="issues" style="margin-top:8px">Used in stories but not in the published types: ' + Object.entries(c.propsSeenInStoriesButNotInTypes).map(([k, v]) => esc(k) + ' (×' + v + ')').join(', ') + '</p>'

  h += '<h3>Composition</h3>'
  if (c.rules) {
    const r = c.rules
    if (r.requiresAncestor && r.evidence === 'stories') h += '<div class="rule strong">Must be placed inside <b>' + esc(r.requiresAncestor) + '</b>. Observed in all ' + r.observed + ' uses in stories. <b>Validator: error.</b></div>'
    else if (r.requiresAncestor && r.evidence === 'stories-mostly') h += '<div class="rule weak">Should be placed inside <b>' + esc(r.requiresAncestor) + '</b>. Inside it in ' + r.insideParent + ' of ' + r.observed + ' uses. <b>Validator: warning.</b></div>'
    else if (r.requiresAncestor) h += '<div class="rule weak">Probably belongs inside <b>' + esc(r.requiresAncestor) + '</b> (naming convention only; no story uses it). <b>Validator: warning.</b></div>'
    else h += '<div class="rule none">No placement rule enforced. ' + esc(r.note || '') + (r.counterexamples ? '<div class="muted" style="font-size:12px;margin-top:4px">e.g. ' + r.counterexamples.map(esc).join(', ') + '</div>' : '') + '</div>'
  } else h += '<p class="muted">Top-level component: no placement rule.</p>'
  if (c.usage && (Object.keys(c.usage.parents).length || Object.keys(c.usage.children).length)) {
    h += '<div class="grid" style="margin-top:10px"><div class="panel"><div class="muted" style="font-size:12px;margin-bottom:6px">Seen inside</div><div class="kv">' + Object.entries(c.usage.parents).map(([k, v]) => '<span>' + esc(k) + ' ×' + v + '</span>').join('') + '</div></div>' +
      '<div class="panel"><div class="muted" style="font-size:12px;margin-bottom:6px">Seen containing</div><div class="kv">' + (Object.entries(c.usage.children).map(([k, v]) => '<span>' + esc(k) + ' ×' + v + '</span>').join('') || '<span class="muted">nothing</span>') + '</div></div></div>'
  }

  h += '<h3>Usage examples (' + c.examples.length + ' picked from ' + (c.usage?.stories || 0) + ' stories)</h3>'
  if (!c.examples.length) h += '<p class="muted">No stories or docs use this component.</p>'
  for (const exId of c.examples) {
    const ex = C.examples[exId]; if (!ex) continue
    h += '<div class="example"><div class="head"><span class="badge ' + (ex.clean ? 'stable' : 'deprecated') + '">' + (ex.clean ? 'on-system' : 'has off-system parts') + '</span><span>' + esc(ex.id) + '</span></div>' +
      (ex.issues.length ? '<div class="issues">' + ex.issues.map(esc).join(' · ') + '</div>' : '') + '<pre class="code">' + esc(ex.code) + '</pre></div>'
  }
  document.getElementById('detail').innerHTML = h
  renderList()
  window.scrollTo({ top: 0 })
}

function renderTokens() {
  const byCat = {}
  for (const t of C.tokens) (byCat[t.category] ||= []).push(t)
  let h = '<h2>Tokens</h2><p class="muted">' + C.tokens.length + ' tokens. Default theme: <b>' + esc(C.tokenThemes.default) + '</b>. ' + (C.tokenThemes.themes.length ? 'Themes: ' + C.tokenThemes.themes.map(esc).join(', ') + '.' : '') + '</p>'
  h += '<input type="search" id="tq" placeholder="Filter tokens" style="padding:8px 10px;border:1px solid var(--line);border-radius:6px;width:320px;font:inherit">'
  for (const [cat, list] of Object.entries(byCat).sort()) {
    h += '<h3>' + esc(cat) + ' (' + list.length + ')</h3><table class="tok"><thead><tr><th style="width:42%">Token</th><th>Value (' + esc(C.tokenThemes.default) + ')</th><th style="width:14%">Tier</th></tr></thead><tbody>'
    for (const t of list.slice(0, 400)) {
      const sw = cat === 'color' && /^(#|rgb|hsl|oklch)/.test(t.value) ? '<span class="swatch" style="background:' + esc(t.value) + '"></span>' : ''
      h += '<tr data-name="' + esc(t.name.toLowerCase()) + '"><td><code>' + esc(t.cssVar) + '</code></td><td>' + sw + '<code>' + esc(t.value) + '</code>' + (t.themes ? ' <span class="muted" style="font-size:12px">· varies by theme</span>' : '') + '</td><td>' + esc(t.tier || '') + '</td></tr>'
    }
    if (list.length > 400) h += '<tr><td colspan="3" class="muted">…' + (list.length - 400) + ' more</td></tr>'
    h += '</tbody></table>'
  }
  const el = document.getElementById('tokens'); el.innerHTML = h
  el.querySelector('#tq').addEventListener('input', e => { const q = e.target.value.toLowerCase(); el.querySelectorAll('tr[data-name]').forEach(r => r.classList.toggle('hidden', q && !r.dataset.name.includes(q))) })
}

function renderQuality() {
  const q = C.quality
  const pct = (a, b) => b ? Math.round(100 * a / b) + '%' : '–'
  const stat = (n, l) => '<div class="panel stat"><div class="n">' + n + '</div><div class="l">' + l + '</div></div>'
  let h = '<h2>Catalog quality</h2><p class="muted">Built in ' + (q.buildMs / 1000).toFixed(1) + 's from ' + esc(C.designSystem.source) + '. Entry points: ' + C.designSystem.entryPoints.map(e => esc(e.importPath) + ' (' + e.status + ')').join(', ') + '.</p>'
  h += '<div class="grid">' + stat(q.allowedComponents, 'components usable for generation (of ' + q.components + ' found)') + stat(q.propsTotal, 'own props on usable components') +
    stat(pct(q.propsWithDescription, q.propsTotal), 'props with a description') + stat(pct(q.allowedWithExamples, q.allowedComponents), 'usable components with examples') +
    stat(pct(q.allowedWithCleanExamples, q.allowedComponents), 'with at least one fully on-system example') + stat(q.stories + ' / ' + q.cleanStories, 'stories parsed / fully on-system') +
    stat(q.storyValueMismatchCount, 'story prop values outside the typed variants') + stat(q.tokens, 'tokens') + '</div>'
  h += '<h3>Components by status</h3><div class="kv">' + Object.entries(q.byStatus).map(([k, v]) => '<span>' + k + ': ' + v + '</span>').join('') + '</div>'
  h += '<h3>Props by kind</h3><div class="kv">' + Object.entries(q.propsByKind).sort((a, b) => b[1] - a[1]).map(([k, v]) => '<span>' + k + ': ' + v + '</span>').join('') + '</div>'
  h += '<h3>Tokens by category</h3><div class="kv">' + Object.entries(q.tokensByCategory).sort((a, b) => b[1] - a[1]).map(([k, v]) => '<span>' + k + ': ' + v + '</span>').join('') + '</div>'
  const disagreements = comps.filter(c => c.allowed && c.propsSeenInStoriesButNotInTypes)
  h += '<h3>Stories vs published types (' + disagreements.length + ')</h3><p class="muted">Props used in stories that the published types do not declare. The catalog follows the types; the validator will reject these.</p><table><tbody>' +
    disagreements.map(c => '<tr><td><a href="#" data-go="' + esc(c.id) + '">' + esc(c.id) + '</a></td><td>' + Object.entries(c.propsSeenInStoriesButNotInTypes).map(([k, v]) => '<code>' + esc(k) + '</code> ×' + v).join(', ') + '</td></tr>').join('') + '</tbody></table>'
  const weak = comps.filter(c => c.allowed && c.rules && c.rules.evidence !== 'stories')
  h += '<h3>Weaker composition rules (' + weak.length + ')</h3><table><tbody>' + weak.map(c => '<tr><td><a href="#" data-go="' + esc(c.id) + '">' + esc(c.id) + '</a></td><td>' + esc(c.rules.evidence) + '</td><td>' + esc(c.rules.requiresAncestor ? 'inside ' + c.rules.requiresAncestor + ' (warning)' : (c.rules.note || 'no rule')) + '</td></tr>').join('') + '</tbody></table>'
  h += '<h3>Usable components with no examples (' + q.allowedWithoutExamples.length + ')</h3><div class="kv">' + q.allowedWithoutExamples.map(id => '<span>' + esc(id) + '</span>').join('') + '</div>'
  if (q.diagnostics.length) h += '<h3>Diagnostics</h3><pre class="code">' + esc(q.diagnostics.join('\\n')) + '</pre>'
  document.getElementById('quality').innerHTML = h
}

document.getElementById('q').addEventListener('input', renderList)
document.querySelectorAll('.filters input').forEach(i => i.addEventListener('change', renderList))
document.getElementById('list').addEventListener('click', e => { const li = e.target.closest('li'); if (li) renderDetail(li.dataset.id) })
document.addEventListener('click', e => { const a = e.target.closest('[data-go]'); if (a) { e.preventDefault(); showTab('components'); renderDetail(a.dataset.go) } })
function showTab(name) {
  document.querySelectorAll('nav.tabs button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === name)))
  for (const v of ['components', 'tokens', 'quality']) document.getElementById('view-' + v).classList.toggle('hidden', v !== name)
  if (name === 'tokens' && !document.getElementById('tokens').innerHTML) renderTokens()
  if (name === 'quality' && !document.getElementById('quality').innerHTML) renderQuality()
}
document.querySelectorAll('nav.tabs button').forEach(b => b.addEventListener('click', () => showTab(b.dataset.tab)))
renderList()
renderDetail(C.components.Button ? 'Button' : comps.find(c => c.allowed)?.id || comps[0].id)
</script>
</body>
</html>`
}

function escapeHtml(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])) }
