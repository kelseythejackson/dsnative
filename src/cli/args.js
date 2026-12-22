// The command line: which commands and flags exist, what each flag accepts, and the help text.
// Anything not listed here is an error before work starts, so a typo never changes what runs
// (or what is paid for). Values may follow a space or an equals sign.
import { parseArgs } from 'node:util'
import { closest } from '../validate/closest.js'

/** A mistake in the command line itself. */
export class UsageError extends Error {
  constructor(message) { super(message); this.name = 'UsageError' }
}

const EFFORTS = ['low', 'medium', 'high', 'xhigh', 'max']

// No `value` means an on/off flag. `int` and `number` are the allowed range; `oneOf` the allowed words.
const OPTIONS = {
  config: { value: 'path', help: 'config file (default: dsnative.config.json)' },
  out: { value: 'dir', help: 'workspace folder (default: .dsnative)' },
  debug: { help: 'print a stack trace when a command fails' },
  help: { short: 'h', help: 'show help, for one command when given with it' },
  version: { short: 'v', help: 'print the version' },
  force: { help: 're-detect settings, keeping your policy edits' },
  catalog: { value: 'path', help: 'catalog file (default: catalog.json in the workspace folder)' },
  json: { help: 'print the result as JSON' },
  'no-types': { help: 'skip the type check' },
  verbose: { help: 'include informational notes' },
  tsx: { help: 'write TSX instead of JSX' },
  name: { value: 'name', help: 'file name for the saved screen' },
  model: { value: 'id', help: 'Claude model to use' },
  effort: { value: 'level', oneOf: EFFORTS, default: 'medium', help: `${EFFORTS.join(', ')} (default: medium)` },
  'max-retries': { value: 'n', int: [0, 20], default: 3, help: 'attempts after the first (default: 3)' },
  'no-render': { help: 'skip the render check' },
  only: { value: 'id,id', help: 'run only these cases' },
  concurrency: { value: 'n', int: [1, 50], default: 3, help: 'cases run at once (default: 3)' },
  'max-cost': { value: 'usd', number: [0.01, 10_000], help: 'start no model call once the run has cost this much, in US dollars' },
  baseline: { help: 'no catalog, one attempt, for comparison' },
  to: { value: 'dir', default: 'gallery', help: 'output folder (default: gallery)' },
  port: { value: 'n', int: [0, 65535], default: 4400, help: 'studio port; 0 picks a free one (default: 4400)' },
  'no-open': { help: "don't open the browser" },
  'no-studio': { help: 'only print the result' },
}
const GLOBAL = ['config', 'out', 'debug', 'help', 'version']
const MODEL = ['model', 'effort', 'max-retries']

// `args` is [fewest, most] positional arguments.
const COMMANDS = {
  init: { usage: '<package-or-path>', args: [1, 1], options: [], help: 'write dsnative.config.json with detected settings' },
  ingest: { usage: '[<package-or-path>]', args: [0, 1], options: ['force'], help: 'build the catalog and its report' },
  doctor: { usage: '[<package-or-path>]', args: [0, 1], options: ['json'], help: 'check how well dsnative can work with a design system; changes nothing' },
  validate: { usage: '<file...>', args: [1, Infinity], options: ['json', 'no-types', 'verbose', 'catalog'], help: 'check screens against the catalog' },
  generate: { usage: '"<description>"', args: [1, Infinity], options: ['tsx', 'name', ...MODEL, 'no-render', 'json', 'catalog'], help: 'generate, validate and render-check a screen' },
  eval: { usage: '<cases.json>', args: [1, 1], options: ['only', 'concurrency', 'max-cost', 'baseline', 'tsx', ...MODEL, 'catalog'], help: 'run an eval set' },
  gallery: { usage: '<eval-folder...>', args: [1, Infinity], options: ['to'], help: 'build a static site of eval results' },
  run: { usage: '<package-or-path> "<description>"', args: [2, Infinity], options: ['tsx', 'name', ...MODEL, 'force', 'no-studio', 'no-open', 'port'], help: 'build the catalog if needed, generate a screen, open it in the studio' },
  studio: { usage: '[<package-or-path>]', args: [0, 1], options: [...MODEL, 'force', 'no-open', 'port'], help: 'open the local web UI' },
}

const usageLine = cmd => `Usage: dsnative ${cmd} ${COMMANDS[cmd].usage}${COMMANDS[cmd].options.length ? ' [options]' : ''}`
const seeHelp = cmd => `Run: dsnative ${cmd ? `${cmd} ` : ''}--help`
const suggest = (word, list, prefix = '') => {
  const [best] = closest(word, list, 1)
  return best ? ` Did you mean ${prefix}${best}?` : ''
}

