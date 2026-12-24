import js from '@eslint/js';
import globals from 'globals';

const languageOptions = (names) => ({ ecmaVersion: 'latest', sourceType: 'module', globals: names });

export default [
  { ignores: ['dist/**', 'node_modules/**'] },
  js.configs.recommended,
  { files: ['src/**/*.js'], languageOptions: languageOptions(globals.browser) },
  { files: ['src/app/sw.js'], languageOptions: languageOptions(globals.serviceworker) },
  { files: ['scripts/**/*.mjs', 'tests/**/*.js'], languageOptions: languageOptions(globals.node) },
  // Carries code that runs in the page, inside evaluate().
  { files: ['scripts/check.mjs'], languageOptions: languageOptions({ ...globals.node, ...globals.browser }) },
];
