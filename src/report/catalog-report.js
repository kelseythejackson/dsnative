// Render the catalog as a single self-contained, browsable HTML page for human review.
import fs from 'node:fs'
import path from 'node:path'
import { fontStyle } from '../fonts.js'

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
${fontStyle()}
<script>(() => { const t = localStorage.getItem('dsnative-theme'); if (t) document.documentElement.dataset.theme = t })()</script>
<style>
/* dsnative / Soft Studio tokens, shared with the studio UI */
:root {
  color-scheme: light;
  --board: #ECE8FC; --bg: #F6F4FF; --surface: #FFFFFF; --surface2: #EFEBFF;
  --text: #231B45; --muted: #6B6490; --border: #DDD6F5;
  --primary: #5B3FD6; --primary-hover: #4A30BF; --on-primary: #FFFFFF;
  --secondary: #DDF5EA; --on-secondary: #1C4D3A;
  --pass: #1E9E6A; --gap: #C9711E; --fail: #D93F5C; --info: #3F7FE0;
  --code-bg: #2A2150; --code-text: #E6E1FF; --focus: #B7A6FF;
  --shadow: 0 10px 28px -6px rgb(91 63 214 / .14); --tint: 12%;
}
:root[data-theme="dark"] { color-scheme: dark;
  --board: #110D22; --bg: #17122C; --surface: #211A3D; --surface2: #2A2250;
  --text: #EFEBFF; --muted: #A79FCB; --border: #3B3266;
  --primary: #A08BFF; --primary-hover: #B6A6FF; --on-primary: #170F33;
  --secondary: #173D31; --on-secondary: #9FEACB;
  --pass: #4FD39A; --gap: #F2A85E; --fail: #FF7D95; --info: #7EABFF;
  --code-bg: #0E0A1D; --code-text: #E6E1FF; --focus: #D2C6FF;
  --shadow: 0 10px 28px -6px rgb(0 0 0 / .45); --tint: 20%;
}
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { color-scheme: dark;
  --board: #110D22; --bg: #17122C; --surface: #211A3D; --surface2: #2A2250;
  --text: #EFEBFF; --muted: #A79FCB; --border: #3B3266;
  --primary: #A08BFF; --primary-hover: #B6A6FF; --on-primary: #170F33;
  --secondary: #173D31; --on-secondary: #9FEACB;
  --pass: #4FD39A; --gap: #F2A85E; --fail: #FF7D95; --info: #7EABFF;
  --code-bg: #0E0A1D; --code-text: #E6E1FF; --focus: #D2C6FF;
  --shadow: 0 10px 28px -6px rgb(0 0 0 / .45); --tint: 20%;
} }
:root {
  --pass-soft: color-mix(in srgb, var(--pass) var(--tint), var(--surface));
  --fail-soft: color-mix(in srgb, var(--fail) var(--tint), var(--surface));
  --gap-soft: color-mix(in srgb, var(--gap) var(--tint), var(--surface));
  --primary-soft: color-mix(in srgb, var(--primary) var(--tint), var(--surface));
  --r-sm: 10px; --r-md: 14px; --r-lg: 22px; --r-pill: 999px;
  --display: "Instrument Sans", ui-sans-serif, system-ui, sans-serif;
  --body: "Manrope", ui-sans-serif, system-ui, sans-serif;
  --mono: "DM Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  --head-h: 65px;
}
* { box-sizing: border-box; }
body { margin: 0; font: 400 14px/1.55 var(--body); color: var(--text); background: var(--bg); -webkit-font-smoothing: antialiased; }
button, input { font: inherit; color: inherit; }
:focus-visible { outline: 3px solid var(--focus); outline-offset: 2px; }
a { color: var(--primary); text-decoration-thickness: 1px; text-underline-offset: 2px; }
header.top { display: flex; align-items: center; gap: 16px; padding: 0 28px; height: var(--head-h); border-bottom: 1px solid var(--border); background: var(--surface); position: sticky; top: 0; z-index: 2; }
header.top .brand { font: 600 21px/1 var(--display); letter-spacing: -.02em; }
header.top h1 { font: 12px var(--mono); margin: 0; color: var(--muted); border: 1px solid var(--border); border-radius: var(--r-pill); padding: 6px 12px; display: inline-flex; align-items: center; gap: 8px; white-space: nowrap; }
header.top h1::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: var(--pass); }
header.top .meta { color: var(--muted); font-size: 12px; margin-left: auto; text-align: right; }
nav.tabs { display: flex; gap: 4px; }
nav.tabs button { border: 0; background: none; padding: 9px 16px; border-radius: var(--r-pill); color: var(--muted); font-weight: 600; cursor: pointer; }
nav.tabs button:hover { color: var(--text); }
nav.tabs button[aria-selected="true"] { background: var(--primary); color: var(--on-primary); }
.theme { border: 1px solid var(--border); background: var(--surface); border-radius: var(--r-pill); width: 34px; height: 34px; display: grid; place-items: center; color: var(--muted); cursor: pointer; flex: none; }
.theme:hover { color: var(--primary); border-color: var(--primary); }
.theme svg { width: 16px; height: 16px; }
.layout { display: grid; grid-template-columns: 300px 1fr; gap: 0; }
aside { padding: 20px 0 20px 20px; position: sticky; top: var(--head-h); height: calc(100vh - var(--head-h)); display: flex; flex-direction: column; }
aside .box { background: var(--surface); border: 1px solid var(--border); border-radius: var(--r-lg); box-shadow: var(--shadow); padding: 12px; display: flex; flex-direction: column; min-height: 0; flex: 1; }
input[type=search] { width: 100%; padding: 10px 14px; border: 1px solid var(--border); border-radius: var(--r-pill); background: var(--surface); }
input[type=search]::placeholder { color: var(--muted); }
input[type=search]:focus { outline: 3px solid var(--focus); outline-offset: 0; border-color: var(--primary); }
.filters { display: flex; flex-wrap: wrap; gap: 6px; margin: 10px 0; }
.filters label { font-size: 12px; font-weight: 600; color: var(--muted); display: inline-flex; gap: 6px; align-items: center; padding: 4px 10px 4px 8px; border-radius: var(--r-pill); background: var(--surface2); cursor: pointer; }
.filters label:has(input:checked) { background: var(--primary-soft); color: var(--primary); }
.filters input { accent-color: var(--primary); margin: 0; }
ul.list { list-style: none; margin: 0; padding: 0; overflow: auto; flex: 1; }
ul.list li { padding: 7px 10px; border-radius: var(--r-sm); cursor: pointer; display: flex; justify-content: space-between; gap: 8px; align-items: center; font-weight: 600; font-size: 13.5px; }
ul.list li:hover { background: var(--bg); }
ul.list li[aria-current="true"] { background: var(--surface2); color: var(--primary); }
ul.list li.sub { padding-left: 24px; font-size: 13px; font-weight: 400; }
ul.list .count { font: 11px var(--mono); color: var(--muted); }
main { padding: 28px 36px 80px; max-width: 1140px; }
h2 { font: 600 30px/1.12 var(--display); letter-spacing: -.015em; margin: 0 0 10px; }
h3 { font: 600 20px/1.24 var(--display); letter-spacing: -.005em; margin: 36px 0 12px; }
p { max-width: 72ch; }
.badge { display: inline-flex; align-items: center; font-size: 12px; font-weight: 600; padding: 2px 10px; border-radius: var(--r-pill); background: var(--surface2); color: var(--muted); white-space: nowrap; vertical-align: 1px; }
.badge.stable { background: var(--pass-soft); color: var(--pass); }
.badge.experimental { background: var(--gap-soft); color: var(--gap); }
.badge.deprecated, .badge.excluded { background: var(--fail-soft); color: var(--fail); }
.badge.provider { background: var(--surface2); color: var(--muted); }
code, pre { font-family: var(--mono); font-size: 12.5px; }
code.inline { background: var(--surface2); padding: 3px 10px; border-radius: var(--r-pill); }
table { width: 100%; border-collapse: separate; border-spacing: 0; background: var(--surface); border: 1px solid var(--border); border-radius: var(--r-lg); overflow: hidden; box-shadow: var(--shadow); }
th, td { text-align: left; padding: 12px 16px; border-bottom: 1px solid var(--border); vertical-align: top; }
th { font-size: 12.5px; color: var(--muted); font-weight: 600; background: var(--surface2); }
tr:last-child td { border-bottom: none; }
td > code:first-child { color: var(--primary); font-weight: 400; }
td .desc { color: var(--muted); font-size: 13px; margin-top: 4px; white-space: pre-line; }
.values { display: flex; flex-wrap: wrap; gap: 4px; align-items: center; }
.values code { background: var(--primary-soft); color: var(--primary); padding: 1px 8px; border-radius: var(--r-pill); }
.values code.used::after { content: attr(data-n); font-size: 10px; margin-left: 4px; opacity: .7; }
.panel { background: var(--surface); border: 1px solid var(--border); border-radius: var(--r-lg); padding: 16px 18px; box-shadow: var(--shadow); }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }
.stat .n { font: 600 30px/1.04 var(--display); letter-spacing: -.015em; }
.stat .l { color: var(--muted); font-size: 12.5px; margin-top: 8px; }
pre.code { background: var(--code-bg); color: var(--code-text); padding: 16px 18px; border-radius: var(--r-md); overflow: auto; max-height: 420px; margin: 8px 0 0; line-height: 1.8; }
.example { margin-bottom: 20px; }
.example .head { display: flex; gap: 10px; align-items: center; font: 12px var(--mono); color: var(--muted); }
.issues { color: var(--fail); font-size: 12.5px; margin-top: 6px; }
.rule { padding: 14px 16px 14px 18px; border-radius: var(--r-md); font-size: 13.5px; border: 1px solid var(--border); border-left: 3px solid var(--muted); background: var(--surface); }
.rule.strong { border-left-color: var(--pass); background: var(--pass-soft); }
.rule.weak { border-left-color: var(--gap); background: var(--gap-soft); }
.rule.none { border-left-color: var(--border); }
.kv { display: flex; flex-wrap: wrap; gap: 6px; }
.kv span { background: var(--surface2); border-radius: var(--r-pill); padding: 2px 10px; font-size: 12px; font-family: var(--mono); }
.panel .kv span { background: var(--bg); }
.label { color: var(--muted); font-size: 12.5px; font-weight: 600; margin-bottom: 8px; }
.swatch { width: 18px; height: 18px; border-radius: 6px; border: 1px solid rgb(0 0 0 / .12); display: inline-block; vertical-align: middle; margin-right: 8px; }
details summary { cursor: pointer; color: var(--primary); font-size: 13px; font-weight: 600; }
.muted { color: var(--muted); }
.tok-filter { width: 320px; max-width: 100%; }
.hidden { display: none !important; }
@media (max-width: 860px) {
  header.top { height: auto; padding: 12px 16px; flex-wrap: wrap; } header.top .meta { display: none; }
  .layout { grid-template-columns: 1fr; } aside { position: static; height: 45vh; padding: 16px 16px 0; } main { padding: 20px 16px 60px; }
}
</style>
</head>
<body>
<header class="top">
  <span class="brand">dsnative</span>
  <h1>${escapeHtml(catalog.designSystem.name)} ${escapeHtml(catalog.designSystem.version)}</h1>
  <nav class="tabs" role="tablist">
    <button role="tab" data-tab="components" aria-selected="true">Components</button>
    <button role="tab" data-tab="tokens" aria-selected="false">Tokens</button>
    <button role="tab" data-tab="quality" aria-selected="false">Catalog quality</button>
  </nav>
  <span class="meta" id="meta"></span>
  <button class="theme" id="theme" aria-label="Switch colour theme" title="Switch colour theme"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button>
