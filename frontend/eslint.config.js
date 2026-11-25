import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'node_modules', 'public']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      // Downgrade unused variables to warnings so they never fail CI or builds
      'no-unused-vars': [
        'warn',
        {
          varsIgnorePattern: '^(React|_)',
          argsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],

      // Allow empty catch blocks
      'no-empty': ['warn', { allowEmptyCatch: true }],

      // React Compiler & Hook checks set to non-blocking warnings
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/purity': 'warn',
      'react-hooks/immutability': 'warn',
      'react-hooks/refs': 'warn',
      'react-hooks/preserve-manual-memoization': 'warn',
      'react-hooks/exhaustive-deps': 'warn',
      'react-hooks/incompatible-library': 'off',
      'react-refresh/only-export-components': 'warn',
    },
  },
])
