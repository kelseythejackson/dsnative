# dsgen

A design-system-native UI generator. It builds a machine-readable catalog of a React
design system (components, props, variants, composition rules, usage examples and
tokens), generates React screens from a description using only that catalog, checks every
answer statically and by rendering it, reports what the system lacks as gaps, and shows the
rendered screen next to its code.

Status: **all four stages are done**: catalog, validator, generation loop with eval, and the
preview studio.

## One command

```sh
ant auth login                       # or set ANTHROPIC_API_KEY
node bin/dsgen.js run vendor/primer-react/packages/react "A billing page with past invoices"
```

`run` builds or refreshes the catalog when needed (missing, built for another target, older
than `dsgen.config.json`, or the installed version changed), generates, validates, renders,
prints the result and opens it in the studio: the live screen beside its code, with violations,
gaps and every attempt. `--no-studio` only prints; `--tsx` writes TSX.

```sh
npm start                            # the studio on its own: http://localhost:4400
```

In the studio you can describe new screens, edit the generated code and re-check it (validator
plus headless render, with the preview updated), switch the preview between widths, and browse
earlier screens and eval runs.

## Try it on GitHub Primer

```sh
npm install
npm run setup:primer      # clone Primer's source (for stories) at the installed version
npm run ingest:primer     # writes .dsgen/catalog.json and .dsgen/catalog.html
npm run verify:primer     # compare against Primer's own docs metadata
npm run verify:stories    # run the validator over Primer's own stories
npm test

node bin/dsgen.js validate screen.jsx   # exit code 2 when there are errors
```

## Point it at any design system

```sh
node bin/dsgen.js ingest <package-name-or-path>
```

`ingest` detects settings and writes `dsgen.config.json`, which you can edit. It works with:

- an installed npm package (`@acme/ds`), or a package or repo directory. A repo checkout
  without built types borrows declarations from the installed package of the same name.
- TypeScript declarations (preferred), falling back to react-docgen for JS/PropTypes
  sources.
- Storybook CSF2 and CSF3 stories, and Markdown/MDX code blocks.
- tokens as CSS custom properties, DTCG JSON or Style Dictionary JSON/JSON5, including
  themes.

Nothing is specific to one library. `test/fixtures/` holds two small design systems
with different conventions, and the tests run against both of them and against Primer.

## How extraction works

| What | How |
|---|---|
| Components | TypeScript checker: an export (or its uppercase member, e.g. `ActionList.Item`) is a component if it is a valid `JSXElementConstructor` |
| Props | First non-generic call signature (what plain JSX is checked against); own props are kept apart from HTML/ARIA props inherited from `@types/react` |
| Variants | Literal unions, including literals hidden inside responsive objects and branded `string & {}` unions |
| Status | Entry point (`/experimental`, `/deprecated`) and `@deprecated` JSDoc; providers are excluded from generation |
| Examples | Babel parses stories; story args are inlined; each example is marked on-system or not (raw HTML, escape-hatch props, non-catalog imports) |
| Composition | A subcomponent must sit inside its parent when every story that shows its surrounding JSX agrees |
| Tokens | Categorized by `$type`, name and value; references are resolved; per-theme values are kept |

## Generation

Needs Claude API credentials: `ant auth login` (or `ANTHROPIC_API_KEY`).

```sh
node bin/dsgen.js generate "A repository settings page with a danger zone"   # add --tsx for TSX
node bin/dsgen.js eval evals/primer.json                                     # 18 cases, full report
```

1. The system prompt is built from the catalog: every usable component with its props,
   values, placement rules and one on-system example, the icon set, and the policy as rules.
   It is identical for every request, so it is cached (about 61k tokens for Primer).
2. The model (`claude-opus-5-5` by default) returns JSON: `code`, `gaps`, `status`, `notes`.
3. The validator checks the code, and compliant code is rendered headlessly. Errors, React
   warnings from the render and `usually-set-prop` warnings go back to the model (with allowed
   values and hints), up to `--max-retries` (3). The best attempt is kept, so a retry never
   replaces compliant code with worse code. If it still fails, the code is returned with its
   violations listed, never silently.
4. The final code is bundled with esbuild, wrapped in the system's providers, and mounted in
   jsdom; uncaught errors, React console errors and empty renders are reported.

