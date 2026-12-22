# Changelog

Notable changes to dsnative. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and versions follow [Semantic Versioning](https://semver.org/). Until 1.0, a minor version may
change the CLI, the config file or the catalog format.

## [0.1.0] - Unreleased

The first release. dsnative was called dsgen until December 2026; folders and config files made
under that name still work.

### Added

- `dsnative ingest` builds a catalog of a design system: components, props and their values,
  placement rules, examples and tokens. It reads React libraries (TypeScript declarations or
  PropTypes, Storybook stories, docs) and web component libraries (a Custom Elements Manifest,
  HTML examples in the docs, utility-class stylesheets), and writes a report beside the catalog.
- React components exported as a group (`export * as Dialog`) are recognized: `<Dialog.Root>` and its parts
  validate, and the same parts under flat names (`DialogContent`) count as one component.
- `dsnative doctor` checks how well dsnative can work with a design system, with no model calls and
  without writing anything: what ingest finds, how big the prompt is, whether the validator accepts
  correct code and catches mistakes, whether the setup works, and whether each component renders
  on its own. `--json` prints the full report; exit code 2 when it isn't usable.
- `dsnative validate` checks screens against the catalog: unknown components, props and values,
  raw HTML, styling escape hatches, hard-coded colors and sizes, placement, and, for React, a
  type check against the library's own declarations. Exit code 2 when a screen fails.
- `dsnative generate` asks Claude for a screen built only from the catalog, sends violations back
  for up to three retries, renders the result in headless Chromium, and reports what the design
  system is missing as gaps.
- `dsnative eval` runs a set of cases and grades them; `--baseline` runs the same cases without
  the catalog for comparison, for React and web component libraries. Results are saved after every case, and `--max-cost` caps what a
  run spends. Case files are checked before a run, and the exit code is 2 unless every case ran
  and passed. Eval sets for Primer, Carbon, Polaris and Gesso are included.
- The render check runs axe-core on each screen that renders cleanly and reports WCAG A/AA
  issues by rule and impact, in the CLI, the result JSON, the studio and eval reports. Critical
  issues on the screen's own elements go back to the model for one retry per rule.
- `dsnative gallery` turns eval runs into a static site; `dsnative studio` and `dsnative run`
  open a local web UI to generate, edit, re-check and preview screens.
- Policy settings in `dsnative.config.json` (escape hatches, allowed HTML, polymorphic values,
  per-component overrides).
- `setup` in `dsnative.config.json` names a module whose `Wrapper` goes around every rendered React
  screen, for providers that need props, such as a theme object. It is checked before any model
  call, and `ingest` names the providers that need it.

### Fixed

- React parts without examples were always told to go inside the parent in their name, which is wrong
  where the dot only groups things (Ant Design's `Input.TextArea`, `Typography.Text`). Ingest now
  renders each such part with and without that parent and drops the rules that don't hold.
- One docs code block that isn't valid code (two imports of the same name, say) stopped ingest. It
  is now skipped and reported in the ingest notes.
- A component with several call signatures took its props from the first alone, so MUI's `<Button>`
  seemed to require `href`. A prop is now required only when every signature requires it, and props
  that one variant forbids are described by a variant that takes them.
- A part placed outside its parent went unnoticed in a screen written as
  `export default function Screen()`: the export was taken for a use elsewhere.
- The gallery wraps React screens in the providers named by `previewProviders`, as render checks and
  the studio do. It ignored the setting before.
- Prop types read from TypeScript declarations asked for type aliases with a misspelled flag, so
  the setting never applied. It is spelled correctly now; Primer's catalog comes out the same.
- `ingest --config=<path>` with the config in another folder wrote the design system's paths
  relative to the current folder but read them relative to the config's, so the catalog build
  failed. Paths are now written relative to the config, and its folder is created if missing.
- Ingesting a web component library took about a minute longer than needed: the browser the
  runtime check opened stayed up until its idle timer. Ingest now closes it.

### Security

- Screens render in headless Chromium with every network request refused, never in Node.
- The bundler takes only imports the catalog allows.
- The studio listens on loopback only, checks Host, Origin and fetch metadata, and needs a token
  from the link the CLI prints. Previews run sandboxed with an opaque origin, also when opened in
  a tab of their own.
