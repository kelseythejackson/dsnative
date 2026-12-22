import * as React from 'react'

export interface Theme { brand: string }
/** Everything in the library reads its theme from here; there is no default. */
export declare function ThemeProvider(props: { theme: Theme; children?: React.ReactNode }): React.JSX.Element

/** Triggers an action. */
export declare function Button(props: { tone?: 'brand' | 'plain'; children: React.ReactNode }): React.JSX.Element
