import { createContext, useContext } from 'react'
import { jsx } from 'react/jsx-runtime'
const Open = createContext(null)
export const DialogRoot = ({ children }) => jsx(Open.Provider, { value: true, children })
export const DialogRootProvider = DialogRoot
export const DialogContent = ({ children }) => {
  if (!useContext(Open)) throw new Error('Dialog.Content must be used within Dialog.Root')
  return jsx('section', { children: children || 'Content' })
}
export const DialogBody = DialogContent
