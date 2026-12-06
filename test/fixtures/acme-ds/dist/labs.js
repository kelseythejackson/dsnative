import { jsx } from 'react/jsx-runtime'
export function Meter({ value, max = 100, label }) { return jsx('meter', { value, max, 'aria-label': label }) }
export { Columns } from './index.js'
