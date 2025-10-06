/** @type {import('prettier').Config} */
module.exports = {
  // General
  printWidth: 100,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: true,
  jsxSingleQuote: false,
  trailingComma: 'all',
  bracketSpacing: true,
  bracketSameLine: false,
  arrowParens: 'always',
  endOfLine: 'lf',
  proseWrap: 'preserve',

  // React/TSX friendliness
  jsxBracketSameLine: false, // legacy alias, safe to keep false

  // Tailwind class sorting
  plugins: ['prettier-plugin-tailwindcss'],

  // Optional: keep sorting stable across OS
  tailwindFunctions: ['clsx', 'cva', 'cn'],

  // If you want specific overrides
  overrides: [
    {
      files: ['*.yml', '*.yaml'],
      options: { tabWidth: 2 },
    },
    {
      files: ['*.md'],
      options: { proseWrap: 'always' },
    },
  ],
};
