import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import i18next from 'eslint-plugin-i18next';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Localization guard: user-facing text in UI code must come from
    // messages/*.json or from localized character data, never from literals.
    files: ['src/app/**/*.tsx', 'src/components/**/*.tsx'],
    plugins: { i18next },
    rules: {
      'i18next/no-literal-string': ['error', { mode: 'jsx-text-only' }],
      // Attributes that screen readers or browsers show to people must be translated too.
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'JSXAttribute[name.name=/^(aria-label|aria-description|title|alt|placeholder)$/] > Literal',
          message: 'User-facing attribute text must come from messages/*.json (use t()).',
        },
      ],
    },
  },
  globalIgnores(['.next/**', 'node_modules/**', 'drizzle/**', 'next-env.d.ts']),
]);
