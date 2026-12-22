import { jsx } from 'react/jsx-runtime'
export { DialogRoot, DialogRootProvider, DialogContent, DialogBody } from './dialog.js'
export * as Dialog from './namespace.js'
export const Text = ({ children }) => jsx('p', { children: children || 'Text' })
export const Type = { Heading: Text, Body: Text }
export const Button = ({ href, children }) => jsx(href ? 'a' : 'button', { href, children: children || 'Button' })
export const Icon = ({ name }) => jsx('i', { children: name })
