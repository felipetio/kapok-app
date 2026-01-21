# Kapok App

## Project Overview
React frontend application built with Vite and TypeScript.

## Tech Stack
- React 19 + TypeScript
- Vite 7 (build tool)
- Tailwind CSS v4 (styling)
- shadcn/ui (UI components)
- Lucide (icons)
- react-i18next (internationalization)
- Biome (linting + formatting)
- Vitest (testing)
- Husky + lint-staged (pre-commit hooks)

## Commands
- `npm run dev` - Start dev server
- `npm run build` - Type check + production build
- `npm run lint` - Run Biome linter
- `npm run format` - Format code with Biome
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## Project Structure
```
src/
  components/ui/   # shadcn/ui components
  i18n/            # i18n config and translations
    locales/       # en.json, pt.json
  lib/             # utilities (cn helper)
  test/            # test setup
```

## Testing
- Test files: `*.test.tsx` alongside source files
- Run: `npm run test`

## Adding shadcn Components
```bash
npx shadcn@latest add <component-name>
```

## Path Aliases
- `@/*` maps to `src/*`

## i18n
- Default language: English (with browser detection)
- Supported: English (en), Portuguese (pt)
- Translations: `src/i18n/locales/*.json`
