// Reading JSON files people edit or other runs wrote: errors name the file and what to fix.
import fs from 'node:fs'
import path from 'node:path'

/** How a path is written in messages: relative when it is under the current folder. */
export function shownPath(file) {
  const rel = path.relative(process.cwd(), file)
  return rel && !rel.startsWith('..') ? rel : file
}

export function readJsonFile(file) {
  const text = fs.readFileSync(file, 'utf8')
  try { return JSON.parse(text) } catch (e) {
    throw new Error(`${shownPath(file)} is not valid JSON: ${e.message}`, { cause: e })
  }
}
