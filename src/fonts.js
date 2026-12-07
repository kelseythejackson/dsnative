// The studio's, the catalog report's and the gallery's fonts (Instrument Sans, Manrope, DM Mono),
// embedded from the Fontsource packages (SIL Open Font License) instead of loaded from Google
// Fonts, so opening any of those pages sends nothing to a third party. Latin only: other
// scripts fall back to the system fonts in each stack.
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

const FONTS = [
  { family: 'Instrument Sans', pkg: '@fontsource-variable/instrument-sans', file: 'instrument-sans-latin-wght-normal.woff2', weight: '400 700' },
  { family: 'Manrope', pkg: '@fontsource-variable/manrope', file: 'manrope-latin-wght-normal.woff2', weight: '200 800' },
  { family: 'DM Mono', pkg: '@fontsource/dm-mono', file: 'dm-mono-latin-400-normal.woff2', weight: '400' },
]
// The Latin range Fontsource uses for its latin subset.
const LATIN = 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD'

let cached
/** A <style> element with the three fonts as data: URLs. */
export function fontStyle() {
  if (cached) return cached
  const faces = FONTS.map(f => {
    const file = path.join(path.dirname(require.resolve(`${f.pkg}/package.json`)), 'files', f.file)
    const data = fs.readFileSync(file).toString('base64')
    return `@font-face { font-family: "${f.family}"; font-style: normal; font-display: swap; font-weight: ${f.weight}; src: url(data:font/woff2;base64,${data}) format("woff2"); unicode-range: ${LATIN}; }`
  })
  cached = `<style>\n${faces.join('\n')}\n</style>`
  return cached
}
