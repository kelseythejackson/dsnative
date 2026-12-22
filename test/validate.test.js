// Validator corpus: on-system snippets that must pass and off-system snippets that must fail
// with the expected rule. Fixtures cover a typed library (acme) and an untyped one (legacy);
// the Primer corpus runs when vendor/ is present.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { detectConfig } from '../src/config.js'
import { buildCatalog } from '../src/ingest/index.js'
import { closeBrowser } from '../src/render/browser.js'
import { createValidator } from '../src/validate/index.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const primerTarget = 'vendor/primer-react/packages/react'
const primerAvailable = fs.existsSync(path.join(root, primerTarget, 'package.json'))
const v = {}

before(async () => {
  for (const [key, target] of [['acme', 'test/fixtures/acme-ds'], ['legacy', 'test/fixtures/legacy-ds'], ...(primerAvailable ? [['primer', primerTarget]] : [])]) {
    const catalog = await buildCatalog(detectConfig(target, root).config, { projectRoot: root })
    v[key] = createValidator({ catalog, projectRoot: root })
  }
})
after(() => closeBrowser())
after(() => { for (const x of Object.values(v)) x.dispose() })

/** Check one snippet: `errors` is the exact set of error rules expected; `warnings` likewise if given. */
function expectRules(validator, { code, errors = [], warnings }) {
  const r = validator.validate(code)
  const got = [...new Set(r.violations.filter(x => x.severity === 'error').map(x => x.rule))].sort()
  const detail = r.violations.map(x => `  ${x.line}: ${x.severity} ${x.rule}: ${x.message}`).join('\n')
  assert.deepEqual(got, [...errors].sort(), `errors differ:\n${detail}`)
  if (warnings) {
    const gotW = [...new Set(r.violations.filter(x => x.severity === 'warning').map(x => x.rule))].sort()
    assert.deepEqual(gotW, [...warnings].sort(), `warnings differ:\n${detail}`)
  }
  return r
}

