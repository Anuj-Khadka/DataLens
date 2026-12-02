# DataLens — build spec for Claude Code

**DataLens: See beyond the numbers.** A free, browser-based data-literacy lab with three connected environments: **Data Detective** (investigate claims), **StatPlay** (experiment with statistics), and **Causation Lab** (reason about cause). It starts as a final project for the DataJam course and is meant to help the general public too.

- Full product brief: `docs/brief.md`. It is the source of truth for goals, scope, the content schema and acceptance criteria.
- Approved visual mockups: `docs/mockup/*.dc.html`. They are written in a canvas-design format, *not* React. Use them for **layout, copy, colors and interaction logic** only. The `<script data-dc-script>` block in each file holds working JS logic you can port. Ignore `<x-dc>`, `<sc-for>`, `<sc-if>`, `{{holes}}` and `support.js`.

## Working rules

- Build in the order listed under **Build order**. Finish and commit each step before starting the next.
- Keep statistics logic in pure, tested functions (`src/lib/`). Keep it out of components.
- Never present synthetic data as real. Every module shows a data-origin label.
- No backend, accounts, paid APIs, trackers or analytics. Everything runs client-side.
- Do not overclaim in copy. Prefer "associated with" to "causes" unless a module's model defines the cause.
- Before claiming a step is done, run `npm run lint`, `npm test` and `npm run build`.

## Stack

| Layer | Choice |
|---|---|
| App | React 18 + TypeScript (strict) + Vite |
| Routing | `react-router-dom` with **HashRouter**, so deep links work on GitHub Pages |
| Styling | Tailwind CSS, using the tokens below |
| Charts | Hand-rolled SVG components first. Add Recharts only if a chart truly needs it |
| Tests | Vitest + React Testing Library; Playwright for smoke tests later |
| Hosting | GitHub Pages via GitHub Actions (`vite.config.ts` `base: '/datalens/'`; adjust to the repo name) |

Commands: `npm run dev`, `npm test`, `npm run lint`, `npm run build`, `npm run preview`.

## Design tokens (match the mockup exactly)

```ts
// tailwind.config.ts → theme.extend
colors: {
  ink: '#14161A',        // text, borders, dark panels
  paper: '#F5F5F2',      // page background
  card: '#FFFFFF',
  detective: { DEFAULT: '#F2A900', text: '#7A4F00', tint: '#FFF4D6' },  // amber: fills with ink text; use .text for amber-colored words
  statplay:  { DEFAULT: '#1F5BD8', tint: '#E3ECFC', light: '#8FB2F5' },
  causation: { DEFAULT: '#0F7A4E', tint: '#DDF1E7', light: '#7FD3A8' },
  correct: '#D6F0E3', wrong: '#FFE1D6',
},
fontFamily: {
  sans: ['Archivo', 'sans-serif'],          // Google Fonts, variable wdth 62..125, wght 400..900
  mono: ['"JetBrains Mono"', 'monospace'],  // labels, numbers, exhibit tags
},
boxShadow: { offset: '8px 8px 0 #14161A' },
```

Visual language: museum exhibit signage.
- 2px `ink` borders on every card and control. Square corners, no border radius.
- Headlines are Archivo at `font-stretch: 72%`, weight 900, uppercase. The hero headline is about 112px; module titles about 84px.
- Small labels are mono, uppercase, 12–13px, weight 600 (e.g. `03 · EXPERIMENT`).
- Exhibit tags are mono chips: `D2`, `S1`, `C1`.
- Each module header band uses its lab color (amber needs ink text; blue and green need white text).
- No gradients, emoji, rounded pills or soft drop shadows. The only shadow is `shadow-offset` on hero cards.
- Load fonts in `index.html` from Google Fonts with `display=swap`.

## Folder structure

```
src/
  app/            App.tsx, routes.tsx, Layout.tsx (header/footer)
  components/     ModuleShell, StepBar, PredictBlock, VerdictBlock, Takeaway, RelatedLinks,
                  ExhibitTag, LabCard, Button, Slider (range + number input pair), charts/*
  content/        modules/*.ts (one LearningModule per file), labs.ts, journeys.ts, datajam.ts
  features/
    detective/    AverageTrap.tsx, MisleadingGraph.tsx, ...
    statplay/     CoinExperiment.tsx, CorrelationPlayground.tsx, ...
    causation/    HiddenVariable.tsx, DesignExperiment.tsx, ...
    datajam/      Companion.tsx
  lib/
    statistics/   mean, median, pearson, proportion, ... (+ *.test.ts)
    random/       mulberry32 seeded RNG (+ test)
    storage/      localStorage wrapper with try/catch fallback
  pages/          Home, LabIndex (one component for all three labs), ModulePage, Journey, Glossary, About
docs/             brief.md, mockup/, CONTENT_AUTHORING.md (write this in step 7)
```

## Content schema

Use the `LearningModule` interface from `docs/brief.md` §10 as written, with one addition: `interactionId` maps to a component in a registry:

```ts
// src/features/registry.ts
export const interactions: Record<string, React.ComponentType<InteractionProps>> = {
  'average-trap': AverageTrap,
  'coin-experiment': CoinExperiment,
  'hidden-variable': HiddenVariable,
  // ...
};
```

`ModulePage` reads `:slug`, loads the module content, and renders `ModuleShell` with the interaction component inside it.

## Module template anatomy (from the mockup — reuse for every module)

1. Breadcrumb header (`DataLens / Lab / D2`) with a **Reset** button that restores the initial state.
2. Colored title band: exhibit tag, meta line (`LAB · DIFFICULTY · N MIN · DATA ORIGIN`), title, and "You'll learn".
3. Six-step progress bar: Investigate → Predict → Experiment → Observe → Understand → Apply. Steps fill in as the user progresses.
4. Main column: claim/evidence card, **Predict** (the user commits before seeing results), interactive workspace, live **Observe** readouts.
5. Side column: **Verdict** question with per-option explanatory feedback (wrong answers give hints, never just "wrong"), dark **Takeaway** card, **Apply** prompt with related exhibits, and a model note.
6. Layout: two columns on desktop, stacked on mobile (flex-wrap, main `flex: 999 1 640px`, aside `flex: 1 1 320px`).

## Accessibility (WCAG 2.2 AA target)

- Use real `<button>`, `<a>`, `<input>`, `<label>` elements. Never put an onClick on a div.
- Every slider gets a paired number input.
- Charts need `role="img"` with an aria-label summary, or a visually hidden data table.
- Never use color alone to carry meaning. Pair it with a label or pattern.
- Visible focus rings: 3px ink outline with 2px offset.
- Respect `prefers-reduced-motion` by disabling transitions.
- Touch targets are at least 44px.

## Build order

### 1. Scaffold
- Vite React-TS app with Tailwind, the tokens above, fonts, HashRouter, ESLint and Prettier, Vitest.
- GitHub Actions workflow that deploys `dist/` to GitHub Pages on push to `main`.
- Done when: `npm run build` passes, and a placeholder page is live on Pages.

### 2. Statistics library and seeded RNG
- `mean`, `median`, `pearson`, `proportion`, `binomialProbAtLeast(k, n, p)` and `mulberry32(seed)`.
- Handle edge cases explicitly: empty arrays, constant arrays (r undefined → return `null`), zero denominators.
- Tests with hand-calculated cases, including: salaries `[42,45,48,50,52,55,58,60,65,525]` → mean 100, median 53.5; `binomialProbAtLeast(8,10,0.5)` ≈ 0.0547.

### 3. Shell and shared components
- Layout, Home (port `docs/mockup/Main.dc.html`, including the working *As published / Through the lens* chart toggle), LabIndex, and ModulePage with `ModuleShell` and every block listed in **Module template anatomy**.

### 4. Vertical slice: D2 · The Average Trap
- Port `docs/mockup/AverageTrap.dc.html`: a strip plot with mean and median markers, a top-earner slider with a number input, the prediction, and the verdict feedback (copy is in the mockup's script block).
- **Deploy** once it works.

### 5. Remaining core modules
- **S1 · The Coin Experiment:** port `CoinLab.dc.html`, including the 500-experiment histogram.
- **C1 · The Hidden Variable:** port `HiddenVariable.dc.html`, including the reveal and the two interventions.
- **D1 · Misleading Graphs:** expand the homepage toggle into a full module with 3 cases: truncated axis, stretched aspect ratio, dual axis.
- **S2 · Correlation Playground:** draggable scatter points, a noise slider, an "add outlier" button, and live r and fitted line.
- **C3 · Design Your Own Experiment:** the user assigns 20 fictional students to treatment and control, either by choosing or by randomizing. Show how choosing creates a confounded result and randomizing balances it.

### 6. Integration
- DataJam companion (port `DataJam.dc.html`): stage tabs, traps, module links, library links, and a checklist saved to localStorage with a clear button.
- The journey "Does studying longer improve grades?", linking D → S → C plus a final written-verdict step.
- Glossary and About pages (methodology, data-origin policy, limitations, credits).

### 7. Validation and docs
- Keyboard pass, contrast check, axe scan, mobile layout pass, and a Playwright smoke test that opens every module route.
- README covering setup, deploy and structure. Write `docs/CONTENT_AUTHORING.md` explaining how to add a module.

### 8. Stretch, if time allows
- D3 The Biased Survey, S3 Distribution & Outliers, C2 Simpson's Paradox.

## Definition of done for every module

- [ ] Prediction, interaction, observe readout, verdict with feedback for every option, takeaway, apply prompt, related links.
- [ ] Reset restores the exact initial state; seeded randomness replays identically after reset.
- [ ] Data-origin label and model note are visible.
- [ ] Works by keyboard and at 375px wide.
- [ ] Stats functions it uses are unit-tested.
- [ ] Direct URL `#/modules/<slug>` loads it.
