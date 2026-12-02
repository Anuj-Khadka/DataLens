import type { LearningModule } from '../types';

export const coinExperiment: LearningModule = {
  id: 's1',
  slug: 'coin-experiment',
  environment: 'statplay',
  exhibitTag: 'S1',
  title: 'The Coin Experiment',
  summary: 'Probability versus observed frequency, and why sample size matters.',
  difficulty: 'beginner',
  estimatedMinutes: 8,
  objectives: [
    'Why small samples bounce around, and why one surprising result is not proof of anything.',
  ],
  scenario:
    'A friend flips a coin 10 times and gets 8 heads (H H T H H H H T H H). “8 out of 10 — this coin is rigged!” they say. Is that enough evidence?',
  interactionId: 'coin-experiment',
  predict: {
    id: 'predict-8plus',
    prompt: 'With a perfectly fair coin, how often would 10 flips give 8 or more heads?',
    options: [
      { id: 'never', text: 'Almost never (<1%)' },
      {
        id: 'one20',
        text: 'About 1 in 20',
        feedback:
          'Good estimate. Run the 500-experiment test below and see how close you were — the exact answer is about 1 in 18.',
      },
      { id: 'one4', text: 'About 1 in 4' },
      { id: 'half', text: 'About half' },
    ],
    correctOptionIds: ['one20'],
    explanation:
      'Make your guess, then flip the coin and run the 500-experiment test below to see how often a fair coin really gives 8 or more heads.',
  },
  questions: [
    {
      id: 'verdict',
      prompt: 'Your friend says 8 heads out of 10 proves the coin is rigged. What is the best response?',
      options: [
        {
          id: 'rigged',
          text: 'They are right — 8 out of 10 is too far from half to be chance.',
          feedback:
            'Run the 500-experiment test: a fair coin gives 8 or more heads about 1 in 18 times in just 10 flips. Surprising, but far from proof of bias.',
        },
        {
          id: 'weak',
          text: 'It is possible with a fair coin — 10 flips is a tiny sample, so it is weak evidence.',
          feedback:
            'Ten flips is a tiny sample, so lopsided results happen by chance all the time. Eight heads is possible with a fair coin; it is weak evidence of a rigged one. With more flips the share of heads settles near the true chance.',
        },
        {
          id: 'impossible',
          text: 'A fair coin can never produce 8 heads in 10 flips.',
          feedback:
            'It can — the histogram shows it happening in a noticeable share of 500 fair-coin experiments. Rare-ish, but not impossible.',
        },
        {
          id: 'useless',
          text: 'Coin flips are random, so we can never learn anything from them.',
          feedback:
            'Too far. Larger samples are very informative: with 1,000 flips the observed frequency lands close to the true chance almost every time.',
        },
      ],
      correctOptionIds: ['weak'],
      explanation:
        'Ten flips is a tiny sample; 8 or more heads happens about 5.5% of the time with a fair coin, so it is weak evidence of bias.',
    },
  ],
  takeaway:
    'Before you trust a surprising result, ask: how many observations is it based on?',
  dataOrigin: 'synthetic',
  applyPrompt:
    'A new restaurant has a perfect 5.0 rating from 4 reviews. Another has 4.6 from 2,300. Which rating tells you more?',
  modelNote:
    'independent flips from a seeded random generator. Reset to replay the same sequence.',
  sources: [],
  assumptions: [
    'Flips are independent and identically distributed at the chosen probability.',
    'The 500-experiment test always uses a fair coin (p = 0.5), regardless of the slider.',
  ],
  limitations: [
    'A simulation illustrates long-run behavior; it cannot prove a specific real coin is fair.',
  ],
  relatedModuleIds: ['d3', 's3'],
  dataJamStages: ['Analyze data'],
};