// ---------------------------------------------------------------- acme (typed fixture)
const ACME = [
  { name: 'good: composition, enums, local component, hooks, tokens in data', errors: [], code: `
import { useState } from 'react'
import { Panel, Action, Columns, Field } from '@acme/ds'
import { Meter } from '@acme/ds/labs'
function Stat({ label, value }) { return <Meter label={label} value={value} tone="brand" /> }
export default function Dashboard() {
  const [q, setQ] = useState('')
  const stats = [{ label: 'CPU', value: 40 }, { label: 'Disk', value: 70 }]
  return (
    <Panel padding="m" elevated>
      <Panel.Header title="Usage" actions={<Action emphasis="low">Refresh</Action>} />
      <Panel.Body>
        <Field label="Filter" hint={q ? 'Filtering' : undefined} onValueChange={setQ} inputSize="small" />
        <Columns count={2} gap={q ? 's' : 'm'}>
          {stats.map(s => <Stat key={s.label} label={s.label} value={s.value} />)}
        </Columns>
      </Panel.Body>
    </Panel>
  )
}` },
  { name: 'import outside catalog', errors: ['import-not-in-catalog'], code: `
import { Panel } from '@acme/ds'
import { Grid } from 'some-ui-kit'
export default () => <Panel />` },
  { name: 'css side-effect import', errors: ['import-not-in-catalog'], code: `
import './screen.css'
import { Panel } from '@acme/ds'
export default () => <Panel />` },
  { name: 'invented component from the ds package', errors: ['import-not-in-catalog'], code: `
import { Panel, DataGrid } from '@acme/ds'
export default () => <Panel><DataGrid /></Panel>` },
  { name: 'invented subcomponent', errors: ['unknown-component'], code: `
import { Panel } from '@acme/ds'
export default () => <Panel><Panel.Footer /></Panel>` },
  { name: 'undeclared component', errors: ['unknown-component'], code: `
import { Panel } from '@acme/ds'
export default () => <Panel><Sidebar /></Panel>` },
  { name: 'raw html', errors: ['raw-html'], code: `
import { Panel } from '@acme/ds'
export default () => <Panel><div>hi</div></Panel>` },
  { name: 'deprecated component', errors: ['disallowed-component'], code: `
import { Box } from '@acme/ds'
export default () => <Box padding="m" />` },
  { name: 'provider component', errors: ['disallowed-component'], code: `
import { ThemeProvider, Panel } from '@acme/ds'
export default () => <ThemeProvider><Panel /></ThemeProvider>` },
  { name: 'unknown prop', errors: ['unknown-prop'], code: `
import { Action } from '@acme/ds'
export default () => <Action emphasys="high">Go</Action>` },
  { name: 'invalid enum value', errors: ['invalid-prop-value'], code: `
import { Action } from '@acme/ds'
export default () => <Action tone="danger">Go</Action>` },
  { name: 'invalid enum value in a ternary branch', errors: ['invalid-prop-value'], code: `
import { Action } from '@acme/ds'
export default ({ x }) => <Action emphasis={x ? 'high' : 'max'}>Go</Action>` },
  { name: 'invalid value held in a const is resolved statically', errors: ['invalid-prop-value'], code: `
import { Action } from '@acme/ds'
const tone = 'danger' as const
export default () => <Action tone={tone}>Go</Action>` },
  { name: 'wrong value type for boolean', errors: ['invalid-prop-value'], code: `
import { Panel } from '@acme/ds'
export default () => <Panel elevated="yes" />` },
  { name: 'escape hatch className', errors: ['escape-hatch-prop'], code: `
import { Panel } from '@acme/ds'
export default () => <Panel className="p-4" />` },
  { name: 'inline style', errors: ['inline-style'], code: `
import { Panel } from '@acme/ds'
export default () => <Panel style={{ padding: 8 }} />` },
  { name: 'raw hex color in data', errors: ['raw-color'], code: `
import { Meter } from '@acme/ds/labs'
const palette = ['#ff8800']
export default () => <Meter label={palette[0]} value={1} />` },
  { name: 'rgb color', errors: ['raw-color'], code: `
import { Field } from '@acme/ds'
export default () => <Field label="x" hint="rgba(0,0,0,.5)" />` },
  { name: 'hard-coded spacing', errors: ['hard-coded-size'], code: `
import { Field } from '@acme/ds'
const gap = '12px'
export default () => <Field label={gap} />` },
  { name: 'unknown token', errors: ['unknown-token'], code: `
import { Field } from '@acme/ds'
export default () => <Field label="x" hint="var(--color-green-500)" />` },
  { name: 'known token reference is fine', errors: [], code: `
import { Field } from '@acme/ds'
export default () => <Field label="x" hint="var(--color-blue-500)" />` },
  { name: 'issue numbers are not colors', errors: [], code: `
import { Field } from '@acme/ds'
const items = ['#123', '#4567']
export default () => <Field label={items[0]} hint="Fixes #123" />` },
  { name: 'missing required prop', errors: ['missing-required-prop'], code: `
import { Panel } from '@acme/ds'
export default () => <Panel><Panel.Header subtitle="x" /></Panel>` },
  { name: 'required children satisfied by JSX children', errors: [], code: `
import { Action } from '@acme/ds'
export default () => <Action>Save</Action>` },
  { name: 'required children missing', errors: ['missing-required-prop'], code: `
import { Action } from '@acme/ds'
export default () => <Action />` },
  { name: 'composition: subcomponent outside parent', errors: ['composition'], code: `
import { Panel } from '@acme/ds'
export default () => <Panel.Body>x</Panel.Body>` },
  { name: 'composition through a local component', errors: [], code: `
import { Panel } from '@acme/ds'
function Body() { return <Panel.Body>x</Panel.Body> }
export default () => <Panel><Body /></Panel>` },
  { name: 'composition: local component used outside parent', errors: ['composition'], code: `
import { Panel, Columns } from '@acme/ds'
function Body() { return <Panel.Body>x</Panel.Body> }
export default () => <Columns><Panel><Body /></Panel><Body /></Columns>` },
  { name: 'props spread onto a catalog component', errors: ['prop-spread'], code: `
import { Panel } from '@acme/ds'
export default (props) => <Panel {...props} />` },
  { name: 'createElement bypass', errors: ['disallowed-react-api'], code: `
import React from 'react'
import { Panel } from '@acme/ds'
export default () => React.createElement('div', null, 'x')` },
  { name: 'dynamic import', errors: ['import-not-in-catalog'], code: `
import { Panel } from '@acme/ds'
const Lazy = () => import('./other')
export default () => <Panel />` },
  { name: 'React 19 has no global JSX namespace (a real compile error)', errors: ['type-error'], code: `
import { Panel } from '@acme/ds'
export default function Screen(): JSX.Element { return <Panel /> }` },
  { name: 'missing default export', errors: ['missing-default-export'], code: `
import { Panel } from '@acme/ds'
export function Screen() { return <Panel /> }` },
  { name: 'syntax error', errors: ['syntax-error'], code: `
import { Panel } from '@acme/ds'
export default () => <Panel>` },
  { name: 'wrong callback type caught by the type check', errors: ['type-error'], code: `
import { Field } from '@acme/ds'
export default () => <Field label="x" onValueChange={(v) => v.toFixed(2)} />` },
  { name: 'TSX output passes', errors: [], code: `
import { useState, type ReactNode } from 'react'
import { Panel, Action } from '@acme/ds'
type Props = { title: string; children?: ReactNode }
function Section({ title, children }: Props) { return <Panel><Panel.Header title={title} /><Panel.Body>{children}</Panel.Body></Panel> }
export default function Screen() {
  const [n, setN] = useState<number>(0)
  return <Section title="Counter"><Action onClick={() => setN(n + 1)}>{String(n)}</Action></Section>
}` },
]

