import { createContext, useContext } from 'react'
import { jsx } from 'react/jsx-runtime'
const ThemeContext = createContext(null)
export function ThemeProvider({ theme, children }) {
  if (!theme) throw new Error('ThemeProvider needs a theme')
  return jsx(ThemeContext.Provider, { value: theme, children })
}
export function Button({ tone = 'plain', children }) {
  const theme = useContext(ThemeContext)
  if (!theme) throw new Error('Button must be used within a ThemeProvider')
  return jsx('button', { 'data-tone': tone, 'data-brand': theme.brand, children })
}