/**
 * parseCommandLine(argv) -> { command, positional, flags }
 * `command` is null when none was given. `flags` has every flag the command takes that was
 * passed or has a default, with numbers as numbers. Throws a UsageError for anything else.
 */
export function parseCommandLine(argv) {
  const { tokens } = parseArgs({
    args: argv, strict: false, allowPositionals: true, tokens: true,
    options: Object.fromEntries(Object.entries(OPTIONS).map(([k, o]) => [k, { type: o.value ? 'string' : 'boolean', ...(o.short && { short: o.short }) }])),
  })
  const words = tokens.filter(t => t.kind === 'positional').map(t => t.value)
  const given = tokens.filter(t => t.kind === 'option')
  let [command = null, ...positional] = words
  const wantsHelp = command === 'help' || given.some(t => t.name === 'help')
  if (command === 'help') [command = null, ...positional] = positional
  if (command !== null && !Object.hasOwn(COMMANDS, command)) throw new UsageError(`Unknown command "${command}".${suggest(command, Object.keys(COMMANDS))} ${seeHelp()}`)
  if (wantsHelp) return { command, positional, flags: { help: true } }

  const allowed = [...GLOBAL, ...(command ? COMMANDS[command].options : [])]
  const flags = {}
  for (const name of allowed) if (OPTIONS[name].default !== undefined) flags[name] = OPTIONS[name].default
  for (const t of given) {
    if (!allowed.includes(t.name)) {
      if (command && Object.hasOwn(OPTIONS, t.name)) throw new UsageError(`${t.rawName} is not an option of "dsnative ${command}". ${seeHelp(command)}`)
      throw new UsageError(`Unknown option ${t.rawName}.${suggest(t.name, allowed, '--')} ${seeHelp(command)}`)
    }
    flags[t.name] = readValue(t, OPTIONS[t.name])
  }
  if (command && !flags.version) {
    const [min, max] = COMMANDS[command].args
    if (positional.length < min || positional.some(p => !p.trim())) throw new UsageError(usageLine(command))
    if (positional.length > max) throw new UsageError(`Unexpected argument "${positional[max]}". ${usageLine(command)}`)
  }
  return { command, positional, flags }
}

function readValue(t, option) {
  if (!option.value) {
    if (t.inlineValue) throw new UsageError(`${t.rawName} takes no value (got "${t.value}").`)
    return true
  }
  // "--model --tsx": the next flag is not this one's value. "--name=-x" says it is meant.
  if (!t.value || (!t.inlineValue && t.value.startsWith('-'))) throw new UsageError(`${t.rawName} needs a value: ${t.rawName}=<${option.value}>`)
  if (option.oneOf && !option.oneOf.includes(t.value)) throw new UsageError(`${t.rawName} must be one of ${option.oneOf.join(', ')} (got "${t.value}").`)
  if (option.int) {
    const [min, max] = option.int
    const n = /^-?\d+$/.test(t.value) ? Number(t.value) : NaN
    if (!(n >= min && n <= max)) throw new UsageError(`${t.rawName} must be a whole number from ${min} to ${max} (got "${t.value}").`)
    return n
  }
  if (option.number) {
    const [min, max] = option.number
    const n = /^\d+(\.\d+)?$|^\.\d+$/.test(t.value) ? Number(t.value) : NaN
    if (!(n >= min && n <= max)) throw new UsageError(`${t.rawName} must be a number from ${min} to ${max} (got "${t.value}").`)
    return n
  }
  return t.value
}

const optionLines = names => {
  const rows = names.map(n => [`${OPTIONS[n].short ? `-${OPTIONS[n].short}, ` : ''}--${n}${OPTIONS[n].value ? `=<${OPTIONS[n].value}>` : ''}`, OPTIONS[n].help])
  return table(rows)
}
const table = rows => {
  const width = Math.max(...rows.map(r => r[0].length))
  return rows.map(([a, b]) => `  ${a.padEnd(width)}  ${b}`).join('\n')
}

/** Help for one command, or the overview when `command` is null. */
export function helpText(command) {
  if (!command) {
    return `Usage: dsnative <command> [options]\n\nCommands:\n${table(Object.entries(COMMANDS).map(([k, c]) => [k, c.help]))}\n\nOptions for every command:\n${optionLines(GLOBAL)}\n\nOptions of one command: dsnative <command> --help`
  }
  const c = COMMANDS[command]
  return `${usageLine(command)}\n\n${c.help[0].toUpperCase()}${c.help.slice(1)}.\n${c.options.length ? `\nOptions:\n${optionLines(c.options)}\n` : ''}\nOptions for every command:\n${optionLines(GLOBAL)}`
}