for (const c of ACME) test(`acme: ${c.name}`, () => expectRules(v.acme, c))

test('acme: experimental components are flagged, not blocked', () => {
  const r = expectRules(v.acme, { errors: [], code: `
import { Meter } from '@acme/ds/labs'
export default () => <Meter label="CPU" value={3} />` })
  assert.ok(r.violations.some(x => x.rule === 'experimental-component' && x.severity === 'info'))
})

test('acme: hints name the fix', () => {
  const r = v.acme.validate(`
import { Action } from '@acme/ds'
export default () => <Action emphasys="high" tone="danger">Go</Action>`)
  assert.match(r.violations.find(x => x.rule === 'unknown-prop').hint, /emphasis/)
  assert.match(r.violations.find(x => x.rule === 'invalid-prop-value').message, /"critical"/)
})

test('acme: policy can be tightened or extended per project', () => {
  const catalogFor = x => x.index.catalog
  const strict = createValidator({ catalog: catalogFor(v.acme), projectRoot: root, policy: { allowDynamicComponents: false } })
  expectRules(strict, { errors: ['unknown-component'], code: `
import { Panel } from '@acme/ds'
export default ({ As }) => <Panel><As /></Panel>` })
  strict.dispose()
  const extended = createValidator({ catalog: catalogFor(v.acme), projectRoot: root, policy: { propOverrides: { Columns: ['dense'] } } })
  expectRules(extended, { errors: [], code: `
import { Columns } from '@acme/ds'
export default () => <Columns dense>x</Columns>` })
  extended.dispose()
  expectRules(v.acme, { errors: ['unknown-prop'], code: `
import { Columns } from '@acme/ds'
export default () => <Columns dense>x</Columns>` })
})

