import * as React from 'react'
export { DialogRoot, DialogRootProvider, DialogContent, DialogBody } from './dialog'
export * as Dialog from './namespace'

/** A group without a Root: its parts stand alone. */
export declare const Type: { Heading: React.FC<{ children: string }>; Body: React.FC<{ children: string }> }

interface ButtonOwn { variant?: 'text' | 'solid'; children?: React.ReactNode }
/** A link when given `href`, a button otherwise; `as` swaps the element. */
export declare const Button: {
  (props: { /** Where the link goes. */ href: string } & ButtonOwn): React.JSX.Element
  <C extends React.ElementType>(props: { as: C } & ButtonOwn): React.JSX.Element
  (props: ButtonOwn & { onPress?: () => void }): React.JSX.Element
}
/** Every way to call it needs `name`. */
export declare const Icon: {
  (props: { name: string; label: string }): React.JSX.Element
  (props: { name: string; decorative: true }): React.JSX.Element
}
/** Takes theme colors by name, but its type is any string. */
export declare const Text: React.FC<{ color?: string; children?: React.ReactNode }>
