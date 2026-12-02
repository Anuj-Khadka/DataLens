/**
 * Plain-language definitions of the statistical terms used across the exhibits.
 * Each term can list the catalog module ids where it appears; the Glossary page
 * renders a link for any of those that are currently 'available'. Definitions
 * avoid overclaiming — they describe what a term means, not what it proves.
 */

export type GlossaryCategory =
  | 'Describing data'
  | 'Chance & sampling'
  | 'Correlation & cause'
  | 'Reading charts';

export interface GlossaryTerm {
  term: string;
  category: GlossaryCategory;
  definition: string;
  /** Catalog module ids where the term appears; only 'available' ones link. */
  appearsIn?: string[];
}

/** Fixed display order for the category sections. */
export const GLOSSARY_CATEGORIES: GlossaryCategory[] = [
  'Describing data',
  'Chance & sampling',
  'Correlation & cause',
  'Reading charts',
];

export const GLOSSARY: GlossaryTerm[] = [
  // ── Describing data ──────────────────────────────────────────────────────
  {
    term: 'Mean (average)',
    category: 'Describing data',
    definition:
      'Add up every value and divide by how many there are. It is easy to compute, but a single very large or very small value can pull it away from the typical case.',
    appearsIn: ['d2'],
  },
  {
    term: 'Median',
    category: 'Describing data',
    definition:
      'The middle value when the data is lined up in order — half the values sit above it, half below. Unlike the mean, it barely moves when one extreme value is added.',
    appearsIn: ['d2'],
  },
  {
    term: 'Outlier',
    category: 'Describing data',
    definition:
      'A value that sits far away from the rest of the data. An outlier can be a genuine rare case or a mistake, and it can distort summaries like the mean.',
    appearsIn: ['d2'],
  },
  {
    term: 'Skewed distribution',
    category: 'Describing data',
    definition:
      'Data that is lopsided rather than symmetric, with a long tail stretching to one side. When data is skewed, the mean and median can be far apart.',
    appearsIn: ['d2'],
  },
  // ── Chance & sampling ────────────────────────────────────────────────────
  {
    term: 'Probability',
    category: 'Chance & sampling',
    definition:
      'How likely an outcome is, on a scale from 0 (never) to 1 (certain). A fair coin has a probability of 0.5 of landing heads on any single flip.',
    appearsIn: ['s1'],
  },
  {
    term: 'Observed frequency',
    category: 'Chance & sampling',
    definition:
      'How often something actually happened in your data — for example, 4 heads out of 10 flips. It can differ from the underlying probability, especially in small samples.',
    appearsIn: ['s1'],
  },
  {
    term: 'Sample size',
    category: 'Chance & sampling',
    definition:
      'How many observations you collected. Small samples are noisy and can look surprising by chance; larger samples usually give a steadier picture.',
    appearsIn: ['s1'],
  },
  {
    term: 'Law of large numbers',
    category: 'Chance & sampling',
    definition:
      'As you collect more observations, the observed frequency tends to settle closer to the true probability. It describes the long run, not any single next result.',
    appearsIn: ['s1'],
  },
  // ── Correlation & cause ──────────────────────────────────────────────────
  {
    term: 'Correlation',
    category: 'Correlation & cause',
    definition:
      'A pattern where two things tend to rise and fall together (or in opposite directions). Correlation describes association only — on its own it does not tell you that one causes the other.',
    appearsIn: ['c1', 'd1'],
  },
  {
    term: 'Correlation coefficient (r)',
    category: 'Correlation & cause',
    definition:
      'A number from −1 to +1 that measures how tightly two things move together in a straight-line pattern. Values near 0 mean little linear association; it can be undefined when one variable never changes.',
    appearsIn: [],
  },
  {
    term: 'Causation',
    category: 'Correlation & cause',
    definition:
      'A relationship where changing one thing actually produces a change in another. Establishing it usually takes more than a correlation — often a controlled experiment.',
    appearsIn: ['c1'],
  },
  {
    term: 'Confounder (hidden variable)',
    category: 'Correlation & cause',
    definition:
      'A third factor that influences two others and makes them move together, even when neither causes the other. Hot weather driving both ice-cream sales and swimming is a classic example.',
    appearsIn: ['c1'],
  },
  {
    term: 'Spurious correlation',
    category: 'Correlation & cause',
    definition:
      'A correlation that does not reflect a real causal link between the two things — often because a confounder or pure coincidence is behind it.',
    appearsIn: ['c1'],
  },
  {
    term: 'Intervention',
    category: 'Correlation & cause',
    definition:
      'Actively changing one factor to see what happens to another, rather than just observing. Interventions help separate a real causal path from a shared common cause.',
    appearsIn: ['c1'],
  },
  {
    term: 'Randomization',
    category: 'Correlation & cause',
    definition:
      'Assigning subjects to groups by chance. Over many subjects this tends to balance out other differences, so a remaining gap is more likely due to the treatment itself.',
    appearsIn: [],
  },
  {
    term: 'Control group',
    category: 'Correlation & cause',
    definition:
      'A comparison group that does not receive the treatment, so you can judge the treated group against what would have happened anyway.',
    appearsIn: [],
  },
  // ── Reading charts ───────────────────────────────────────────────────────
  {
    term: 'Truncated axis',
    category: 'Reading charts',
    definition:
      'A value axis that does not start at zero. It can make a small difference look dramatic. Truncating is sometimes reasonable, so always read where the axis begins.',
    appearsIn: ['d1'],
  },
  {
    term: 'Zero baseline',
    category: 'Reading charts',
    definition:
      'An axis that starts at zero, so bar heights and gaps are proportional to the actual values. For bar charts it is usually the honest default.',
    appearsIn: ['d1'],
  },
  {
    term: 'Dual axis',
    category: 'Reading charts',
    definition:
      'A chart with two different value axes, one on each side. Scaling each axis independently can make two unrelated lines appear to track one another.',
    appearsIn: ['d1'],
  },
  {
    term: 'Aspect ratio',
    category: 'Reading charts',
    definition:
      'The width-to-height proportions of a chart. Stretching a chart tall and narrow can exaggerate a gentle trend into a steep one, using the very same numbers.',
    appearsIn: ['d1'],
  },
];
