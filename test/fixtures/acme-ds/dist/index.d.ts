import * as React from 'react'

export type Tone = 'neutral' | 'brand' | 'critical' | 'positive'
export type Space = 'none' | 'xs' | 's' | 'm' | 'l' | 'xl'

export interface ActionProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual emphasis of the action */
  emphasis?: 'high' | 'medium' | 'low'
  tone?: Tone
  /** Shows a spinner and disables the action
   * @default false */
  busy?: boolean
  children: React.ReactNode
}
/** The primary way to trigger an action. */
declare function Action(props: ActionProps): React.JSX.Element
export default Action
export { Action }

export interface ColumnsProps {
  gap?: Space
  /** Number of columns */
  count?: 1 | 2 | 3 | 4
  children?: React.ReactNode
}
declare function Columns(props: ColumnsProps): React.JSX.Element
export { Columns }

export interface PanelProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: Space
  elevated?: boolean
}
export interface PanelHeaderProps { title: string; subtitle?: string; actions?: React.ReactNode }
export interface PanelBodyProps { children?: React.ReactNode }
declare const Panel: ((props: PanelProps) => React.JSX.Element) & {
  Header: (props: PanelHeaderProps) => React.JSX.Element
  Body: (props: PanelBodyProps) => React.JSX.Element
}
export { Panel }

export interface FieldProps {
  label: string
  hint?: string
  error?: string
  /** @deprecated use `error` */
  invalid?: boolean
  onValueChange?: (value: string) => void
  inputSize?: 'small' | 'regular'
}
export declare const Field: React.ForwardRefExoticComponent<FieldProps & React.RefAttributes<HTMLInputElement>>

/** @deprecated Use `Panel` instead. */
export declare function Box(props: { padding?: Space; children?: React.ReactNode }): React.JSX.Element

export declare function ThemeProvider(props: { theme?: 'light' | 'dark'; children?: React.ReactNode }): React.JSX.Element

export declare function useToast(): { show: (msg: string) => void }
export declare const VERSION: string
