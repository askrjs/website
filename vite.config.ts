import type { PluginOption, UserConfig } from 'vite-plus';
import { askrLint } from '@askrjs/lint';
import { askr } from '@askrjs/vite';
import { configDefaults } from 'vite-plus';

function askrPlugin(): PluginOption {
  return askr() as unknown as PluginOption;
}

export default function config(): UserConfig {
  return {
    plugins: [askrPlugin()],
    lint: {
      ...askrLint,
      ignorePatterns: [...askrLint.ignorePatterns, '.askr/**'],
      categories: { pedantic: 'error' },
      rules: {
        ...askrLint.rules,
        'max-lines': [
          'error',
          { max: 350, skipBlankLines: true, skipComments: true },
        ],
        'max-lines-per-function': [
          'error',
          { max: 120, skipBlankLines: true, skipComments: true },
        ],
      },
      overrides: [
        {
          // These files store generated declarations or long tables of documentation.
          files: [
            'src/pages/docs/api-manifest.ts',
            'src/pages/docs/api-snapshot.ts',
            'src/pages/docs/prop-index.ts',
            'src/pages/docs/catalog.ts',
            'src/pages/docs/heading-bodies.ts',
            'src/pages/docs/usage-guide.ts',
          ],
          rules: { 'max-lines': ['error', { max: 100000 }] },
        },
        {
          files: ['src/pages/docs/usage-guide.ts'],
          rules: { 'max-lines-per-function': ['error', { max: 650 }] },
        },
        {
          // The prose names the tokens readers can use in their own stylesheets.
          files: ['src/pages/docs/heading-bodies.ts'],
          rules: { 'askr/no-hardcoded-theme-token': 'off' },
        },
        {
          // Suite callbacks contain multiple independent test cases.
          files: ['tests/**/*.ts', 'tests/**/*.tsx'],
          rules: {
            'max-lines': ['error', { max: 650 }],
            'max-lines-per-function': ['error', { max: 400 }],
          },
        },
      ],
    },
    test: {
      // Agent worktrees under .claude/ are full checkouts of this repo, so
      // without this their copies of every suite are discovered alongside the
      // real ones. Vitest's own defaults are kept alongside it.
      exclude: [...configDefaults.exclude, '**/.claude/**'],
    },
    fmt: {
      semi: true,
      singleQuote: true,
      trailingComma: 'es5',
      printWidth: 80,
      tabWidth: 2,
    },
    build: {
      outDir: '.askr/client',
      emptyOutDir: true,
      sourcemap: false,
      // The two largest chunks are generated documentation datasets. They are
      // route-loaded, highly compressible, and intentionally bounded below
      // this limit rather than folded into the initial application entry.
      chunkSizeWarningLimit: 800,
    },
  };
}
