// Extract design tokens from CSS custom properties, DTCG JSON and Style Dictionary JSON/JSON5.
import fs from 'node:fs'
import path from 'node:path'
import JSON5 from 'json5'

const THEME_WORDS = /(light|dark|dimmed|high-contrast|colorblind|tritanopia|protanopia|deuteranopia|hc)/i
const COLOR_VALUE = /^(#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|oklch\(|oklab\(|lab\(|lch\(|color-mix\(|color\(|hwb\(|transparent$|currentcolor$)/i

export function isColorValue(v) { return typeof v === 'string' && COLOR_VALUE.test(v.trim()) }

export function categorize(name, value, type) {
  const n = name.toLowerCase()
  const t = (type || '').toLowerCase()
  if (t === 'color') return 'color'
  if (t === 'shadow' || /shadow/.test(n)) return 'shadow'
  if (/radius/.test(n) || t === 'borderradius') return 'radius'
  if (t === 'duration' || t === 'cubicbezier' || t === 'transition' || /(duration|easing|motion|timing|transition|animation)/.test(n)) return 'motion'
  if (/(z-?index|zindex|layer|elevation-index)/.test(n)) return 'zIndex'
  if (/(breakpoint|viewport|media)/.test(n)) return 'breakpoint'
  if (['fontfamily', 'fontweight', 'fontsize', 'lineheight', 'letterspacing', 'typography'].includes(t) || /(font|text-?(size|weight|body|title|display|caption|code|subtitle)|line-?height|letter-?spacing|typography|text-?(xs|sm|md|lg|xl))/.test(n)) return 'typography'
  if (isColorValue(String(value)) || /color/.test(n)) return 'color'
  if (/(space|spacing|gap|padding|margin|inset|gutter|offset|stack-?(gap|padding)|indent)/.test(n)) return 'spacing'
  if (/(size|width|height|border-?width|borderwidth|outline|stroke-?width|thickness)/.test(n) || t === 'dimension') return 'size'
  return 'other'
}

function themeFromFile(file) {
  const base = path.basename(file).replace(/\.(css|json5?|scss)$/, '').replace(/\.tokens$/, '')
  const m = base.match(new RegExp(`^(${THEME_WORDS.source}[\\w.-]*)$`, 'i'))
  if (m) return base
  // Theme folders like themes/dark/...
  const parts = file.split(path.sep)
  const idx = parts.findIndex(p => /^themes?$/i.test(p))
  if (idx >= 0 && parts[idx + 1]) return parts[idx + 1].replace(/\.(css|json5?)$/, '')
  return null
}

function tierFromFile(file) {
  const p = file.toLowerCase()
  if (/[\\/](base|primitives?|core|global|ref|reference)[\\/]/.test(p)) return 'base'
  if (/[\\/](component|components)[\\/]/.test(p)) return 'component'
  if (/[\\/](functional|semantic|alias|system|sys)[\\/]/.test(p)) return 'semantic'
  return null
}

function stripComments(css) { return css.replace(/\/\*[\s\S]*?\*\//g, '') }

/** Parse CSS custom properties. Returns [{name, value, theme, selector}] */
export function parseCssTokens(css, file) {
  const out = []
  const clean = stripComments(css)
  const fileTheme = themeFromFile(file)
  // Walk rule blocks to capture the selector each declaration lives under.
  const re = /([^{}]+)\{([^{}]*)\}/g
  let m
  while ((m = re.exec(clean))) {
    const selector = m[1].trim().replace(/\s+/g, ' ')
    const body = m[2]
    let theme = fileTheme
    const sm = selector.match(/data-[\w-]*theme[\w-]*="?([\w-]+)"?/) || selector.match(/\.(theme-[\w-]+|dark|light)\b/)
    if (!theme && sm) theme = sm[1]
    const declRe = /--([\w-]+)\s*:\s*([^;]+);?/g
    let d
    while ((d = declRe.exec(body))) out.push({ name: d[1], value: d[2].trim(), theme, selector })
  }
  return out
}

/** Walk a DTCG / Style Dictionary JSON tree. */
export function parseJsonTokens(obj, file) {
  const out = []
  const theme = themeFromFile(file)
  const walk = (node, trail, inheritedType) => {
    if (!node || typeof node !== 'object') return
    const type = node.$type || node.type || inheritedType
    if ('$value' in node || ('value' in node && (typeof node.value !== 'object' || Array.isArray(node.value) || node.value === null || isTokenObjectValue(node.value)))) {
      const value = '$value' in node ? node.$value : node.value
      out.push({ name: trail.join('-'), value, type: typeof type === 'string' ? type : undefined, description: node.$description || node.description, theme, path: trail })
      return
    }
    for (const [k, v] of Object.entries(node)) {
      if (k.startsWith('$')) continue
      walk(v, [...trail, k], typeof type === 'string' ? type : undefined)
    }
  }
  walk(obj, [], undefined)
  return out
}

function isTokenObjectValue(v) {
  // Composite token values (shadow, typography) are objects with known keys.
  return v && typeof v === 'object' && ('color' in v || 'fontFamily' in v || 'offsetX' in v || 'fontSize' in v)
}

function resolveRefs(tokens) {
  const byPath = new Map(tokens.map(t => [t.path ? t.path.join('.') : t.name, t]))
  const deref = (v, depth = 0) => {
    if (typeof v !== 'string' || depth > 10) return v
    const m = v.match(/^\{([^}]+)\}$/)
    if (!m) return v.replace(/\{([^}]+)\}/g, (_, p) => { const r = byPath.get(p); return r ? String(deref(r.value, depth + 1)) : `{${p}}` })
    const r = byPath.get(m[1])
    return r ? deref(r.value, depth + 1) : v
  }
  for (const t of tokens) {
    if (typeof t.value === 'string' && t.value.includes('{')) { t.reference = t.value; t.value = deref(t.value) }
  }
}

function resolveCssVars(tokens) {
  const byName = new Map()
  for (const t of tokens) if (!byName.has(t.name)) byName.set(t.name, t.value)
  const deref = (v, depth = 0) => {
    if (typeof v !== 'string' || depth > 10) return v
    return v.replace(/var\(--([\w-]+)(?:\s*,\s*([^)]+))?\)/g, (all, n, fallback) => {
      const r = byName.get(n)
      return r != null ? deref(r, depth + 1) : (fallback || all)
    })
  }
  for (const t of tokens) {
    if (typeof t.value === 'string' && t.value.includes('var(')) { t.reference = t.value; t.value = deref(t.value) }
  }
}

