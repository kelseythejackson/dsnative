# dsnative

[![CI](https://github.com/kelseythejackson/dsnative/actions/workflows/ci.yml/badge.svg)](https://github.com/kelseythejackson/dsnative/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A design-system-native UI generator. It builds a machine-readable catalog of a design system,
React or web components (components, props, variants, composition rules, usage examples and
tokens), generates screens from a description using only that catalog, checks every answer
statically and by rendering it, reports what the system lacks as gaps, and shows the rendered
screen next to its code.

dsnative was called dsgen until December 2026. Workspaces made before the rename keep working:
when a folder has no `.dsnative/` or `dsnative.config.json`, dsnative uses its `.dsgen/` and
`dsgen.config.json`, and `DSGEN_CHROMIUM_PATH` still works in place of `DSNATIVE_CHROMIUM_PATH`.

Status: **all four stages are done**: catalog, validator, generation loop with eval, and the
preview studio.

## Results

Claude Opus 5.5, December 2026, one run each. A build case passes when the code is compliant
and renders; a gap case passes when the model names the missing piece and fakes nothing. The
baseline gets the same rules and output format but no catalog, and one attempt: a coding agent
told to use the library from memory.

| Design system | Cases | With the catalog | First attempt | Baseline | Cost (catalog / baseline) |
|---|---|---|---|---|---|
| [Primer](https://primer.style/react) (`@primer/react`), React | 18: 13 build, 5 gap | **18/18** | 17/18 | 10/18 | $1.31 / $0.83 |
| [Gesso](https://www.npmjs.com/package/gesso-ui) (`gesso-ui` 0.4.0), web components | 21: 16 build, 5 gap | **21/21** | 21/21 | 0/21 | $0.69 / $0.48 |

The model knows Primer from its training, so without the catalog it gets 10 cases right; the
other 8 break the design system's rules, and it handles 2 of the 5 gap cases. Gesso is new to
it: without the catalog it used no Gesso element in any screen, declining to guess names, and
passed nothing. With the catalog, every Gesso screen passed on its first attempt, and none had
an accessibility issue.

What these numbers don't show:

- The grade checks that a screen follows the design system and renders, not that it does
  everything the request asks. Read the screens themselves (`report.md`, or the gallery).
- Results vary between runs. Six Primer runs with the catalog all ended at 18/18, but passed
  between 11 and 17 cases on the first attempt.
- The Primer runs predate the accessibility check. Gesso's catalog was built from its
  repository, whose docs supply the examples; the npm package has none.

## Install

In the app that uses your design system:

```sh
npm install --save-dev dsnative
npx playwright-core install chromium-headless-shell   # once: the browser used for render checks
npx dsnative run <design-system-package> "A billing page with past invoices"
```

dsnative reads the design system from your project's `node_modules` (or a folder path) and
renders screens with your project's own copy of React, so a React design system needs `react`,
`react-dom` and `@types/react` installed, as it would anyway. A web component library needs
nothing else. Generation needs Claude API credentials: `ANTHROPIC_API_KEY`, or `ant auth login`.

## One command

```sh
ant auth login                       # or set ANTHROPIC_API_KEY
node bin/dsnative.js run vendor/primer-react/packages/react "A billing page with past invoices"
```

`run` builds or refreshes the catalog when needed (missing, built for another target, older
than `dsnative.config.json`, or the installed version changed), generates, validates, renders,
prints the result and opens it in the studio: the live screen beside its code, with violations,
gaps and every attempt. `--no-studio` only prints; `--tsx` writes TSX.

`dsnative --help` lists the commands and `dsnative <command> --help` its options. Values can follow
a space or an equals sign (`--port 4500`, `--port=4500`). An unknown option, a missing value or a
number out of range is an error before anything runs.

```sh
npm start                            # the studio on its own (opens the link with its token)
```

In the studio you can describe new screens, edit the generated code and re-check it (validator
plus headless render, with the preview updated), switch the preview between widths, and browse
earlier screens and eval runs.

## Try it on GitHub Primer

```sh
npm install
npx playwright-core install chromium-headless-shell   # once: the browser used for render checks
npm run setup:primer      # clone Primer's source (for stories) at the installed version
npm run ingest:primer     # writes .dsnative/catalog.json and .dsnative/catalog.html
npm run verify:primer     # compare against Primer's own docs metadata
npm run verify:stories    # run the validator over Primer's own stories
npm test
npm run lint              # ESLint
npm run typecheck         # TypeScript over the JavaScript (JSDoc types, src/types.js)

node bin/dsnative.js validate screen.jsx   # exit code 2 when there are errors
```

## Point it at any design system

```sh
node bin/dsnative.js ingest <package-name-or-path>
```

`ingest` detects settings and writes `dsnative.config.json`, which you can edit. Running it again for the same design system keeps your edits (`--force` re-detects, still keeping them); pointing it at a different one detects that one afresh and keeps the old file as `dsnative.config.json.bak`. It works with:

- an installed npm package (`@acme/ds`), or a package or repo directory. A repo checkout
  without built types borrows declarations from the installed package of the same name.
- TypeScript declarations (preferred), falling back to react-docgen for JS/PropTypes
  sources.
- Storybook CSF2 and CSF3 stories, and Markdown/MDX code blocks.
- tokens as CSS custom properties, DTCG JSON or Style Dictionary JSON/JSON5, including
  themes.

For a web component library, ingest also loads the library's script once in headless Chromium
and lists any element the manifest has but the script never defines, which usually means the
browser bundle is older than the manifest. Those elements are flagged in the catalog report,
and the validator warns when a screen uses one. If the package doesn't ship that script (Shopify
Polaris loads its elements from Shopify's CDN), save it locally and name it in
`dsnative.config.json` as `"script": "vendor/polaris.js"`. The render check, studio preview
and gallery all load the library's script in `<head>`, the way an app includes it:

- **Classic script** (Polaris): runs at once, so elements are created already defined.
  Polaris's `s-query-container` throws if it is instead upgraded after the markup is parsed.
- **ES module** (Carbon, Gesso): deferred, as a module script is, so it runs once the page is
  parsed. Carbon's `cds-table` reads its children when it connects, so they have to be there.

Some packages define only part of the library from their main entry. Carbon's `es/index.js`
leaves out `cds-grid`, `cds-form` and about ninety more, which ship as separate modules. When
elements are missing, ingest looks for each one's module from the manifest
(`./src/components/grid/grid.ts` → `es/components/grid/grid.js`). It adds those modules to the
runtime and loads it again, keeping them only if fewer elements are missing and nothing new
throws.

Manifest notes:

- **Format.** Besides the Custom Elements Manifest schema, ingest reads
  web-component-analyzer's older `{ "tags": [...] }` format.
- **Left out.** Elements defined in stories, examples, demos or tests are dropped, and so are
  entries whose tag isn't a valid custom element name.
- **Previews.** Elements from `next/`, `preview/`, `experimental/`, `beta/` or `labs/`
  folders, or with a tag like `cds-preview-*`, count as experimental. Set
  `"includeExperimental": false` to keep them out of the prompt.
- **Slots.** web-component-analyzer lists only slots with a `@slot` tag, never the default
  slot, so its slot lists are treated as partial. Ingest adds the slots each element's shipped
  module renders. The validator doesn't call content "never shown" in such an element, and an
  unknown slot name is a warning.
- **Types.** Attribute types named by a TypeScript enum resolve to the enum's values, without
  its `@deprecated` members. Object shapes and platform types (`Date`, `HTMLElement`) are open
  types.

Some libraries keep their theme tokens in a separate package (Carbon's `--cds-*` tokens are
in `@carbon/styles`, applied by a theme class). Point `tokens` at a stylesheet that sets them
on `:root`; it is also loaded with every render.

When a library has no examples to learn from, a part's parent comes from its description
("Use only as a child of `s-select`", "a child of table body"). A parent guessed from the
name alone (`s-button` → `s-button-group`) stays a suggestion until examples confirm it.

Nothing is specific to one library. `test/fixtures/` holds two small design systems
with different conventions, and the tests run against both of them and against Primer.

## Architecture

dsnative is one engine with a framework adapter per kind of design system. The adapter supplies
what depends on the framework; the core is shared.

| Shared core | Framework adapter (`src/adapters/<name>/`) |
|---|---|
| Catalog builder: usage statistics, composition rules, example selection, tokens, quality summary (`src/ingest/index.js`) | Config detection and policy defaults; extracting components, props and examples |
| Generation loop, retries, cost (`src/generate/`) | Validator rules and type check |
| Headless Chromium runner (`src/render/browser.js`) | Prompt text; bundling and mounting a screen; the studio preview |
| Studio, eval, CLI | |

Catalogs and configs record their `framework`; a catalog or config without the field is React.

| Adapter | Recognizes | Catalog from | Status |
|---|---|---|---|
| `react` | any React package (the fallback) | TypeScript declarations or react-docgen, Storybook stories, docs | catalog, validation, generation, render, studio |
| `html` | a package with a Custom Elements Manifest (`custom-elements.json`), e.g. a Lit library | the manifest, attribute types from its `.d.ts` files, `html` code blocks in its docs, its utility-class stylesheets | catalog, validation, generation, render, studio |

For web components, `ingest` reads every custom element's attributes (named types such as
`ButtonVariant` resolved to their values), events, slots, CSS parts and custom properties;
infers where a part belongs (`<x-tab>` inside `<x-tabs>`) from its description or name and
checks that against the examples; marks examples that use inline styles, scripts, generic
`<div>`/`<span>` boxes, unknown elements or non-utility classes as off-system; and records the
script and stylesheets a page loads to use the elements. Inline SVG icons are allowed inside the
library's elements (`inlineSvgIcons`, on by default) when drawn with plain shape elements; an
`<svg>` outside a component, or one holding `<foreignObject>` or `<script>`, is off-system.

Generated web component screens are HTML fragments (`.html`). For the render check and the
studio preview, the library's script is bundled once with esbuild (its bare imports, such as
`lit`, resolved from the package) together with its stylesheets, and the fragment is loaded with
them in headless Chromium. An element that throws while rendering fails the check; console
errors and elements the script never defines come back as warnings. Libraries that inherit the
page's font get a plain system font, standing in for the app's own page styles.

## Check a design system: `dsnative doctor`

```sh
npx dsnative doctor <package-or-path>   # or no argument, for the one in dsnative.config.json
```

Reports how well dsnative can work with a design system before you pay for a model call. It builds
the catalog in memory, then checks:

| Check | Looks at |
|---|---|
| Components, Props, Examples, Tokens | what ingest found |
| Prompt | how many tokens (estimated) it takes to describe the system to the model, which every screen pays for; too many for a model is a problem |
| Validator | whether correct code is accepted and mistakes are caught: wrong values for style props (`variant`, `color`, …) and props that don't exist |
| Setup | whether the library bundles, Chromium starts and your [`setup` module](#providers-that-need-props) works |
| Rendering | every usable component, rendered on its own with only its required props, inside the parent it needs |

For React, the library's own type declarations decide what correct code is: where the compiler accepts
a component and dsnative's rules don't, dsnative has misread the library. For web components it is each
element on its own, and the examples in the library's docs.

In the rendering check, required props get the value the library's stories use most, or a placeholder. A component ends up
in one of four groups: it rendered; it showed nothing (normal for a closed menu or dialog); it
threw; or it could not be tested fairly, because it needs real data or may have rejected a
placeholder. One that threw isn't necessarily broken. Often it needs something its types don't
say, such as a label, which a generated screen would miss too.

`doctor` makes no model calls and writes no files: checking another library leaves your config
alone. It exits 2 when something stops dsnative from working (no components, a prompt that doesn't
fit, correct code refused for more than 5% of components, a setup that fails, or more than half of the
tested components throwing); warnings alone exit 0. `--json` prints the
whole report. It can't tell whether components look right, or how well the model will use them:
run an eval for that.

## How extraction works

| What | How |
|---|---|
| Components | TypeScript checker: an export (or its uppercase member, e.g. `ActionList.Item`) is a component if it is a valid `JSXElementConstructor` |
| Props | First non-generic call signature (what plain JSX is checked against); own props are kept apart from HTML/ARIA props inherited from `@types/react` |
| Variants | Literal unions, including literals hidden inside responsive objects and branded `string & {}` unions |
| Status | Entry point (`/experimental`, `/deprecated`) and `@deprecated` JSDoc; providers are excluded from generation |
| Examples | Babel parses stories; story args are inlined; each example is marked on-system or not (raw HTML, escape-hatch props, non-catalog imports) |
| Composition | A subcomponent must sit inside its parent when every story that shows its surrounding JSX agrees. Without stories, the parent is guessed from the name and tested by rendering the part with and without it (needs the package installed and Chromium): one that renders alone has no such rule, one that throws alone but works inside does, and the rest stay marked as guesses |
| Tokens | Categorized by `$type`, name and value; references are resolved; per-theme values are kept |

## Generation

Needs Claude API credentials: `ant auth login` (or `ANTHROPIC_API_KEY`).

```sh
node bin/dsnative.js generate "A repository settings page with a danger zone"   # add --tsx for TSX
node bin/dsnative.js eval evals/primer.json                                     # 18 cases, full report
node bin/dsnative.js eval evals/primer.json --max-cost=5                         # stop spending at $5
```

1. The system prompt is built from the catalog: every usable component with its props,
   values, placement rules and one on-system example, the icon set, and the policy as rules.
   It is identical for every request, so it is cached. What a large library repeats is said
   once. A prop or attribute that three or more components take with the same type and default
   is described in a shared section, and each component names it on a `shared:` line; the
   shared entry keeps a description only if most of them give it. A value list that is long or
   used more than once is printed in full once as a named set (`$space`, `$icon`), never
   truncated. A set that is mostly another is written as the difference. That cut the prompt by
   about 40% for Carbon and about 20% for Primer, Polaris and Gesso (measured when it was
   called Minnow).
2. The model (`claude-opus-5-5` by default) returns JSON: `code`, `gaps`, `status`, `notes`.
3. Before the first model call, dsnative checks that headless Chromium starts and that the design
   system bundles. If not, it stops and says what to fix. The same kind of problem found later
   ends the run without a retry, since the model can't fix it.
4. The validator checks the code, and compliant code is rendered headlessly. Errors, React
   warnings from the render and `usually-set-prop` warnings go back to the model (with allowed
   values and hints), up to `--max-retries` (3). The best attempt is kept, so a retry never
   replaces compliant code with worse code. If it still fails, the code is returned with its
   violations listed, never silently.
5. The final code is bundled with esbuild, wrapped in the system's providers, and mounted in
   headless Chromium; uncaught errors, React console errors, empty renders and renders that
   don't finish within 10 seconds are reported.
6. A screen that rendered cleanly is checked for accessibility with
   [axe-core](https://github.com/dequelabs/axe-core) against WCAG 2.0–2.2 A and AA, shadow DOM
   included. Rules about a whole document (its title, `lang`, skip links) are off, since a screen
   is a fragment of a page. Findings are listed by rule and impact in the CLI output, the result
   JSON (`render.accessibility`), the studio and the eval report. They don't fail the render.
   Critical findings on the screen's own elements (a button or field with no name, an image
   with no text alternative) go back to the model as warnings that earn a retry, each rule once:
   if the next answer still breaks it, the cause is likely in the library, and the loop moves
   on. Findings inside a component's shadow root, and serious or lesser ones, are only
   reported. The best attempt is kept, so a retry never trades compliance for accessibility.
   axe finds only what a machine can detect (missing names and labels, contrast, ARIA misuse);
   a screen with no findings still needs a person to check it.

For a web component library the prompt lists elements with their attributes, slots and
placement rules, the allowed native elements, and the utility classes folded into families
(`gs-gap--{0|1|2|3|4|6|8}*`).
`evals/gesso.json` holds 21 cases for [Gesso](https://www.npmjs.com/package/gesso-ui)
(`npm install gesso-ui`, then `dsnative ingest gesso-ui`): 16 it can build and 5 that need
something it doesn't have (date picker, chart, rich text editor, map, video player). The npm
package ships no docs, so a catalog built from it has no examples; ingest Gesso's repository
instead to get the examples from its docs site.

`dsnative eval` checks the case file before anything runs: unknown keys, a missing or repeated
`id` (ids name the result files, so they hold only letters, digits, dots, dashes and
underscores), a `kind` other than `build` or `gap`, and gap cases without `expectGap` are errors
that name the case. It exits 0 when every case ran and passed (a build case compliant and
rendering, a gap case naming its gap without faking it), 2 otherwise, and 1 for a setup or
usage problem, like `validate` and `generate`.

Results go to `.dsnative/screens/` (code + JSON). `dsnative eval` writes `report.md` and
`results.json` under `.dsnative/eval/<time>/`, and rewrites both after every case, so a run that
is stopped keeps what it finished. `summary.complete` is false for such a run, and
`summary.notRun` lists the cases that didn't run.

`--max-cost=<usd>` caps what an eval run spends. Once the cost so far reaches it, no model call
starts. A case that is between attempts keeps its best attempt, cases not started are listed as
not run, and the report says the cap stopped it. Calls already in flight finish, so the total can
go over the cap by at most one call per concurrent case (`--concurrency`, 3 by default). The cap
needs a model whose price dsnative knows (`claude-opus-5-5`, `claude-sonnet-5-5`).

## Gallery

```sh
node bin/dsnative.js gallery .dsnative/eval/<time> ../other-workspace/.dsnative/eval/<time> --to=gallery
```

Turns eval runs into a static site: for each design system, its headline numbers, and for each
case the request, the screen rendered live, the code, every attempt with the validator's
messages, and the gaps the model reported. Each eval folder's catalog and project root are
found from the folder, so runs from different workspaces (a React library and a web component
library, say) go in one site. The design system is bundled once per system, as a classic
script (one minified bundle with every screen for React; the library's runtime for web
components), so 35 screens across Primer and Gesso (then Minnow) came to about 2 MB. Screens run in
frames with `sandbox="allow-scripts"` and a policy that blocks network calls and form posts. Publish
the folder to any static host, or serve it locally (`npx serve gallery`); opened straight from
the file system, the previews stay blank, since browsers keep sandboxed frames from loading
local scripts.

Publishing a gallery copies each design system's code, so its licence comes with it. Beside
each system's `screens.js` and `styles.css`, the gallery writes `LICENSES.txt`. It carries the
licence text of every package esbuild bundled into them, found from the bundle's metafile, and
the page's footer links to it. The bundles also keep their `/*!` licence comments.

The build warns about any package that ships no licence file (its `package.json` licence and
author are listed instead) and about bundled files that belong to no package, such as a
`script` saved under `vendor/`. Check those terms before you publish. A permissive licence
covers code, not brand names, logos or separately licensed fonts.

`sh scripts/publish-gallery.sh <eval-folder>[,<baseline-folder>]...` builds the demo site into a
local `gh-pages` branch (through a worktree under `.dsnative/`, so your checkout is untouched) and
commits it; push the branch and point GitHub Pages at it. The site is a landing page
(`scripts/site/`) with the gallery under `gallery/`. Every number on the landing page is read from
the eval runs, and a baseline run (`dsnative eval --baseline`) after a comma adds the
without-the-catalog comparison. To build it without committing:
`node scripts/site/build.js --to <dir> <eval-folder>[,<baseline-folder>]...`

## Validation

`dsnative validate <file...>` (or `createValidator` from `src/validate/index.js`) checks a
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
| `composition` | subcomponents outside their parent, followed through local components (error when the stories prove it, warning when they mostly do, when the part fails to render without it, or when only the name says so) |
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

### Web components (HTML)

For an `html` catalog, `dsnative validate screen.html` checks an HTML fragment with parse5, so
every violation has a line and column:

| Rule | Catches |
|---|---|
| `unknown-element`, `disallowed-component` | custom elements the catalog doesn't have (with the closest names, or report a gap) and deprecated ones |
| `undefined-element` (warning) | an element in the manifest that the library's script never defines, found at ingest (a stale build) |
| `raw-html`, `disallowed-element`, `not-a-fragment` | native elements outside `allowedHtmlElements` (content, structure, tables, media, links, `span` and `form` by default; never `div`; `<button>` hints at the library's button); `<script>`, `<style>`, `<iframe>`…; whole documents |
| `unknown-attribute`, `invalid-attribute-value` | attributes the element doesn't declare (global, `aria-*` and `data-*` are fine; a property without an attribute is called out), enum and number values, and `disabled="false"`, which turns a boolean attribute on |
| `escape-hatch-attribute`, `inline-event-handler`, `unknown-class` | `style`, `onclick`, classes that aren't the library's utilities |
| `composition`, `unknown-slot`, `missing-slot` | parts outside their element; `slot="x"` where the parent has no slot x; a part the examples always put in one slot (`<x-tab slot="tab">`) |
| `ignored-content` | text or unslotted children inside an element with named slots only, which never show (sample text inside a textarea element whose value is an attribute) |
| `html-syntax`, `unclosed-element` | self-closed custom elements (`<x-icon />` swallows what follows), duplicate attributes, stray end tags |
| `inline-svg` | an `<svg>` outside a library element, or non-drawing elements inside one |
| `duplicate-id`, `missing-id-reference` (warning) | ids, and `for`/`aria-describedby`/`form`… pointing at ids not in the screen |
| `usually-set-prop` (warning / info), `no-components` | as for React |

Run over Gesso's own docs (when it was called Minnow), it passes 262 of the 264 examples ingest
marks on-system (the two are whole-page snippets with `<html>`) and fails all 511 off-system
ones.

## Security model

Generated code is untrusted: it comes from a model, and the studio lets you edit it. dsnative
treats it that way.

- **Rendering happens in a browser, not in Node.** Render checks mount the screen in headless
  Chromium (via `playwright-core`), so screen code cannot reach the file system, environment
  variables (your API key) or child processes. Every network request from the page is refused,
  and a render that doesn't finish in time is stopped. Set `DSNATIVE_CHROMIUM_PATH` to use a
  different Chromium or Chrome binary.
- **Only catalog imports are bundled.** The bundler refuses any import the validator would
  refuse (relative and absolute paths, Node built-ins, other packages), even for code that
  failed validation.
- **The studio only answers itself.** It listens on `127.0.0.1` and refuses requests whose
  `Host` isn't the loopback address (stopping DNS rebinding), whose `Origin` is another site,
  that a browser marks cross-site, or that POST anything but JSON. A website open in the same
  browser therefore can't drive the studio.
- **The studio's API needs a token.** Each start makes a random token, which only the link the
  CLI prints (and opens) contains. The page keeps it for that tab, takes it out of the address
  bar and sends it in a custom header with every API call. Anything that reaches the port
  without it gets 401: another local program, or a browser that sends none of the headers
  above. Preview addresses are keyed with the same token, so they can't be guessed from code.
- **Closing the tab stops a generation.** When the browser disconnects, the model call in
  flight is aborted and no retry follows, so nothing more is paid for.
- **Previews are sandboxed.** The preview page's policy puts it in a sandbox with an opaque
  origin, in the studio's frame and when opened in a tab of its own, and blocks fetch, XHR and
  WebSockets, so a screen can't call the studio's API.

What leaves your machine: generation sends the catalog-based system prompt and your screen
description to the Claude API with your own credentials. Validation and rendering make no
network calls. The studio, the catalog report and the gallery embed their fonts (from the
Fontsource packages, SIL Open Font License), so opening them sends nothing anywhere.

## Policy defaults (`dsnative.config.json`)

Every policy key is optional; edits apply to `dsnative validate` without re-ingesting. An unknown
key, or a value of the wrong type, is an error that names it, so a typo can't quietly switch a
rule off.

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
| `previewProviders` | detected | React: ids of the provider components wrapped around a rendered screen, each rendered without props |
| `setup` | none | React: a module whose `Wrapper` goes around every rendered screen instead, for providers that need props ([below](#providers-that-need-props)). Can't be combined with `previewProviders` |
| `escapeHatchAttributes` | `style` | web components: violations |
| `inlineSvgIcons` | `true` | web components: inline SVG icons are allowed inside the library's elements |
| `allowedClasses` | none | web components: class names to allow besides the library's utility classes |

### Providers that need props

dsnative wraps a rendered screen in the library's own providers when they work without props. One
that needs a value, such as a theme object, has to come from you; `ingest` names the providers it
can't supply. Write a module that exports `Wrapper`, and name it in `dsnative.config.json`:

```jsx
// dsnative.setup.jsx, with "setup": "dsnative.setup.jsx" in dsnative.config.json
import { ThemeProvider } from '@acme/ds'
import { theme } from './src/theme'
import './src/global.css'

export function Wrapper({ children }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>
}
```

- The path is relative to the config file. Use `.jsx` or `.tsx` when the module contains JSX.
- `Wrapper` replaces the detected providers, so include every one the library needs.
- It is your code, so it may import anything. Generated screens still import only from the
  catalog, and can't import the setup module.
- It is used by render checks, the studio preview and the gallery. The render check leaves out
  CSS, as it does for the library's own.
- Before the first model call, dsnative renders an empty screen inside it. If the module doesn't
  bundle, throws or never renders its children, the run stops there and costs nothing. Network
  requests are blocked, so it can't wait for one.
- A gallery's `screens.js` contains the setup module and everything it imports. Don't import
  anything into it that you wouldn't publish.

## Releasing

The package holds only `bin/`, `src/`, the README and the license (`files` in package.json);
React and Primer are dev dependencies used by the tests and the Primer scripts.

Releases are published by [the release workflow](.github/workflows/release.yml), never from a
laptop. Pushing a version tag runs the full CI on that commit, publishes to npm with a
[provenance statement](https://docs.npmjs.com/generating-provenance-statements) that ties the
package to the workflow run and commit, and creates a GitHub release from the changelog.

Version bumps go through a pull request like any change, then the merge commit on `main` is
tagged:

```sh
git switch -c release-0.2.0
npm version minor --no-git-tag-version     # or patch: package.json and package-lock.json
# move the notes under "## [0.2.0] - <today's date>" in CHANGELOG.md, commit, open a PR, merge it
git switch main && git pull
git tag v0.2.0 && git push origin v0.2.0
```

The workflow stops before publishing if the tag doesn't match `package.json`, the changelog
section for the version is missing or still says Unreleased, or the commit isn't on `main`.
`npm run smoke:pack` runs the packed-install check locally.

For the first release, 0.1.0 is already in `package.json`: date its changelog heading in a pull
request, then tag the merge commit as `v0.1.0`.

npm access: the first publish needs an npm automation token as the repository secret `NPM_TOKEN`.
Once the package exists, set up [trusted publishing](https://docs.npmjs.com/trusted-publishers)
for this repository and `release.yml` on npmjs.com, then delete the token and the secret.
