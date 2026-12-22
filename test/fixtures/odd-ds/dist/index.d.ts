import * as React from 'react'

export declare function Fine(props: { size: 'small' | 'large'; label: string; onPick: () => void }): React.JSX.Element
/** Renders outside its own root. */
export declare function Portal(props: { open: boolean; children: React.ReactNode }): React.JSX.Element
export declare function Closed(props: { open?: boolean }): React.JSX.Element | null
/** Rejects an empty list. */
export declare function Picky(props: { rows: string[] }): React.JSX.Element
export declare function NeedsData(props: { user: { name: string } }): React.JSX.Element
/** Declared, but missing from the built file. */
export declare function Ghost(props: {}): React.JSX.Element
/** Fails in an effect, after it has rendered. */
export declare function LateError(props: { variant?: string }): React.JSX.Element
/** Leaves something behind that breaks Neighbour when they share a page. */
export declare function Messy(props: {}): React.JSX.Element
export declare function Neighbour(props: {}): React.JSX.Element
declare const Group: ((props: { children: React.ReactNode }) => React.JSX.Element) & { Item: (props: { children: React.ReactNode }) => React.JSX.Element }
export { Group }
