# Portfolio

Portfolio of Karol Dembski: a static site in English (`/`) and Polish (`/pl`), built with Next.js, React and Tailwind CSS.

## Commands

```bash
npm ci
npm run dev    # http://localhost:3000
npm run lint
npm test
npm run build  # static export to out/
```

## Structure

- `src/app/(en)`, `src/app/pl`: routes of each language. They only pass the locale to a screen.
- `src/app/_screens`: the screens and their texts, shared by both languages.
- `src/features`: components and data by topic. Features do not import from each other.
- `src/shared`: code used by many features.
- `tests`: one test file per source file, at the same relative path.

## Deployment

A push to `main` runs lint, tests and the build, then publishes `out/` to GitHub Pages (`.github/workflows/deploy.yml`).