</header>
<div class="layout" id="view-components">
  <aside><div class="box">
    <input type="search" id="q" placeholder="Search components and props" aria-label="Search components">
    <div class="filters">
      <label><input type="checkbox" data-status="stable" checked> stable</label>
      <label><input type="checkbox" data-status="experimental" checked> experimental</label>
      <label><input type="checkbox" data-status="deprecated"> deprecated</label>
      <label><input type="checkbox" data-status="provider"> providers</label>
    </div>
    <ul class="list" id="list"></ul>
  </div></aside>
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
document.getElementById('meta').textContent = C.quality.allowedComponents + ' components, ' + C.quality.propsTotal + ' props, ' + C.tokens.length + ' tokens'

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
  h += '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:12px"><span class="badge ' + st + '">' + st + '</span>' +
    (c.allowed ? '' : '<span class="badge excluded">not used for generation</span>') +
    (c.tag ? '<code class="inline">&lt;' + esc(c.tag) + '&gt;</code>' : '<code class="inline">import { ' + esc(c.exportName) + ' } from \\'' + esc(c.importPath) + '\\'</code>') + '</div>'
  if (c.deprecatedMessage) h += '<p class="issues">Deprecated: ' + esc(c.deprecatedMessage) + '</p>'
  if (c.undefinedAtRuntime) h += '<p class="issues">The design system\\'s script never defines &lt;' + esc(c.tag || c.id) + '&gt;: it renders as an unknown element. Rebuild the library, then re-ingest.</p>'
  if (c.description) h += '<p>' + esc(c.description) + '</p>'
  if (subs.length) h += '<p class="muted">Subcomponents: ' + subs.map(s => '<a href="#" data-go="' + esc(s.id) + '">' + esc(s.name) + '</a>').join(', ') + '</p>'

  h += '<h3>Props (' + c.props.length + ' own' + (inherited.length ? ' + ' + inherited.length + ' inherited HTML/ARIA' : '') + ')</h3>'
  if (c.props.length) {
    h += '<table><thead><tr><th style="width:24%">Prop</th><th style="width:14%">Kind</th><th>Values / type</th></tr></thead><tbody>'
    for (const p of c.props) {
      const used = c.usage?.propValues?.[p.name]
      const policy = (C.policy.escapeHatchProps || C.policy.escapeHatchAttributes || []).includes(p.name) ? '<span class="badge deprecated">escape hatch: banned</span>' :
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
    else if (r.requiresAncestor && r.evidence === 'render') h += '<div class="rule weak">Must be placed inside <b>' + esc(r.requiresAncestor) + '</b>. No story uses it, but it fails to render without it. <b>Validator: warning.</b></div>'
    else if (r.requiresAncestor) h += '<div class="rule weak">Probably belongs inside <b>' + esc(r.requiresAncestor) + '</b> (naming convention only; no story uses it). <b>Validator: warning.</b></div>'
    else h += '<div class="rule none">No placement rule enforced. ' + esc(r.note || '') + (r.counterexamples ? '<div class="muted" style="font-size:12px;margin-top:4px">e.g. ' + r.counterexamples.map(esc).join(', ') + '</div>' : '') + '</div>'
  } else h += '<p class="muted">Top-level component: no placement rule.</p>'
  if (c.usage && (Object.keys(c.usage.parents).length || Object.keys(c.usage.children).length)) {
    h += '<div class="grid" style="margin-top:10px"><div class="panel"><div class="label">Seen inside</div><div class="kv">' + Object.entries(c.usage.parents).map(([k, v]) => '<span>' + esc(k) + ' ×' + v + '</span>').join('') + '</div></div>' +
      '<div class="panel"><div class="label">Seen containing</div><div class="kv">' + (Object.entries(c.usage.children).map(([k, v]) => '<span>' + esc(k) + ' ×' + v + '</span>').join('') || '<span class="muted">nothing</span>') + '</div></div></div>'
  }

  h += '<h3>Usage examples (' + c.examples.length + ' picked from ' + (c.usage?.stories || 0) + ' stories)</h3>'
  if (!c.examples.length) h += '<p class="muted">No stories or docs use this component.</p>'
  for (const exId of c.examples) {
    const ex = C.examples[exId]; if (!ex) continue
    h += '<div class="example"><div class="head"><span class="badge ' + (ex.clean ? 'stable' : 'deprecated') + '">' + (ex.clean ? 'on-system' : 'has off-system parts') + '</span><span>' + esc(ex.id) + '</span></div>' +
      (ex.issues.length ? '<div class="issues">' + ex.issues.map(esc).join('<br>') + '</div>' : '') + '<pre class="code">' + esc(ex.code) + '</pre></div>'
  }
  document.getElementById('detail').innerHTML = h
  renderList()
  window.scrollTo({ top: 0 })
}

