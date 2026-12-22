import { createContext, useContext, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { jsx } from 'react/jsx-runtime'
export function Fine({ size, label, onPick }) {
  if (!['small', 'large'].includes(size) || typeof label !== 'string' || typeof onPick !== 'function') throw new Error('bad props')
  return jsx('button', { children: label })
}
export function Portal({ open, children }) { return open ? createPortal(jsx('div', { children }), document.body) : null }
export function Closed({ open }) { return open ? jsx('p', { children: 'Open' }) : null }
export function Picky({ rows }) { if (!rows.length) throw new Error('rows is empty'); return jsx('p', { children: rows[0] }) }
export function NeedsData({ user }) { return jsx('p', { children: user.name }) }
export function LateError() { useEffect(() => { throw new Error('effect broke') }, []); return jsx('p', { children: 'x' }) }
export function Messy() { globalThis.__messy = true; return jsx('p', { children: 'x' }) }
export function Neighbour() { if (globalThis.__messy) throw new Error('broken by Messy'); return jsx('p', { children: 'x' }) }
const InGroup = createContext(false)
export function Group({ children }) { return jsx(InGroup.Provider, { value: true, children }) }
Group.Item = function Item({ children }) {
  if (!useContext(InGroup)) throw new Error('Group.Item must be used within Group')
  return jsx('p', { children })
}
