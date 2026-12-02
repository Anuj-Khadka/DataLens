# DataLens

**See beyond the numbers.** A free, browser-based data-literacy lab with three connected
environments: **Data Detective** (investigate claims), **StatPlay** (experiment with
statistics), and **Causation Lab** (reason about cause). It runs entirely client-side — no
backend, accounts, trackers, or analytics.

> Project spec: [`CLAUDE.md`](./CLAUDE.md) · Product brief: [`docs/brief.md`](./docs/brief.md)

## Tech stack

- React 18 + TypeScript (strict) + Vite
- React Router (`HashRouter`, so deep links work on GitHub Pages)
- Tailwind CSS with the DataLens design tokens
- Vitest + React Testing Library

## Getting started

```bash
npm install
npm run dev        # start the dev server
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run format` | Format `src/` with Prettier |

Before marking any build step done: `npm run lint`, `npm test`, and `npm run build` must all pass.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and publishes `dist/`
to GitHub Pages. The Vite `base` is set to `/DataLens/` in
[`vite.config.ts`](./vite.config.ts) to match the repository name (case-sensitive).

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## Project structure

```
src/
  app/         App, routes, Layout (header/footer)
  components/   shared UI + charts (added in later steps)
  content/      module content + metadata (added in later steps)
  features/     detective/ statplay/ causation/ datajam/ (added in later steps)
  lib/          statistics/ random/ storage/ pure, tested logic (added in later steps)
  pages/        Home, module pages, etc.
  tests/        test setup
docs/           brief.md, mockup/
```

See `CLAUDE.md` for the full build order and per-module definition of done.
