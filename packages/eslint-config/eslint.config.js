import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export const baseConfig = defineConfig(
  {
    ignores: ['**/node_modules/**', '**/dist/**', '**/.next/**'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
);
