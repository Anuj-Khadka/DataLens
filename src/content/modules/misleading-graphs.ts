import type { LearningModule } from '../types';

export const misleadingGraphs: LearningModule = {
  id: 'd1',
  slug: 'misleading-graphs',
  environment: 'detective',
  exhibitTag: 'D1',
  title: 'Misleading Graphs',
  summary: 'Truncated axes, stretched scales and dual axes that exaggerate a difference.',
  difficulty: 'beginner',
  estimatedMinutes: 7,
  objectives: [
    'How the same honest numbers can look dramatic or unremarkable depending on how the chart is drawn.',
    'The first things to check — the axes and the proportions — before you trust a chart’s shape.',
  ],
  scenario:
    'A chart is an argument made out of a picture. Three ads below each show a real dataset, but each is drawn to make the story look more dramatic than it is. The numbers never change — only the way they are plotted. Can you spot how each one bends the picture?',
  interactionId: 'misleading-graphs',
  predict: {
    id: 'predict-first-check',
    prompt: 'When a chart shows one bar towering over another, what should you check first?',
    options: [
      {
        id: 'axis',
        text: 'Where the y-axis starts',
        feedback:
          'Exactly. A bar chart that doesn’t start at zero can turn a tiny gap into a landslide. Flip the toggles below and watch it happen.',
      },
      { id: 'colors', text: 'The colour scheme' },
      { id: 'title', text: 'The title’s font' },
      { id: 'count', text: 'How many bars there are' },
    ],
    correctOptionIds: ['axis'],
    explanation:
      'The axis is the first thing to check: where it starts, how it’s scaled, and whether a second axis has been slipped in.',
  },
  questions: [
    {
      id: 'verdict',
      prompt: 'Does a chart whose axis doesn’t start at zero always mean someone is lying?',
      options: [
        {
          id: 'always',
          text: 'Yes — any axis that skips zero is deceptive.',
          feedback:
            'Too absolute. Zooming in is sometimes the honest choice — small but real changes (a fever of 1°C, a stock down 2%) can be invisible from zero. The issue isn’t the truncation itself; it’s truncation used to exaggerate.',
        },
        {
          id: 'context',
          text: 'Not always — but it can exaggerate differences, so always check the scale.',
          feedback:
            'Right. A truncated axis isn’t automatically a lie, but it’s the most common way to make a small gap look huge. Read the axis labels before you trust the shape.',
        },
        {
          id: 'never',
          text: 'No — the axis never matters, only the numbers.',
          feedback:
            'The numbers were the same in both views you just saw, yet the pictures told opposite stories. How a chart is scaled changes what readers believe, even when the data doesn’t change.',
        },
        {
          id: 'bars-only',
          text: 'It only matters for bar charts, not line charts.',
          feedback:
            'Line charts bend just as easily — the stretched-scale case used the same trick with proportions, and the dual-axis case invented a relationship with a second axis.',
        },
      ],
      correctOptionIds: ['context'],
      explanation:
        'A truncated or rescaled axis isn’t automatically dishonest, but it’s the easiest way to exaggerate. The habit that protects you is reading the axes and proportions before trusting the shape.',
    },
  ],
  takeaway:
    'A chart is an argument. Before you believe its shape, read the axes: where they start, how they’re scaled, and whether a second one has been slipped in.',
  dataOrigin: 'synthetic',
  applyPrompt:
    'A news segment shows GDP “soaring” on a line that climbs steeply — but the y-axis runs from 2.0% to 2.4%. What is actually happening, and how would you redraw it fairly?',
  modelNote:
    'three constructed datasets, each plotted two ways. The underlying numbers are identical in the “As shown” and “Through the lens” views of every case; only the drawing changes.',
  sources: [],
  assumptions: [
    'All three datasets are fictional, chosen to illustrate a specific charting trick.',
    'The misleading and honest views of each case use exactly the same numbers.',
  ],
  limitations: [
    'These are deliberately clear-cut teaching examples; real misleading charts often combine several tricks at once and can be subtler.',
  ],
  relatedModuleIds: ['d2', 's2'],
  dataJamStages: ['Communicate findings'],
};
