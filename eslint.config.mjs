import i18next from 'eslint-plugin-i18next';
import importX from 'eslint-plugin-import-x';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import sonarjs from 'eslint-plugin-sonarjs';
import { defineConfig } from 'eslint/config';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import tseslint from 'typescript-eslint';

import { localPlugin } from './lint-rules/plugin.mjs';

const MAX_FILE_LINES = 300;
const MAX_FUNCTION_LINES = 50;
const MAX_COMPLEXITY = 5;
const MAX_PARAMS = 3;
const MAX_DEPTH = 2;

const JS_FILES = ['**/*.{js,mjs,cjs}'];
const CONFIG_FILES = ['*.config.{ts,mjs,js}'];
const TEST_FILES = ['**/*.test.{ts,tsx}', 'e2e/**'];
const CONSTANT_FILES = ['**/constants.ts', 'src/i18n/**', ...TEST_FILES];

const qualityRules = {
  'max-lines': ['error', { max: MAX_FILE_LINES }],
  'max-lines-per-function': [
    'error',
    { max: MAX_FUNCTION_LINES, skipBlankLines: true, skipComments: true },
  ],
  'max-params': ['error', MAX_PARAMS],
  'max-depth': ['error', MAX_DEPTH],
  'no-console': 'error',
  'no-magic-numbers': 'off',
  '@typescript-eslint/no-magic-numbers': [
    'error',
    {
      ignore: [-1, 0, 1],
      ignoreEnums: true,
      ignoreNumericLiteralTypes: true,
      ignoreTypeIndexes: true,
    },
  ],
  '@typescript-eslint/no-explicit-any': 'error',
  '@typescript-eslint/no-non-null-assertion': 'error',
  'sonarjs/cognitive-complexity': ['error', MAX_COMPLEXITY],
  'import-x/no-cycle': 'error',
  'import-x/no-default-export': 'error',
  'no-restricted-imports': [
    'error',
    { patterns: [{ regex: '^\\.\\./', message: 'Use the @/ alias instead of ../.' }] },
  ],
  'local/no-comments': 'error',
  'local/no-emoji': 'error',
};

export default defineConfig(
  { ignores: ['node_modules/**', 'dist/**', 'coverage/**'] },
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,
  sonarjs.configs.recommended,
  react.configs.flat['jsx-runtime'],
  reactHooks.configs.flat.recommended,
  i18next.configs['flat/recommended'],
  {
    linterOptions: { noInlineConfig: true, reportUnusedDisableDirectives: 'error' },
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    settings: {
      react: { version: 'detect' },
      'import-x/resolver-next': [createTypeScriptImportResolver()],
    },
    plugins: { 'import-x': importX, local: localPlugin },
    rules: qualityRules,
  },
  { files: JS_FILES, extends: [tseslint.configs.disableTypeChecked] },
  { files: CONFIG_FILES, rules: { 'import-x/no-default-export': 'off' } },
  { files: CONSTANT_FILES, rules: { '@typescript-eslint/no-magic-numbers': 'off' } },
  { files: ['src/i18n/**'], rules: { 'max-lines': 'off' } },
  { files: ['src/seo/**'], rules: { 'no-restricted-imports': 'off' } },
  { files: TEST_FILES, rules: { 'max-lines-per-function': 'off' } },
);
