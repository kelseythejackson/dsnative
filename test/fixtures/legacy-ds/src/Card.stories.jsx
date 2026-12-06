import React from 'react'
import { Card, Button } from '../src'
export default { title: 'Card', component: Card }
export const Basic = () => (
  <Card outlined>
    <Card.Header title="Hello" />
    <Button kind="primary">Go</Button>
  </Card>
)
