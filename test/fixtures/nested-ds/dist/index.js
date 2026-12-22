import { createContext, useContext } from 'react'
import { jsx } from 'react/jsx-runtime'
const InMenu = createContext(false)
const block = ({ children }) => jsx('div', { children: children || 'Block' })
export const Input = ({ children }) => jsx('input', { children })
Input.Area = () => jsx('textarea', {})
export const Menu = ({ children }) => jsx(InMenu.Provider, { value: true, children: jsx('ul', { children }) })
Menu.Item = ({ children }) => {
  if (!useContext(InMenu)) throw new Error('Menu.Item needs a Menu')
  return jsx('li', { children: children || 'Item' })
}
Menu.Divider = () => useContext(InMenu) ? jsx('hr', {}) : null
Menu.Broken = () => { throw new Error('always') }
Menu.Needy = block
export const Shell = block
Shell.Vandal = () => { globalThis.__vandal = true; return jsx('p', { children: 'x' }) }
Shell.Victim = () => { if (globalThis.__vandal) throw new Error('vandalized'); return jsx('p', { children: 'x' }) }
