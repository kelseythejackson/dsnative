// Verification helper: bundle generated screens into standalone HTML pages (with the design
// system's CSS) under .dsnative/preview/, to look at them in a real browser.
//   node scripts/preview-screens.js .dsnative/eval/<time>/screens/issue-list.jsx [...more]
import fs from 'node:fs'
import path from 'node:path'
import { bundleScreen } from '../src/adapters/react/bundle.js'
import { workspaceDir } from '../src/names.js'

const root = process.cwd()
const catalog = JSON.parse(fs.readFileSync(path.join(workspaceDir(root), 'catalog.json'), 'utf8'))
const outDir = path.join(workspaceDir(root), 'preview')
fs.mkdirSync(outDir, { recursive: true })
for (const file of process.argv.slice(2)) {
  const code = fs.readFileSync(file, 'utf8')
  const name = path.basename(file).replace(/\.(jsx|tsx)$/, '')
  const b = await bundleScreen(code, { catalog, projectRoot: root, lang: file.endsWith('.tsx') ? 'tsx' : 'jsx' })
  if (b.errors.length) { console.log(`${name}: build failed: ${b.errors.map(e => e.message).join('; ')}`); continue }
  fs.writeFileSync(path.join(outDir, `${name}.js`), b.js)
  fs.writeFileSync(path.join(outDir, `${name}.css`), b.css)
  fs.writeFileSync(path.join(outDir, `${name}.html`), `<!doctype html><html data-color-mode="light" data-light-theme="light"><head><meta charset="utf-8"><title>${name}</title><link rel="stylesheet" href="${name}.css"></head><body><div id="root"></div><script src="${name}.js"></script></body></html>`)
  console.log(`${name}: .dsnative/preview/${name}.html`)
}
