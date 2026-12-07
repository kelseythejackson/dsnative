// A helper module, so the runtime bundle has an import to resolve.
export function define(tag, render) {
  customElements.define(tag, class extends HTMLElement {
    connectedCallback() {
      if (this.getAttribute('mystery') === 'throw') throw new Error(`${tag} cannot render mystery="throw"`)
      if (!this.shadowRoot) this.attachShadow({ mode: 'open' }).innerHTML = render(this)
    }
  })
}
