import type { Meta, StoryObj } from '@storybook/react'
import { Panel, Action, Field } from '@acme/ds'
import { Meter } from '@acme/ds/labs'

const meta: Meta<typeof Panel> = { title: 'Panel', component: Panel }
export default meta

export const WithHeader: StoryObj<typeof Panel> = {
  render: () => (
    <Panel padding="l">
      <Panel.Header title="Billing" actions={<Action>Edit</Action>} />
      <Panel.Body>
        <Field label="Card name" hint="As printed" />
        <Meter value={40} label="Usage" />
      </Panel.Body>
    </Panel>
  ),
}

export const Elevated: StoryObj<typeof Panel> = {
  render: () => (
    <Panel elevated>
      <Panel.Body>Content</Panel.Body>
    </Panel>
  ),
}
