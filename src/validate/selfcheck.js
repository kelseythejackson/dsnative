// What `dsnative doctor` uses to test a validator with screens whose answer is known: correct
// ones it must accept, and ones with a mistake it must catch. The adapters write the screens.

/** A value no design system has. */
export const WRONG = 'dsnative-wrong'
export const MADE_UP_PROP = 'dsnative-made-up'

const STYLE_NAME = /^(variant|size|tone|kind|severity|intent|appearance|emphasis|bg|\w*colou?r|background\w*)$/i
const TAKES_VALUES = new Set(['enum', 'string', 'number', 'object', 'other'])

/**
 * One [component, prop] pair for each distinct style prop, with the names of every component that
 * takes the same one: a system with a shared `color` prop needs it tested once, not per component.
 * `skip` holds prop names the validator rejects outright.
 * @param {any[]} components
 * @param {Set<string>} [skip]
 */
export function distinctStyleProps(components, skip = new Set()) {
  const seen = new Map()
  const required = c => c.props.filter(p => p.required).length
  // The component that needs the least is the easiest to write a correct screen for.
  for (const c of [...components].sort((a, b) => required(a) - required(b))) {
    for (const p of c.props) {
      if (skip.has(p.name) || p.deprecated || !TAKES_VALUES.has(p.kind) || !(STYLE_NAME.test(p.name) || p.scale === 'spacing')) continue
      const key = JSON.stringify([p.name, p.kind, p.type, p.values])
      if (!seen.has(key)) seen.set(key, { component: c, prop: p, usedBy: [] })
      seen.get(key).usedBy.push(c.name)
    }
  }
  return [...seen.values()]
}
