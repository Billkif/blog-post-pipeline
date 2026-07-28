const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  // Ignore generated / vendored output
  {
    ignores: ['node_modules/**', 'coverage/**'],
  },

  // Application source (Node.js, CommonJS)
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
      },
    },
    rules: {
      ...js.configs.recommended.rules,
      // Args prefixed with `_` are intentionally unused (e.g. Express error
      // handler's 4th `next` param, required for the framework to detect it).
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },

  // Test files also get Jest globals (describe/it/expect...)
  {
    files: ['**/*.test.js', '**/__tests__/**/*.js'],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
    },
  },
];