Results go to `.dsgen/screens/` (code + JSON). `dsgen eval` writes `report.md` and
`results.json` under `.dsgen/eval/<time>/`.

## Validation

`dsgen validate <file...>` (or `createValidator` from `src/validate/index.js`) checks a
generated module in two layers. Errors block; warnings and infos do not.

**Static rules** read only the catalog:

| Rule | Catches |
|---|---|
| `import-not-in-catalog` | imports from other packages, CSS imports, invented exports, `import()`, `require()` |
| `unknown-component` | JSX tags not imported from the catalog or defined in the file; invented subcomponents |
| `raw-html` | `<div>`, `<span>`… (hints at catalog components with the same meaning) |
| `disallowed-component` | deprecated components and providers |
| `unknown-prop`, `invalid-prop-value`, `missing-required-prop` | props and values the catalog does not allow, including each branch of a ternary and responsive objects |
| `escape-hatch-prop`, `inline-style`, `open-polymorphic-prop`, `prop-spread` | ways around the system's styling or around validation |
| `raw-color`, `hard-coded-size`, `unknown-token` | hex/rgb/hsl colors, px/rem values, `var(--x)` for tokens that don't exist |
| `composition` | subcomponents outside their parent, followed through local components (error when the stories prove it, warning when they mostly do or only the name says so) |
| `disallowed-react-api`, `missing-default-export`, `syntax-error` | `createElement` and similar bypasses; the screen must be the default export |
| `experimental-component` (info) | experimental components are allowed but flagged (once per component) |
| `usually-set-prop` (warning / info) | a prop the types call optional but every story passes, such as a table's column template; a warning (and a retry) when every example sets it, a note when most do. Enum and boolean props are left out, since those are stylistic choices |

**Type check**: the module is compiled against the design system's own `.d.ts` files with
a TypeScript language service, which catches what static rules cannot see (values held in
variables, callback signatures, prop unions). Type errors on a line that already has a
static error are dropped, since the static message is more specific.

**Computed values.** A prop value that only reads constants in the file is resolved and checked
like a literal: a const, a lookup (`ROLE[member.role]`, `STATE[s].variant`), an element of a
const array reached through `.map(row => …)` (also after `.filter`, `.slice`, `.sort` or
`useMemo`), or a local helper whose every `return` is one of these. In JSX output, TypeScript widens such values to plain `string` and reports them as type
errors although the code is valid, so those widened-literal type errors are dropped for JSX and
left to the static check; in TSX they stay, because the project's own compiler would reject
them. Two things go unchecked in JSX: a value that depends on props or state, and a value
inside data passed to a typed prop (for example a `field` in a data table's `columns`), where
only TypeScript knows the allowed values and it widens right and wrong values alike. TSX output
has neither gap.

## Policy defaults (`dsgen.config.json`)

Every key is optional; edits apply to `dsgen validate` without re-ingesting.

| Key | Default | Effect |
|---|---|---|
| `escapeHatchProps` | `className`, `style`, `sx`, … | violations |
| `allowedHtmlElements` | `[]` | raw HTML is a violation |
| `polymorphicProps` | `as`, `forwardedAs`, `component` | allowed when typed as a closed enum (Heading's `as="h2"`), otherwise only with the values below |
| `polymorphicAllowedValues` | `h1`…`h6` | a heading level changes semantics, not styling |
| `allowStoryPolymorphicValues` | `true` | also any element the library's stories pass to that component (`Text as="p"`), except interactive ones (`a`, `button`, `summary`, …) |
| `allowRawSizesOnSizeProps` | `true` | px/rem on props and data keys named `*width`, `*height`, `*size` (`SkeletonBox height="4rem"`, column `minWidth`). Spacing, and anything inside `sx`/`style`, stays strict |
| `allowDynamicComponents` | `true` | `<item.icon />` is allowed (info) and left to the type check; a tag held in a string, or built from an off-catalog import (`styled.div`), is still a violation |
| `allowStoryPropsOnOpenTypes` | `true` | on components whose types accept any prop (Primer's `Stack.Item`), props the library's stories use are allowed (`grow`); CSS-like names (`marginTop`) are not |
| `propOverrides` | `{}` | extra props per component id, e.g. `{ "Stack.Item": ["grow"] }`; also silences type errors about them |
| `includeExperimental` / `includeDeprecated` | `true` / `false` | |
