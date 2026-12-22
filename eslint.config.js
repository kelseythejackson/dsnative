// Lint rules: ESLint's recommended set, for Node code everywhere except the code the render
// check and gallery put in a browser page.
import js from '@eslint/js'
import globals from 'globals'

export default [
  { ignores: ['node_modules/', 'vendor/', '.dsnative/', '.dsgen/', 'gallery/', 'test/fixtures/**/dist/'] },
  js.configs.recommended,
  {
    languageOptions: { ecmaVersion: 'latest', sourceType: 'module', globals: { ...globals.node } },
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', caughtErrors: 'none', ignoreRestSiblings: true }],
    },
  },
  // Functions these files hand to page.evaluate run in the browser page, not in Node.
  {
    files: ['src/render/browser.js', 'src/render/probe.js', 'src/adapters/html/runtime.js', 'test/gallery.test.js'],
    languageOptions: { globals: { document: 'readonly', window: 'readonly', customElements: 'readonly' } },
  },
]
