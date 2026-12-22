import * as React from 'react'
export declare const DialogRoot: React.FC<{ open?: boolean; children?: React.ReactNode }>
export declare const DialogRootProvider: React.FC<{ value: { open: boolean }; children?: React.ReactNode }>
export declare const DialogContent: React.FC<{ size?: 'small' | 'large'; children?: React.ReactNode }>
/** @deprecated Use Dialog.Content. */
export declare const DialogBody: React.FC<{ children?: React.ReactNode }>
