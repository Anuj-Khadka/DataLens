import type { Environment, ModuleMeta } from './types';

/**
 * The planned module catalog (MVP scope, brief §11). `status` starts as
 * 'planned' and flips to 'available' as each module is built. Lab indexes read
 * this list; full module content lives in `content/modules`.
 */
export const CATALOG: ModuleMeta[] = [
  // Data Detective
  {
    id: 'd1',
    slug: 'misleading-graphs',
    environment: 'detective',
    exhibitTag: 'D1',
    title: 'Misleading Graphs',
    summary: 'Truncated axes, stretched scales and dual axes that exaggerate a difference.',
    difficulty: 'beginner',
    estimatedMinutes: 7,
    status: 'available',
  },
  {
    id: 'd2',
    slug: 'average-trap',
    environment: 'detective',
    exhibitTag: 'D2',
    title: 'The Average Trap',
    summary: 'When one extreme value makes an average stop describing the typical case.',
    difficulty: 'beginner',
    estimatedMinutes: 6,
    status: 'available',
  },
  {
    id: 'd3',
    slug: 'biased-survey',
    environment: 'detective',
    exhibitTag: 'D3',
    title: 'The Biased Survey',
    summary: 'How who you ask — and who answers — can quietly skew a result.',
    difficulty: 'intermediate',
    estimatedMinutes: 8,
    status: 'planned',
  },
  // StatPlay
  {
    id: 's1',
    slug: 'coin-experiment',
    environment: 'statplay',
    exhibitTag: 'S1',
    title: 'The Coin Experiment',
    summary: 'Probability versus observed frequency, and why sample size matters.',
    difficulty: 'beginner',
    estimatedMinutes: 8,
    status: 'available',
  },
  {
    id: 's2',
    slug: 'correlation-playground',
    environment: 'statplay',
    exhibitTag: 'S2',
    title: 'Correlation Playground',
    summary: 'Drag points, add noise and outliers, and watch r and the fitted line move.',
    difficulty: 'intermediate',
    estimatedMinutes: 8,
    status: 'planned',
  },
  {
    id: 's3',
    slug: 'distribution-outliers',
    environment: 'statplay',
    exhibitTag: 'S3',
    title: 'Distribution & Outliers',
    summary: 'Shape, spread and skew — and how outliers pull some summaries but not others.',
    difficulty: 'intermediate',
    estimatedMinutes: 7,
    status: 'planned',
  },
  // Causation Lab
  {
    id: 'c1',
    slug: 'hidden-variable',
    environment: 'causation',
    exhibitTag: 'C1',
    title: 'The Hidden Variable',
    summary: 'A common cause can make two unrelated things rise and fall together.',
    difficulty: 'beginner',
    estimatedMinutes: 7,
    status: 'available',
  },
  {
    id: 'c2',
    slug: 'simpsons-paradox',
    environment: 'causation',
    exhibitTag: 'C2',
    title: "Simpson's Paradox",
    summary: 'A trend that reverses once you look at the subgroups underneath it.',
    difficulty: 'advanced',
    estimatedMinutes: 9,
    status: 'planned',
  },
  {
    id: 'c3',
    slug: 'design-experiment',
    environment: 'causation',
    exhibitTag: 'C3',
    title: 'Design Your Own Experiment',
    summary: 'Assign subjects yourself, then randomize — and see which balances confounders.',
    difficulty: 'intermediate',
    estimatedMinutes: 10,
    status: 'planned',
  },
];

export function catalogFor(environment: Environment): ModuleMeta[] {
  return CATALOG.filter((m) => m.environment === environment);
}

export function metaForSlug(slug: string): ModuleMeta | undefined {
  return CATALOG.find((m) => m.slug === slug);
}

export function metaForId(id: string): ModuleMeta | undefined {
  return CATALOG.find((m) => m.id === id);
}
