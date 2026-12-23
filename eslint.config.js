import js from '@eslint/js'
import astro from 'eslint-plugin-astro'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  { ignores: ['dist/', '.astro/', '.netlify/', 'node_modules/', 'public/', 'src/sanity/sanity.types.ts'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      // Unused values are mistakes, except ones named with a leading underscore on purpose
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      // An empty catch is deliberate: the page still works when storage is blocked
      'no-empty': ['error', { allowEmptyCatch: true }],
    },
  },
  {
    // TypeScript already checks names (and knows Astro's globals, like ImageMetadata)
    files: ['**/*.{ts,tsx,astro}'],
    rules: { 'no-undef': 'off' },
  },
  {
    // Astro's own generated reference, and the empty interface that types locals
    files: ['src/env.d.ts'],
    rules: { '@typescript-eslint/triple-slash-reference': 'off', '@typescript-eslint/no-empty-object-type': 'off' },
  },
)
