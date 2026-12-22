import * as React from 'react'
type Part = React.FC<{ children?: React.ReactNode }>
/** The dot only groups: an area is not placed in an input, which can't hold anything. */
export declare const Input: React.FC<{ label?: string }> & { Area: Part }
/** Items read the menu's context. A divider shows nothing on its own. */
export declare const Menu: Part & { Item: Part; Divider: Part; Broken: Part; Needy: React.FC<{ data: { id: string } }> }
/** Breaks every component rendered after it on the page. */
export declare const Shell: Part & { Vandal: Part; Victim: Part }
