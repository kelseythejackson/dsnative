// Attribute types. A Custom Elements Manifest often names a type instead of spelling it out
// (variant: "MinnowButtonVariant", kind: "BUTTON_KIND"); the package's .d.ts files say what the
// name means. This reads every exported type alias and enum once with the TypeScript checker
// and turns a manifest type's text into a prop description the catalog understands.
import ts from 'typescript'

/**
 * Exported type aliases and enums in the given declaration files, by name, as their literal
 * members (an enum member marked @deprecated is left out):
 * Map(name -> { literals: [string|number], booleans: bool, open: [ 'string' | 'number' | ... ] }).
 */
export function readTypeAliases(dtsFiles) {
  const aliases = new Map()
  if (!dtsFiles.length) return aliases
  const program = ts.createProgram(dtsFiles, { noEmit: true, skipLibCheck: true, types: [], allowJs: false })
  const checker = program.getTypeChecker()
  const wanted = new Set(dtsFiles.map(f => f.replace(/\\/g, '/')))
  for (const sf of program.getSourceFiles()) {
    if (!wanted.has(sf.fileName.replace(/\\/g, '/'))) continue
    for (const st of sf.statements) {
      if (ts.isEnumDeclaration(st) && !aliases.has(st.name.text)) {
        const out = { literals: [], booleans: false, open: [] }
        for (const m of st.members) {
          if (ts.getJSDocDeprecatedTag(m)) continue
          const v = checker.getConstantValue(m)
          if (v === undefined) out.open.push('other')
          else out.literals.push(v)
        }
        aliases.set(st.name.text, out)
        continue
      }
      if (!ts.isTypeAliasDeclaration(st) || aliases.has(st.name.text)) continue
      const sym = checker.getSymbolAtLocation(st.name)
      if (!sym) continue
      aliases.set(st.name.text, describeType(checker.getDeclaredTypeOfSymbol(sym)))
    }
  }
  return aliases
}

function describeType(type) {
  const members = type.isUnion() ? type.types : [type]
  const out = { literals: [], booleans: false, open: [] }
  for (const t of members) {
    if (t.isStringLiteral() || t.isNumberLiteral()) out.literals.push(t.value)
    else if (t.flags & ts.TypeFlags.BooleanLiteral) out.booleans = true
    else if (t.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null | ts.TypeFlags.Void)) continue
    else if (t.flags & ts.TypeFlags.String) out.open.push('string')
    else if (t.flags & ts.TypeFlags.Number) out.open.push('number')
    else out.open.push('other')
  }
  return out
}

// Split "A | 'b' | undefined" at top-level bars.
function splitUnion(text) {
  const parts = []
  let depth = 0, quote = null, cur = ''
  for (const ch of text) {
    if (quote) { cur += ch; if (ch === quote) quote = null; continue }
    if (ch === '"' || ch === "'" || ch === '`') { quote = ch; cur += ch; continue }
    if ('(<[{'.includes(ch)) depth++
    if (')>]}'.includes(ch)) depth--
    if (ch === '|' && depth === 0) { parts.push(cur.trim()); cur = ''; continue }
    cur += ch
  }
  if (cur.trim()) parts.push(cur.trim())
  return parts
}

const PLATFORM_TYPE = /^(Date|RegExp|Object|Function|Promise|Map|Set|WeakMap|WeakSet|Record|Node|Element|Event|DOMRect|File|FileList|Blob|URL|(Intl\.)?\w*(Format|Collator|PluralRules)Options|(HTML|SVG)?\w*Element|\w*Event)$/

/**
 * A manifest type text -> { kind, values?, type }. kind is 'enum' when every member is a known
 * literal; otherwise the base kind ('string', 'number', 'boolean') with any literals it also
 * allows in `values`. `unresolved` names a type the declarations did not explain.
 */
export function attributeType(text, aliases) {
  const type = (text || 'string').trim()
  const literals = []
  const open = new Set()
  let booleans = false
  const unresolved = []
  for (const part of splitUnion(type)) {
    if (/^(undefined|null|void)$/.test(part)) continue
    if (/^`.*\$\{.*`$/.test(part)) { open.add('other'); continue } // a template literal type: `${number}px`
    const quoted = part.match(/^(['"`])(.*)\1$/)
    if (quoted) { literals.push(quoted[2]); continue }
    if (/^-?\d+(\.\d+)?$/.test(part)) { literals.push(Number(part)); continue }
    if (part === 'boolean' || part === 'true' || part === 'false') { booleans = true; continue }
    if (part === 'string' || part === 'number') { open.add(part); continue }
    // Types that allow anything, and generic or template-literal types this reader does not
    // evaluate (MaybeResponsive<…>, `${number}px`): open strings, nothing to report.
    // Arrays and functions (properties more than attributes), and unions the manifest's
    // generator truncated ("... 188 more ..."), are open too. So are object shapes ({ x: number })
    // and the platform's own types (Date, HTMLElement, Intl's NumberFormatOptions): none is
    // written as an attribute value.
    if (/^(any|unknown|object)$/.test(part) || /[<`{]/.test(part) || /\[\]$|=>|^\.\.\. \d+ more \.\.\.$/.test(part)) { open.add('other'); continue }
    if (PLATFORM_TYPE.test(part) && !aliases.has(part)) { open.add('other'); continue }
    const alias = aliases.get(part)
    if (alias) {
      literals.push(...alias.literals)
      booleans ||= alias.booleans
      for (const o of alias.open) open.add(o)
      continue
    }
    unresolved.push(part)
    open.add('other')
  }
  const values = [...new Set(literals)]
  // String literals keep their declared order (it often means something); numbers read best sorted.
  if (values.length && values.every(v => typeof v === 'number')) values.sort((a, b) => a - b)
  let kind
  if (!open.size && values.length && !booleans) kind = 'enum'
  else if (!open.size && !values.length && booleans) kind = 'boolean'
  else if (open.has('string') || open.has('other')) kind = 'string'
  else if (open.has('number')) kind = 'number'
  else kind = booleans ? 'boolean' : 'string'
  const out = { kind, type }
  if (values.length) out.values = values
  if (booleans && kind !== 'boolean') out.allowsBoolean = true
  if (unresolved.length) out.unresolved = unresolved
  return out
}
