import { define } from './define.js'

// x-legacy is in the manifest but never defined, like an element dropped from the build.
define('x-button', () => '<button part="button"><slot name="start"></slot><slot></slot></button>')
define('x-tabs', () => '<div role="tablist"><slot name="tab"></slot></div><slot></slot>')
define('x-tab', () => '<slot></slot>')
define('x-tab-panel', () => '<slot></slot>')

export class XButton extends HTMLElement {}
export { define }
