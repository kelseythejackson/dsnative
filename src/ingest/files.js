// File discovery shared by the adapters' config detection.
import fs from 'node:fs'
import path from 'node:path'
import fg from 'fast-glob'

export const IGNORE = ['**/node_modules/**', '**/dist/**', '**/build/**', '**/lib/**', '**/.git/**', '**/coverage/**', '**/storybook-static/**']
const TOKEN_PATH_EXCLUDE = /(internal|deprecated|fallback|figma|[\\/]docs[\\/]|stylelint|removed|[\\/]build[\\/](?!css)|test|fixture|[\\/]src[\\/]tokens[\\/]component)/i

/**
 * Files matching absolute glob patterns. Ignore patterns apply below each pattern's fixed base
 * folder, not to the whole path: '**' + '/node_modules/**' then skips a package's own nested
 * node_modules without also skipping a package that is itself installed under node_modules.
 */
export function globFiles(patterns, { ignore = [] } = {}) {
  const out = new Set()
  for (const pattern of patterns) {
    const p = pattern.replace(/\\/g, '/')
    const magic = p.search(/[*?[{(!]/)
    const cut = magic < 0 ? p.lastIndexOf('/') : p.lastIndexOf('/', magic)
    const base = cut <= 0 ? (p.startsWith('/') ? '/' : '.') : p.slice(0, cut)
    const rest = p.slice(cut + 1)
    for (const f of fg.sync([rest], { cwd: base, absolute: true, ignore })) out.add(f)
  }
  return [...out]
}

function countCustomProps(file) {
  try {
    const text = fs.readFileSync(file, 'utf8')
    return (text.match(/--[\w-]+\s*:/g) || []).length
  } catch { return 0 }
}

export function findTokenFilesIn(dir) {
  const css = fg.sync(['**/*.css'], { cwd: dir, absolute: true, ignore: ['**/node_modules/**'] })
    .filter(f => !TOKEN_PATH_EXCLUDE.test(path.relative(dir, f)) && !/\.module\.css$/.test(f))
    .filter(f => countCustomProps(f) >= 5)
  if (css.length) return css
  const json = fg.sync(['**/*.tokens.json', '**/tokens/**/*.json', '**/tokens/**/*.json5', '**/*.tokens.json5'], { cwd: dir, absolute: true, ignore: ['**/node_modules/**'] })
    .filter(f => !TOKEN_PATH_EXCLUDE.test(path.relative(dir, f)))
  return json
}

