// Checks dsnative.config.json, which people edit by hand: an unknown key or a value of the wrong
// type is an error that names it, instead of a setting that quietly does nothing. The shared
// keys are here; each adapter adds its own as `configKeys`.
import { getAdapter, listAdapters } from './adapters/index.js'
import { closest } from './validate/closest.js'

const SHARED_KEYS = {
  $schema: 'string',
  target: 'string',
  framework: 'string',
  stories: 'strings',
  docs: 'strings',
  tokens: 'strings',
  tokensExclude: 'strings',
  defaultTheme: 'string',
  allowedHtmlElements: 'strings',
  propOverrides: 'lists',
  previewProviders: 'strings',
  includeExperimental: 'boolean',
  includeDeprecated: 'boolean',
  maxExamplesPerComponent: 'count',
}

const isObject = v => typeof v === 'object' && v !== null && !Array.isArray(v)
const isStrings = v => Array.isArray(v) && v.every(x => typeof x === 'string' && x.trim())
const TYPES = {
  string: ['text', v => typeof v === 'string' && !!v.trim()],
  strings: ['a list of text values, like ["a", "b"]', isStrings],
  lists: ['an object of lists, like { "Stack.Item": ["grow"] }', v => isObject(v) && Object.values(v).every(isStrings)],
  boolean: ['true or false', v => typeof v === 'boolean'],
  count: ['a whole number, 0 or more', v => Number.isInteger(v) && v >= 0],
}

/** The keys a framework's config may hold, with their types. */
export const configKeysFor = framework => ({ ...SHARED_KEYS, ...getAdapter(framework).configKeys })

/** checkConfig(raw) -> [message], empty when the config is sound. */
export function checkConfig(raw) {
  if (!isObject(raw)) return ['It must hold a JSON object ({ … }).']
  const frameworks = listAdapters().map(a => a.name)
  const framework = raw.framework ?? 'react'
  if (!frameworks.includes(framework)) return [`"framework" must be one of ${frameworks.join(', ')} (got ${shown(raw.framework)}).`]
  const keys = configKeysFor(framework)
  const problems = []
  for (const [key, value] of Object.entries(raw)) {
    if (!Object.hasOwn(keys, key)) {
      const other = frameworks.find(f => Object.hasOwn(configKeysFor(f), key))
      const [best] = other ? [] : closest(key, Object.keys(keys), 1)
      problems.push(other ? `"${key}" is a setting for ${other} design systems; this config is for ${framework}. Remove it.` : `"${key}" is not a setting.${best ? ` Did you mean "${best}"?` : ''}`)
      continue
    }
    const [expected, ok] = TYPES[keys[key]]
    if (!ok(value)) problems.push(`"${key}" must be ${expected} (got ${shown(value)}).`)
  }
  if (Object.hasOwn(keys, 'setup') && raw.setup && raw.previewProviders) problems.push('"setup" and "previewProviders" cannot both be set: the setup module\'s Wrapper supplies every provider. Remove "previewProviders".')
  return problems
}

function shown(value) {
  const text = JSON.stringify(value)
  return text.length > 60 ? text.slice(0, 57) + '…' : text
}