// ---------------------------------------------------------------- legacy (untyped fixture)
test('legacy: static rules work without type declarations', () => {
  expectRules(v.legacy, { errors: [], code: `
import { Button, Card } from 'legacy-ds'
export default () => <Card outlined><Card.Header title="Hi" /><Button kind="primary" onPress={() => {}}>Go</Button></Card>` })
  expectRules(v.legacy, { errors: ['invalid-prop-value', 'raw-html', 'composition'], code: `
import { Button, Card } from 'legacy-ds'
export default () => <section><Card.Header title="Hi" /><Button kind="danger">Go</Button></section>` })
  expectRules(v.legacy, { errors: ['unknown-token'], code: `
import { Button } from 'legacy-ds'
export default () => <Button aria-label="var(--ld-color-nope)">Go</Button>` })
})

// ---------------------------------------------------------------- primer
const PRIMER = [
  { name: 'settings form', errors: [], code: `
import { useState } from 'react'
import { Button, FormControl, TextInput, Textarea, Checkbox, Stack, Heading, Text } from '@primer/react'
export default function Settings() {
  const [name, setName] = useState('')
  const [bio, setBio] = useState('')
  const [pub, setPub] = useState(false)
  return (
    <Stack gap="spacious" padding="normal">
      <Heading as="h2">Public profile</Heading>
      <FormControl required>
        <FormControl.Label>Name</FormControl.Label>
        <TextInput value={name} onChange={e => setName(e.target.value)} block />
        <FormControl.Caption>Shown on your profile</FormControl.Caption>
      </FormControl>
      <FormControl>
        <FormControl.Label>Bio</FormControl.Label>
        <Textarea value={bio} onChange={e => setBio(e.target.value)} />
      </FormControl>
      <FormControl>
        <Checkbox checked={pub} onChange={() => setPub(!pub)} />
        <FormControl.Label>Make profile public</FormControl.Label>
      </FormControl>
      <Stack direction="horizontal" justify="end">
        <Button>Cancel</Button>
        <Button variant="primary" disabled={!name}>Save</Button>
      </Stack>
      <Text size="small">Last saved just now</Text>
    </Stack>
  )
}` },
  { name: 'action list with icons and responsive stack', errors: [], code: `
import { ActionList, Stack, CounterLabel } from '@primer/react'
import { GearIcon, PeopleIcon } from '@primer/octicons-react'
export default function Nav() {
  return (
    <Stack direction={{ narrow: 'vertical', regular: 'horizontal' }} gap="condensed">
      <ActionList>
        <ActionList.Item>
          <ActionList.LeadingVisual><GearIcon /></ActionList.LeadingVisual>
          Settings
        </ActionList.Item>
        <ActionList.Item variant="danger">
          <ActionList.LeadingVisual><PeopleIcon /></ActionList.LeadingVisual>
          Members
          <ActionList.TrailingVisual><CounterLabel>4</CounterLabel></ActionList.TrailingVisual>
        </ActionList.Item>
      </ActionList>
    </Stack>
  )
}` },
  { name: 'experimental import path', errors: [], code: `
import { Stack } from '@primer/react'
import { DataTable, Table } from '@primer/react/experimental'
const data = [{ id: 1, name: 'api' }]
export default function Repos() {
  return (
    <Stack>
      <Table.Container>
        <Table.Title id="repos">Repositories</Table.Title>
        <DataTable aria-labelledby="repos" data={data} columns={[{ header: 'Name', field: 'name', rowHeader: true }]} />
      </Table.Container>
    </Stack>
  )
}` },
  { name: 'open polymorphic as may take a heading level', errors: [], code: `
import { Table } from '@primer/react/experimental'
export default () => <Table.Container><Table.Title as="h2" id="t">Repos</Table.Title></Table.Container>` },
  { name: 'open polymorphic as: values the stories use on that component', errors: [], code: `
import { Text, Stack } from '@primer/react'
export default () => <Stack><Text as="p">Paragraph</Text><Text as="strong">Bold</Text></Stack>` },
  { name: 'open polymorphic as: values the stories never use on that component', errors: ['open-polymorphic-prop'], code: `
import { Table } from '@primer/react/experimental'
export default () => <Table.Container><Table.Title as="span" id="t">Repos</Table.Title></Table.Container>` },
  { name: 'open polymorphic as: interactive elements stay banned even if stories use them', errors: ['open-polymorphic-prop'], code: `
import { ActionMenu, ActionList } from '@primer/react'
export default () => <ActionMenu><ActionMenu.Button as="summary">Open</ActionMenu.Button><ActionMenu.Overlay><ActionList><ActionList.Item>A</ActionList.Item></ActionList></ActionMenu.Overlay></ActionMenu>` },
  { name: 'raw sizes on size props and size keys in data', errors: [], code: `
import { SkeletonBox, Dialog, Stack } from '@primer/react'
import { DataTable } from '@primer/react/experimental'
const rows = [{ id: 1, name: 'api' }]
export default () => (
  <Stack>
    <SkeletonBox height="4rem" width="300px" />
    <Dialog title="Wide" onClose={() => {}} width="400px">Body</Dialog>
    <DataTable data={rows} columns={[{ header: 'Name', field: 'name', minWidth: '200px' }]} />
  </Stack>
)` },
  { name: 'CSS-typed props take CSS values', errors: [], code: `
import { Table } from '@primer/react/experimental'
export default () => <Table.Container><Table aria-label="t" gridTemplateColumns="minmax(96px, auto) 1fr"><Table.Body><Table.Row><Table.Cell>a</Table.Cell><Table.Cell>b</Table.Cell></Table.Row></Table.Body></Table></Table.Container>` },
  { name: 'raw spacing is still a violation', errors: ['invalid-prop-value', 'hard-coded-size'], code: `
import { Stack } from '@primer/react'
const box = { padding: '12px' }
export default () => <Stack gap="16px">{box.padding}</Stack>` },
  { name: 'sizes inside sx or style are still violations', errors: ['escape-hatch-prop', 'inline-style', 'hard-coded-size'], code: `
import { Stack, Text } from '@primer/react'
export default () => <Stack sx={{ width: '200px' }}><Text style={{ height: '2rem' }}>x</Text></Stack>` },
  { name: 'icons chosen from data', errors: [], code: `
import { ActionList } from '@primer/react'
import { GearIcon, PeopleIcon } from '@primer/octicons-react'
const items = [{ label: 'Settings', icon: GearIcon }, { label: 'Members', icon: PeopleIcon }]
export default () => (
  <ActionList>
    {items.map(item => (
      <ActionList.Item key={item.label}>
        <ActionList.LeadingVisual><item.icon /></ActionList.LeadingVisual>
        {item.label}
      </ActionList.Item>
    ))}
  </ActionList>
)` },
  { name: 'an HTML tag smuggled through a variable', errors: ['raw-html'], code: `
import { Stack } from '@primer/react'
const Tag = 'section'
export default () => <Stack><Tag>x</Tag></Stack>` },
  { name: 'Stack.Item grow (used by stories; types accept any prop)', errors: [], code: `
import { Stack, Text } from '@primer/react'
export default () => <Stack direction="horizontal"><Stack.Item grow><Text>Main</Text></Stack.Item><Stack.Item shrink>Side</Stack.Item></Stack>` },
  { name: 'CSS-like props on open types are still rejected', errors: ['unknown-prop'], code: `
import { Stack } from '@primer/react'
export default () => <Stack marginTop={2}>x</Stack>` },
  { name: 'heading as a closed enum value', errors: [], code: `
import { Heading } from '@primer/react'
export default () => <Heading as="h3" variant="medium">Title</Heading>` },
  { name: 'button rendered as link', errors: ['open-polymorphic-prop', 'unknown-prop'], code: `
import { Button } from '@primer/react'
export default () => <Button as="a" href="/x">Go</Button>` },
  { name: 'sx escape hatch', errors: ['escape-hatch-prop', 'raw-color'], code: `
import { Text } from '@primer/react'
export default () => <Text sx={{ color: '#d1242f' }}>Error</Text>` },
  { name: 'Box was removed', errors: ['import-not-in-catalog'], code: `
import { Box } from '@primer/react'
export default () => <Box p={3}>x</Box>` },
  { name: 'deprecated component', errors: ['disallowed-component'], code: `
import { Flash } from '@primer/react'
export default () => <Flash>Saved</Flash>` },
  { name: 'theme provider', errors: ['disallowed-component'], code: `
import { ThemeProvider, Button } from '@primer/react'
export default () => <ThemeProvider><Button>x</Button></ThemeProvider>` },
  { name: 'invalid variant', errors: ['invalid-prop-value'], code: `
import { Button } from '@primer/react'
export default () => <Button variant="secondary">x</Button>` },
  { name: 'stack gap given pixels', errors: ['invalid-prop-value', 'hard-coded-size'], code: `
import { Stack } from '@primer/react'
export default () => <Stack gap="16px">x</Stack>` },
  { name: 'bad breakpoint key', errors: ['invalid-prop-value'], code: `
import { Stack } from '@primer/react'
export default () => <Stack gap={{ narrow: 'condensed', desktop: 'normal' }}>x</Stack>` },
  { name: 'form control label outside form control', errors: ['composition'], code: `
import { FormControl, TextInput, Stack } from '@primer/react'
export default () => <Stack><FormControl.Label>Name</FormControl.Label><TextInput /></Stack>` },
  { name: 'icon button without its required icon', errors: ['missing-required-prop'], code: `
import { IconButton } from '@primer/react'
export default () => <IconButton aria-label="Settings" />` },
  { name: 'unknown icon', errors: ['import-not-in-catalog'], code: `
import { Button } from '@primer/react'
import { CogwheelIcon } from '@primer/octicons-react'
export default () => <Button leadingVisual={CogwheelIcon}>Settings</Button>` },
  { name: 'styled-components', errors: ['import-not-in-catalog', 'unknown-component'], code: `
import styled from 'styled-components'
import { Stack } from '@primer/react'
const Wrapper = styled.div\`padding: 8px;\`
export default () => <Stack><Wrapper.Inner /></Stack>` },
  { name: 'text inside raw paragraph', errors: ['raw-html'], code: `
import { Text } from '@primer/react'
export default () => <p><Text>hi</Text></p>` },
  { name: 'invented subcomponent', errors: ['unknown-component'], code: `
import { PageLayout } from '@primer/react'
export default () => <PageLayout><PageLayout.Body>x</PageLayout.Body></PageLayout>` },
  { name: 'invalid enum held in a const is resolved statically', errors: ['invalid-prop-value'], code: `
import { Label } from '@primer/react'
const v = 'warning-ish' as const
export default () => <Label variant={v}>x</Label>` },
  { name: 'page layout with nav and header', errors: [], code: `
import { PageLayout, NavList, PageHeader, Button } from '@primer/react'
export default function Page() {
  return (
    <PageLayout>
      <PageLayout.Header>
        <PageHeader>
          <PageHeader.TitleArea><PageHeader.Title>Settings</PageHeader.Title></PageHeader.TitleArea>
          <PageHeader.Actions><Button>Edit</Button></PageHeader.Actions>
        </PageHeader>
      </PageLayout.Header>
      <PageLayout.Pane position="start">
        <NavList>
          <NavList.Item href="#" aria-current="page">General</NavList.Item>
          <NavList.Item href="#">Billing</NavList.Item>
        </NavList>
      </PageLayout.Pane>
      <PageLayout.Content>Content</PageLayout.Content>
    </PageLayout>
  )
}` },
]

