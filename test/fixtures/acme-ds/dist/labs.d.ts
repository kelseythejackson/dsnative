import * as React from 'react'
export interface MeterProps { value: number; max?: number; tone?: 'brand' | 'critical'; label: string }
export declare function Meter(props: MeterProps): React.JSX.Element
export { Columns } from './index.js'