function renderTokens() {
  const byCat = {}
  for (const t of C.tokens) (byCat[t.category] ||= []).push(t)
  let h = '<h2>Tokens</h2><p class="muted">' + C.tokens.length + ' tokens. Default theme: <b>' + esc(C.tokenThemes.default) + '</b>. ' + (C.tokenThemes.themes.length ? 'Themes: ' + C.tokenThemes.themes.map(esc).join(', ') + '.' : '') + '</p>'
  h += '<input type="search" id="tq" class="tok-filter" placeholder="Filter tokens" aria-label="Filter tokens">'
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
  let h = '<h2>Catalog quality</h2><p class="muted">Built in ' + (q.buildMs / 1000).toFixed(1) + 's from ' + esc(C.designSystem.source) + '. ' + (C.designSystem.entryPoints ? 'Entry points: ' + C.designSystem.entryPoints.map(e => esc(e.importPath) + ' (' + e.status + ')').join(', ') : 'Manifest: ' + esc(C.designSystem.manifest || '')) + '.</p>'
  h += '<div class="grid">' + stat(q.allowedComponents, 'components usable for generation (of ' + q.components + ' found)') + stat(q.propsTotal, 'own props on usable components') +
    stat(pct(q.propsWithDescription, q.propsTotal), 'props with a description') + stat(pct(q.allowedWithExamples, q.allowedComponents), 'usable components with examples') +
    stat(pct(q.allowedWithCleanExamples, q.allowedComponents), 'with at least one fully on-system example') + stat(q.stories + ' / ' + q.cleanStories, 'stories parsed / fully on-system') +
    stat(q.storyValueMismatchCount, 'story prop values outside the typed variants') + stat(q.tokens, 'tokens') + '</div>'
  if (q.runtime && !q.runtime.skipped) h += '<h3>Runtime check</h3><p' + (q.runtime.undefined.length ? ' class="issues"' : ' class="muted"') + '>' + esc(C.designSystem.runtime.script) + ' defines ' + q.runtime.defined + ' of the ' + q.runtime.checked + ' elements in the manifest' + (q.runtime.undefined.length ? '. Never defined: ' + q.runtime.undefined.map(t => '<a href="#" data-go="' + esc(t) + '">&lt;' + esc(t) + '&gt;</a>').join(', ') : '.') + '</p>'
  else if (q.runtime?.skipped) h += '<h3>Runtime check</h3><p class="muted">Skipped: ' + esc(q.runtime.skipped) + '</p>'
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
document.getElementById('theme').addEventListener('click', () => {
  const next = getComputedStyle(document.documentElement).colorScheme === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = next; localStorage.setItem('dsnative-theme', next)
})
renderList()
renderDetail(C.components.Button ? 'Button' : comps.find(c => c.allowed)?.id || comps[0].id)
</script>
</body>
</html>`
}

function escapeHtml(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])) }
