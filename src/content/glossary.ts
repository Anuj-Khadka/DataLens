/**
 * Plain-language definitions of the statistical terms used across the exhibits.
 * Each term can list the catalog module ids where it appears; the Glossary page
 * renders a link for any of those that are currently 'available'. Ids for
 * planned modules are kept here too, so the links light up automatically as
 * those exhibits ship. Definitions avoid overclaiming — they describe what a
 * term means, not what it proves.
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
    term: 'Mode',
    category: 'Describing data',
    definition:
      'The value that appears most often in a dataset. A set of numbers can have one mode, several, or none, and the mode need not be close to the mean or median.',
    appearsIn: [],
  },
  {
    term: 'Range',
    category: 'Describing data',
    definition:
      'The gap between the largest and smallest values. It captures the full spread in a single number but is very sensitive to one extreme value.',
    appearsIn: [],
  },
  {
    term: 'Standard deviation',
    category: 'Describing data',
    definition:
      'A measure of how spread out values are around the mean — roughly, the typical distance from the average. Small means the data clusters tightly; large means it is widely scattered.',
    appearsIn: [],
  },
  {
    term: 'Percentile',
    category: 'Describing data',
    definition:
      'The value below which a given percentage of the data falls. Scoring in the 90th percentile means about 90% of cases are at or below you.',
    appearsIn: [],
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
    term: 'Expected value',
    category: 'Chance & sampling',
    definition:
      'The long-run average outcome if you repeated something many times. Ten flips of a fair coin have an expected value of 5 heads, even though any single run can land elsewhere.',
    appearsIn: ['s1'],
  },
  {
    term: 'Independent events',
    category: 'Chance & sampling',
    definition:
      'Events whose outcomes do not affect one another. Coin flips are independent — a run of heads does not make tails any more "due" on the next flip.',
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
    term: 'Random sample',
    category: 'Chance & sampling',
    definition:
      'A sample chosen so that every member of the group has a known, equal chance of being picked. Random sampling is what lets a small sample stand in for a much larger population.',
    appearsIn: [],
  },
  {
    term: 'Sampling bias',
    category: 'Chance & sampling',
    definition:
      'When the way a sample is gathered leaves some people systematically over- or under-represented, so the results do not reflect the whole group — such as an online poll that only hears from its own visitors.',
    appearsIn: ['d3'],
  },
  {
    term: 'Margin of error',
    category: 'Chance & sampling',
    definition:
      'The range an estimate from a sample is likely to sit within, written as a plus-or-minus figure. A 52% result with a ±3-point margin could really be anywhere from about 49% to 55%.',
    appearsIn: [],
  },
  {
    term: 'Statistical significance',
    category: 'Chance & sampling',
    definition:
      'A judgment that a result is unlikely to have happened by chance alone, often summarized by a p-value. It speaks to whether an effect is detectable, not to how large or important it is.',
    appearsIn: [],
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
    appearsIn: ['c1', 's2', 'd1'],
  },
  {
    term: 'Correlation coefficient (r)',
    category: 'Correlation & cause',
    definition:
      'A number from −1 to +1 that measures how tightly two things move together in a straight-line pattern. Values near 0 mean little linear association; it can be undefined when one variable never changes.',
    appearsIn: ['s2'],
  },
  {
    term: 'Causation',
    category: 'Correlation & cause',
    definition:
      'A relationship where changing one thing actually produces a change in another. Establishing it usually takes more than a correlation — often a controlled experiment.',
    appearsIn: ['c1', 'c3'],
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
    term: 'Reverse causation',
    category: 'Correlation & cause',
    definition:
      'When the real direction of cause runs opposite to what is assumed — B may be driving A rather than A driving B. A correlation alone cannot tell you which way the arrow points.',
    appearsIn: [],
  },
  {
    term: "Simpson's paradox",
    category: 'Correlation & cause',
    definition:
      'When a trend seen in a whole dataset reverses once it is split into subgroups (or the other way around). It is a warning that a hidden grouping can flip the apparent story.',
    appearsIn: ['c2'],
  },
  {
    term: 'Regression to the mean',
    category: 'Correlation & cause',
    definition:
      'The tendency for an extreme measurement to be followed by one closer to average, purely by chance. It can fool people into crediting a treatment for an improvement that would have happened anyway.',
    appearsIn: [],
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
    appearsIn: ['c3'],
  },
  {
    term: 'Treatment group',
    category: 'Correlation & cause',
    definition:
      'In an experiment, the group that receives the intervention being tested, compared against a control group that does not.',
    appearsIn: ['c3'],
  },
  {
    term: 'Control group',
    category: 'Correlation & cause',
    definition:
      'A comparison group that does not receive the treatment, so you can judge the treated group against what would have happened anyway.',
    appearsIn: ['c3'],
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
  {
    term: 'Logarithmic scale',
    category: 'Reading charts',
    definition:
      'An axis where each step multiplies the value (10, 100, 1,000…) instead of adding a fixed amount. It is handy for data spanning huge ranges, but can hide how large the real differences are if you do not notice it.',
    appearsIn: [],
  },
  {
    term: 'Cherry-picking',
    category: 'Reading charts',
    definition:
      'Showing only the data points or time range that support a claim while leaving out the rest. A chart can be perfectly accurate and still mislead by what it chooses to include.',
    appearsIn: [],
  },
];
