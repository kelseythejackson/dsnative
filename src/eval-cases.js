// Checks an eval case file (evals/*.json) before a run starts, so a mistake in it is an error
// that names the case and the field, not a crash partway through or a case that quietly grades
// wrong. A case id becomes a file name, so it may only hold letters, digits, dots, dashes and
// underscores.
import { closest } from './validate/closest.js'
import { readJsonFile, shownPath } from './json-file.js'

const FILE_KEYS = ['$schema', 'designSystem', 'note', 'cases']
const CASE_KEYS = ['id', 'kind', 'prompt', 'expectGap', 'note']
const KINDS = ['build', 'gap']
const ID = /^[a-z0-9][a-z0-9._-]*$/i
const MAX_ID = 80

const isObject = v => typeof v === 'object' && v !== null && !Array.isArray(v)
const text = v => typeof v === 'string' && !!v.trim()
const unknownKey = (key, known) => {
  const [best] = closest(key, known, 1)
  return `unknown key "${key}"${best ? ` (did you mean "${best}"?)` : ''}`
}

/** checkCases(spec) -> [message], empty when every case is sound. */
export function checkCases(spec) {
  if (!isObject(spec)) return ['It must hold a JSON object with a "cases" list.']
  const problems = []
  for (const key of Object.keys(spec)) if (!FILE_KEYS.includes(key)) problems.push(`${unknownKey(key, FILE_KEYS)}. A case file holds ${FILE_KEYS.slice(1).map(k => `"${k}"`).join(', ')}.`)
  if (spec.designSystem !== undefined && !text(spec.designSystem)) problems.push('"designSystem" must be text, the package the cases are written for.')
  if (!Array.isArray(spec.cases)) return [...problems, '"cases" must be a list of cases, like [{ "id": "sign-in", "kind": "build", "prompt": "…" }].']
  if (!spec.cases.length) problems.push('"cases" is empty.')
  const seen = new Set()
  spec.cases.forEach((c, i) => {
    const where = isObject(c) && text(c.id) ? `Case "${c.id}"` : `Case ${i + 1}`
    if (!isObject(c)) { problems.push(`${where} must be an object with "id", "kind" and "prompt".`); return }
    for (const key of Object.keys(c)) if (!CASE_KEYS.includes(key)) problems.push(`${where}: ${unknownKey(key, CASE_KEYS)}.`)
    if (!text(c.id)) problems.push(`${where}: "id" is missing.`)
    else if (!ID.test(c.id) || c.id.length > MAX_ID) problems.push(`${where}: "id" may hold only letters, digits, dots, dashes and underscores, up to ${MAX_ID} characters; it names the screen's files.`)
    else if (seen.has(c.id.toLowerCase())) problems.push(`${where}: another case has the same id.`)
    else seen.add(c.id.toLowerCase())
    if (!KINDS.includes(c.kind)) problems.push(`${where}: "kind" must be "build" (a screen the catalog can make) or "gap" (one that needs something it lacks)${c.kind === undefined ? '' : `, not ${JSON.stringify(c.kind)}`}.`)
    if (!text(c.prompt)) problems.push(`${where}: "prompt" must be the screen's description, as text.`)
    if (c.kind === 'gap' && !(Array.isArray(c.expectGap) && c.expectGap.length && c.expectGap.every(text))) problems.push(`${where}: a gap case needs "expectGap", the words that name the missing piece, like ["date picker"].`)
    if (c.kind === 'build' && c.expectGap !== undefined) problems.push(`${where}: "expectGap" applies only to gap cases.`)
  })
  return problems
}

/** Reads and checks a case file; throws with every problem listed. */
export function readCases(file) {
  const spec = readJsonFile(file)
  const problems = checkCases(spec)
  if (problems.length) throw new Error(`${shownPath(file)} has ${problems.length === 1 ? 'a problem' : `${problems.length} problems`}:\n${problems.map(p => `  - ${p}`).join('\n')}`)
  return spec
}
