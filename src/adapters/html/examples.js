// Examples from docs: every ```html code block in the library's Markdown and MDX, parsed with
// parse5 into the element shape the shared catalog builder reads ({ qualified, name, intrinsic,
// parent, ancestors, props }). An example is on-system ("clean") unless it uses something a
// generated screen may not: inline styles or event handlers, <script> or <style>, a generic
// layout box, an unknown custom element, or a class that is not one of the library's utilities.
// Inline SVG icons are fine inside the library's elements when the policy allows them.
import fs from 'node:fs'
import path from 'node:path'
import { parseFragment } from 'parse5'

// Fences may be indented (MDX often nests them in components); the code is dedented to match.
const FENCE = /^([ \t]*)(`{3,}|~{3,})[ \t]*html\b[^\n]*\n([\s\S]*?)\n[ \t]*\2[ \t]*$/gm
const HEADING = /^(#{1,6})\s+(.+?)\s*#*\s*$/gm
const MAX_CODE = 4000
// What an icon may be drawn with. parse5 keeps SVG's camelCase names (clipPath).
export const SVG_ICON_ELEMENTS = new Set(['svg', 'g', 'path', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'rect', 'title', 'desc', 'defs', 'use', 'symbol', 'clipPath', 'mask', 'linearGradient', 'radialGradient', 'stop'])

function frontmatterTitle(text) {
  const fm = text.match(/^---\n([\s\S]*?)\n---/)
  const t = fm && fm[1].match(/^title:\s*(.+)$/m)
  return t ? t[1].trim().replace(/^['"]|['"]$/g, '') : null
}

/** The html code blocks of one Markdown/MDX file, each with the heading it sits under. */
export function htmlBlocks(text) {
  const headings = [...text.matchAll(HEADING)].map(m => ({ at: m.index, title: m[2].replace(/[`*_]/g, '') }))
  const blocks = []
  for (const m of text.matchAll(FENCE)) {
    const heading = headings.filter(h => h.at < m.index).at(-1)
    const indent = m[1]
    const code = m[3].split('\n').map(l => (l.startsWith(indent) ? l.slice(indent.length) : l.trimStart())).join('\n').replace(/\s+$/, '')
    blocks.push({ code, heading: heading?.title || null, line: text.slice(0, m.index).split('\n').length + 1 })
  }
  return blocks
}

/**
 * analyzeHtml(code, { components, utilities, policy }) -> { elements, issues }
 * components: Map(tag -> component); utilities: Set of class names (empty = class not allowed).
 */
export function analyzeHtml(code, { components, utilities, allowedHtml, escapeHatchAttributes, inlineSvgIcons = false }) {
  const elements = []
  const issues = new Set()
  const escape = new Set(escapeHatchAttributes)
  // svg: null outside an <svg>; inside one, whether the <svg> sits in a library element.
  const walk = (node, ancestors, svg = null) => {
    for (const child of node.childNodes || []) {
      if (!child.tagName) continue
      const tag = child.tagName
      const comp = components.get(tag)
      const custom = tag.includes('-')
      const inComponent = ancestors.some(a => !a.startsWith('<'))
      const svgHere = tag === 'svg' ? { inComponent } : svg
      if (tag === 'script' || tag === 'style') issues.add(`<${tag}> element`)
      else if (svgHere) {
        if (!inlineSvgIcons) issues.add(`raw <${tag}>`)
        else if (!svgHere.inComponent) issues.add('inline <svg> outside a component')
        else if (!SVG_ICON_ELEMENTS.has(tag)) issues.add(`<${tag}> inside an inline icon`)
      }
      else if (custom && !comp) issues.add(`unknown element <${tag}>`)
      else if (!custom && !allowedHtml.has(tag) && tag !== 'template') issues.add(`raw <${tag}>`)
      const props = []
      for (const a of child.attrs || []) {
        if (escape.has(a.name)) issues.add(`${a.name} attribute on <${tag}>`)
        if (/^on[a-z]+$/.test(a.name)) issues.add(`inline event handler ${a.name} on <${tag}>`)
        if (a.name === 'class') {
          for (const cls of a.value.split(/\s+/).filter(Boolean)) if (!utilities.has(cls)) issues.add(`class "${cls}" is not a utility class`)
        }
        const def = comp?.props.find(p => p.name === a.name)
        // A boolean attribute is on when present, whatever its value.
        const value = def?.kind === 'boolean' ? true : def && (def.kind === 'number' || (def.kind === 'enum' && def.values.every(v => typeof v === 'number'))) && a.value !== '' && !Number.isNaN(Number(a.value)) ? Number(a.value) : a.value
        props.push({ name: a.name, value, known: true })
      }
      const label = comp ? comp.id : `<${tag}>`
      elements.push({ qualified: comp ? comp.id : null, name: tag, intrinsic: !custom, props, parent: ancestors[0] || null, ancestors })
      walk(tag === 'template' ? child.content : child, [label, ...ancestors], svgHere)
    }
  }
  walk(parseFragment(code), [])
  return { elements, issues: [...issues] }
}

/**
 * extractHtmlDocs({ files, baseDir, components, utilities, policy, tagPrefix })
 * -> { examples, errors }
 */
export function extractHtmlDocs({ files, baseDir, components, utilities, policy, tagPrefix }) {
  const examples = []
  const errors = []
  const allowedHtml = new Set(policy.allowedHtmlElements || [])
  // The same snippet often appears in a component's own docs and on the docs site; keep one.
  const seen = new Set()
  for (const file of files) {
    let text
    try { text = fs.readFileSync(file, 'utf8') } catch (e) { errors.push(`${file}: ${e.message}`); continue }
    const blocks = htmlBlocks(text)
    if (!blocks.length) continue
    const rel = path.relative(baseDir, file).replace(/\\/g, '/')
    const title = frontmatterTitle(text)
    // A page named after a component (components/tabs.mdx) is that component's page.
    const base = path.basename(file).replace(/\.(md|mdx)$/, '').replace(/\.docs$/, '')
    const pageComponent = components.has(`${tagPrefix}${base}`) ? `${tagPrefix}${base}` : components.has(base) ? base : null
    blocks.forEach((b, i) => {
      let analysis
      try { analysis = analyzeHtml(b.code, { components, utilities, allowedHtml, escapeHatchAttributes: policy.escapeHatchAttributes || [], inlineSvgIcons: !!policy.inlineSvgIcons }) } catch (e) { errors.push(`${rel}:${b.line}: ${e.message}`); return }
      const used = [...new Set(analysis.elements.map(e => e.qualified).filter(Boolean))]
      if (!used.length) return // prose about HTML, not a usage example
      const key = b.code.replace(/\s+/g, ' ').trim()
      if (seen.has(key)) return
      seen.add(key)
      examples.push({
        id: `${rel}#${i + 1}`,
        name: b.heading || `Example ${i + 1}`,
        title: title || base,
        file: `${rel}:${b.line}`,
        kind: 'docs',
        code: b.code.length > MAX_CODE ? b.code.slice(0, MAX_CODE) : b.code,
        truncated: b.code.length > MAX_CODE,
        components: used,
        metaComponent: pageComponent && used.includes(pageComponent) ? pageComponent : null,
        clean: analysis.issues.length === 0,
        issues: analysis.issues,
        elements: analysis.elements,
      })
    })
  }
  return { examples, errors }
}