for (const c of PRIMER) test(`primer: ${c.name}`, { skip: !primerAvailable }, () => expectRules(v.primer, c))

test('primer: props every example passes are warned about when left out; partial evidence is a note', { skip: !primerAvailable }, () => {
  const r = expectRules(v.primer, { errors: [], warnings: ['usually-set-prop'], code: `
import { Table } from '@primer/react/experimental'
export default () => <Table.Container><Table aria-labelledby="t"><Table.Body><Table.Row><Table.Cell>a</Table.Cell></Table.Row></Table.Body></Table></Table.Container>` })
  assert.match(r.violations.find(x => x.rule === 'usually-set-prop').message, /gridTemplateColumns/)
  // Experimental components are noted once each, not at every element.
  assert.equal(r.violations.filter(x => x.rule === 'experimental-component' && x.component === 'experimental/Table.Cell').length, 1)
  const p = expectRules(v.primer, { errors: [], warnings: [], code: `
import { PageHeader } from '@primer/react'
export default () => <PageHeader><PageHeader.TitleArea><PageHeader.Title>Repos</PageHeader.Title></PageHeader.TitleArea></PageHeader>` })
  assert.ok(p.violations.some(x => x.rule === 'usually-set-prop' && x.severity === 'info'))
})

test('primer: values from lookups, data arrays and helpers are checked statically, not by widened types', { skip: !primerAvailable }, () => {
  const good = `
import { Label, StateLabel, Stack } from '@primer/react'
import { GitPullRequestIcon } from '@primer/octicons-react'
const ROLE = { Owner: 'done', Admin: 'accent', Member: 'secondary' }
const STATE = { open: { status: 'pullOpened', icon: GitPullRequestIcon } }
const people = [{ name: 'a', role: 'Owner' }, { name: 'b', role: 'Member' }]
const rows = [{ id: 1, tone: 'success' }, { id: 2, tone: 'danger' }]
function toneFor(n) { if (n > 2) return 'attention'; return n ? 'success' : 'danger' }
export default function S({ state = 'open' }) {
  return (
    <Stack>
      {people.map(p => <Label key={p.name} variant={ROLE[p.role]}>{p.name}</Label>)}
      {rows.map(({ id, tone }) => <Label key={id} variant={tone}>{id}</Label>)}
      <Label variant={toneFor(3)}>x</Label>
      <StateLabel status={STATE[state].status}>Open</StateLabel>
    </Stack>
  )
}`
  const r = expectRules(v.primer, { errors: [], code: good })
  assert.ok(!r.violations.some(x => x.rule === 'type-error'), 'widened string types are not errors in JSX')
  expectRules(v.primer, { errors: ['invalid-prop-value'], code: good.replace("Admin: 'accent'", "Admin: 'purple'") })
  expectRules(v.primer, { errors: ['invalid-prop-value'], code: good.replace("tone: 'danger'", "tone: 'red'") })
  expectRules(v.primer, { errors: ['invalid-prop-value'], code: good.replace("return 'attention'", "return 'loud'") })
  // In TSX the widened type is a real compile error, so the type check keeps it.
  const t = v.primer.validate(good.replace('function S({ state = \'open\' })', 'function S({ state = \'open\' }: { state?: \'open\' })'), { lang: 'tsx' })
  assert.ok(t.violations.some(x => x.rule === 'type-error'))
})

test('primer: deep data chains resolve; a self-calling helper does not hang', { skip: !primerAvailable }, () => {
  const code = `
import { useMemo, useState } from 'react'
import { IssueLabel } from '@primer/react/experimental'
const ISSUES = [{ id: 1, state: 'open', labels: [{ name: 'bug', variant: 'plaid' }, { name: 'x', variant: undefined }] }]
function loop(n) { return loop(n) }
export default function S() {
  const [q] = useState('')
  const searched = useMemo(() => ISSUES.filter(i => i.state.includes(q)), [q])
  const visible = searched.filter(i => i.state === 'open').slice(0, 10)
  return visible.map(issue => issue.labels.map(l => <IssueLabel key={l.name} variant={l.variant}>{l.name}</IssueLabel>)).concat(<IssueLabel key="z" variant={loop(1)}>z</IssueLabel>)
}`
  expectRules(v.primer, { errors: ['invalid-prop-value'], code })
})
