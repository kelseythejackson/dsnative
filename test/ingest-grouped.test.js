// Patterns common in React libraries: parts exported as a group (and again under flat names),
// components with several call signatures, and docs whose code blocks are not valid modules.
import { test, before } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { detectConfig } from '../src/config.js'
import { buildCatalog } from '../src/ingest/index.js'
import { createValidator } from '../src/validate/index.js'
import { buildSystemPrompt } from '../src/adapters/react/prompt.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
let catalog, validator
before(async () => {
  catalog = await buildCatalog(detectConfig('test/fixtures/grouped-ds', root).config, { projectRoot: root })
  validator = createValidator({ catalog, projectRoot: root })
})
const validate = (imports, jsx) => validator.validate(`import { ${imports} } from '@grouped/ds'\nexport default function S() { return ${jsx} }`)
const messages = r => r.violations.filter(v => v.severity !== 'info').map(v => `${v.message} ${v.hint || ''}`)

test('a part listed in a group and under a flat name is one component', () => {
  assert.deepEqual(Object.keys(catalog.components).sort(), ['Button', 'Dialog.Content', 'Dialog.Root', 'Dialog.RootProvider', 'DialogBody', 'Icon', 'Text', 'Type.Body', 'Type.Heading'])
  const content = catalog.components['Dialog.Content']
  assert.equal(content.group, 'Dialog')
  assert.deepEqual(content.aliases, [{ name: 'DialogContent', importPath: '@grouped/ds' }])
  assert.equal(catalog.components.DialogBody.status, 'deprecated')
})

test('the Root of a group holds its other parts; a group without one has no parent', () => {
  const parents = Object.fromEntries(Object.values(catalog.components).filter(c => c.group).map(c => [c.id, c.parentId ?? null]))
  assert.deepEqual(parents, { 'Dialog.Root': null, 'Dialog.RootProvider': null, 'Dialog.Content': 'Dialog.Root', 'Type.Heading': null, 'Type.Body': null })
})

test('grouped and flat names both validate, together too', () => {
  assert.deepEqual(messages(validate('Dialog', '<Dialog.Root open><Dialog.Content size="small">Hi</Dialog.Content></Dialog.Root>')), [])
  assert.deepEqual(messages(validate('Dialog, DialogContent', '<Dialog.Root><DialogContent>Hi</DialogContent></Dialog.Root>')), [])
  assert.deepEqual(messages(validate('Type', '<Type.Heading>Hi</Type.Heading>')), [])
  assert.match(messages(validate('Dialog', '<Dialog.Content size="huge">Hi</Dialog.Content>')).join('\n'), /inside <Dialog\.Root>[^]*"huge"/)
})

test('a part outside its Root is caught however the screen is exported', () => {
  const part = '<Dialog.Content>Hi</Dialog.Content>'
  for (const code of [`export default function S() { return ${part} }`, `function S() { return ${part} }\nexport default S`, `const S = () => ${part}\nexport { S as default }`, `export default () => ${part}`]) {
    assert.deepEqual(validator.validate(`import { Dialog } from '@grouped/ds'\n${code}`).violations.map(v => v.rule), ['composition'], code)
  }
})

test('using the group itself, or a part it lacks, names the parts', () => {
  assert.match(messages(validate('Dialog', '<Dialog>Hi</Dialog>'))[0], /<Dialog> is a group of components.*Its parts: Dialog\.Root, .*Dialog\.Content/)
  assert.match(messages(validate('Dialog', '<Dialog.Panel>Hi</Dialog.Panel>'))[0], /<Dialog\.Panel> is not in the catalog\. Available: .*Dialog\.Content/)
})

test('the prompt says how to import a group, and lists each part once', () => {
  const prompt = buildSystemPrompt(catalog)
  assert.match(prompt, /### <Dialog\.Root> — import \{ Dialog \} from "@grouped\/ds"/)
  assert.match(prompt, /#### <Dialog\.Content> \[must be inside <Dialog\.Root>\]/)
  assert.doesNotMatch(prompt, /## <DialogContent>/)
})

test('a prop is required only when every call signature requires it', () => {
  const required = id => catalog.components[id].props.filter(p => p.required).map(p => p.name)
  assert.deepEqual(required('Button'), [])
  assert.deepEqual(required('Icon'), ['name'])
  assert.deepEqual(catalog.components.Button.props.map(p => p.name).sort(), ['children', 'href', 'onPress', 'variant'])
  assert.deepEqual(messages(validate('Button', '<Button variant="solid">Save</Button>')), [])
  assert.deepEqual(messages(validate('Button', '<Button href="/a">Go</Button>')), [])
  assert.match(messages(validate('Button', '<Button variant="filled">Save</Button>'))[0], /"filled"/)
})

test('a docs block that is not valid code is skipped and reported, and the rest are used', () => {
  assert.match(catalog.quality.diagnostics.join('\n'), /Skipped 1 code block in the docs that is not valid code: docs\/usage\.md:5 \(Duplicate declaration "Icon"\)/)
  assert.deepEqual(catalog.components['Dialog.Content'].rules, { requiresAncestor: 'Dialog.Root', evidence: 'stories', observed: 1 })
})
