import Action from '@acme/ds'
import { Columns } from '@acme/ds'

export default { title: 'Action', component: Action, args: { children: 'Save' } }

const Template = args => <Action {...args} />

export const Primary = Template.bind({})
Primary.args = { emphasis: 'high', tone: 'brand' }

export const Busy = { args: { busy: true, children: 'Saving' } }

export const InColumns = () => (
  <Columns gap="s" count={2}>
    <Action emphasis="low">Cancel</Action>
    <Action emphasis="high">Save</Action>
  </Columns>
)

export const OffSystem = () => (
  <div style={{ padding: 12 }}>
    <Action className="x">Off</Action>
  </div>
)
