import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { FlatCompat } from '@eslint/eslintrc';
import prettier from 'eslint-config-prettier/flat';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({ baseDirectory: __dirname });

/** @type {import('eslint').Linter.Config[]} */
const eslintConfig = [
  {
    ignores: [
      '.next/**',
      'out/**',
      'build/**',
      'dist/**',
      'coverage/**',
      'node_modules/**',
      'next-env.d.ts',
    ],
  },

  // Next.js recommended rules + Core Web Vitals + TypeScript support.
  ...compat.extends('next/core-web-vitals', 'next/typescript'),

  {
    rules: {
      // `verbatimModuleSyntax` is on in tsconfig, so type-only imports must be
      // written explicitly. Enforce the inline form for consistency.
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],

      // Allow intentionally unused bindings when prefixed with an underscore.
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],

      // Architectural boundary: `src/app` is a routing shell. Nothing outside
      // it may import from it, which keeps routing concerns from leaking into
      // features, components, or lib.
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@/app/*'],
              message:
                'src/app is a routing shell. Move shared code into src/features, src/components, or src/lib instead.',
            },
            {
              group: ['../../*'],
              message:
                'Use the "@/" absolute import alias instead of deep relative paths.',
            },
          ],
        },
      ],
    },
  },

  // `src/app` owns routing, so it is exempt from the boundary rule above.
  {
    files: ['src/app/**'],
    rules: { 'no-restricted-imports': 'off' },
  },

  // Must stay last: disables stylistic rules that conflict with Prettier.
  prettier,
];

export default eslintConfig;