/**
 * @param {{files:string[], defaultTheme?:string, nameTransform?: 'kebab'}} opts
 */
export function extractTokens({ files, defaultTheme }) {
  const raw = []
  const errors = []
  for (const file of files) {
    let text
    try { text = fs.readFileSync(file, 'utf8') } catch (e) { errors.push(`${file}: ${e.message}`); continue }
    const tier = tierFromFile(file)
    try {
      if (/\.(css|scss)$/.test(file)) {
        const toks = parseCssTokens(text, file)
        for (const t of toks) raw.push({ ...t, cssVar: `--${t.name}`, source: file, tier })
      } else if (/\.json5?$/.test(file)) {
        const toks = parseJsonTokens(JSON5.parse(text), file)
        resolveRefs(toks)
        for (const t of toks) raw.push({ ...t, cssVar: `--${t.name}`, source: file, tier })
      }
    } catch (e) { errors.push(`${file}: ${e.message}`) }
  }
  resolveCssVars(raw)

  // Merge by name; keep per-theme values when they differ.
  const themesSeen = new Set(raw.map(t => t.theme).filter(Boolean))
  // Unthemed values are the base; among themes prefer an explicit choice, then "light".
  const preferTheme = defaultTheme || ([...themesSeen].find(t => /^light$/i.test(t)) || [...themesSeen].find(t => /light/i.test(t)) || [...themesSeen][0] || null)
  const merged = new Map()
  for (const t of raw) {
    let entry = merged.get(t.name)
    if (!entry) {
      entry = { name: t.name, cssVar: t.cssVar, type: t.type, description: t.description, tier: t.tier, values: {}, reference: t.reference, sources: new Set() }
      merged.set(t.name, entry)
    }
    entry.values[t.theme || 'default'] = typeof t.value === 'object' ? JSON.stringify(t.value) : String(t.value)
    entry.sources.add(t.source)
    if (!entry.tier && t.tier) entry.tier = t.tier
  }
  const tokens = []
  for (const e of merged.values()) {
    const value = e.values.default ?? (preferTheme && e.values[preferTheme]) ?? Object.values(e.values)[0]
    const distinct = new Set(Object.values(e.values))
    const tok = {
      name: e.name,
      cssVar: e.cssVar,
      category: categorize(e.name, value, e.type),
      value,
    }
    if (e.tier) tok.tier = e.tier
    if (e.type) tok.type = e.type
    if (e.description) tok.description = e.description
    if (distinct.size > 1) tok.themes = e.values
    tokens.push(tok)
  }
  tokens.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name))
  const reportedDefault = !defaultTheme && raw.some(t => !t.theme) && !/light/i.test(preferTheme || '') ? 'default' : preferTheme
  return { tokens, themes: [...themesSeen], defaultTheme: reportedDefault, errors }
}
