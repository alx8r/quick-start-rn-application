import js from '@eslint/js';
import globals from 'globals';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import pluginReact from 'eslint-plugin-react';
import eslintReactNative from 'eslint-plugin-react-native';
import eslintReactHooks from 'eslint-plugin-react-hooks';
import eslintReactRefresh from 'eslint-plugin-react-refresh';
import eslintTestingLibrary from 'eslint-plugin-testing-library';
import eslintMaxParamsNoConstructor from 'eslint-plugin-max-params-no-constructor';
import importPlugin from 'eslint-plugin-import';
import unusedImports from 'eslint-plugin-unused-imports';
import eslintConfigPrettier from 'eslint-config-prettier';

/** @type {import('eslint').Linter.Config[]} */
export default defineConfig([
  // General settings
  {
    files: ['**/*.{js,mjs,cjs,ts,jsx,tsx}'],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        project: ['tsconfig.json'],
      },
    },
    settings: {
      react: { version: 'detect' },
      'import/resolver': {
        typescript: true,
        node: {
          paths: ['src', 'src/ui', 'src/assets', 'src/core'],
          extensions: ['.js', '.jsx', '.ts', '.tsx'],
        },
      },
    },
  },

  // Base recomendation
  js.configs.recommended,
  tseslint.configs.recommended,
  importPlugin.flatConfigs.recommended,

  // Plugins
  {
    plugins: {
      react: pluginReact,
      'react-native': eslintReactNative,
      'react-hooks': eslintReactHooks,
      'react-refresh': eslintReactRefresh,
      'max-params-no-constructor': eslintMaxParamsNoConstructor,
      '@typescript-eslint': tseslint.plugin,
      'unused-imports': unusedImports,
    },
  },

  // Ignored path
  {
    ignores: ['ios', 'android', 'node_modules', '__test__', '.bundle', '**/*.config.{js,ts,mjs}'],
  },

  // Main rules
  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    rules: {
      ...eslintConfigPrettier.rules,
      // React
      'react/jsx-curly-brace-presence': ['warn', { props: 'never', children: 'never' }],
      'react/function-component-definition': ['warn', { namedComponents: 'arrow-function' }],
      'react/self-closing-comp': ['error', { component: true, html: true }],

      // React Hooks
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      // React Refresh (Fast Refresh support)
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],

      // Code style
      'prefer-const': 'error',
      'max-params-no-constructor/max-params-no-constructor': ['error', 3],

      // Imports
      'import/order': [
        'error',
        {
          groups: ['external', 'builtin', 'internal', 'sibling', 'parent', 'index'],
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
      'unused-imports/no-unused-imports': 'error',
    },
  },
  {
    files: ['**/__tests__/**/*.[jt]s?(x)', '**/?(*.)+(spec|test).[jt]s?(x)'],
    plugins: {
      'testing-library': eslintTestingLibrary,
    },
    rules: {
      ...eslintTestingLibrary.configs.react.rules,
      'testing-library/await-async-queries': 'error',
      'testing-library/no-node-access': 'error',
    },
  },
]);
