import { jsx } from 'react/jsx-runtime'
import { forwardRef } from 'react'
export function Action({ emphasis = 'medium', tone = 'neutral', busy = false, children, ...rest }) { return jsx('button', { 'data-emphasis': emphasis, 'data-tone': tone, disabled: busy || rest.disabled, ...rest, children }) }
export default Action
export function Columns({ gap = 'm', count = 2, children }) { return jsx('div', { 'data-gap': gap, 'data-count': count, children }) }
function PanelRoot({ padding = 'm', elevated, ...rest }) { return jsx('section', { 'data-padding': padding, ...rest }) }
function PanelHeader({ title, subtitle, actions }) { return jsx('header', { children: [jsx('h2', { children: title }), subtitle && jsx('p', { children: subtitle }), actions] }) }
function PanelBody({ children }) { return jsx('div', { children }) }
export const Panel = Object.assign(PanelRoot, { Header: PanelHeader, Body: PanelBody })
export const Field = forwardRef(function Field({ label, hint, error, onValueChange, inputSize }, ref) { return jsx('label', { children: [label, jsx('input', { ref, onChange: e => onValueChange?.(e.target.value) }), hint, error] }) })
export function Box({ padding, children }) { return jsx('div', { children }) }
export function ThemeProvider({ children }) { return children }
export function useToast() { return { show: () => {} } }
export const VERSION = '2.1.0'
