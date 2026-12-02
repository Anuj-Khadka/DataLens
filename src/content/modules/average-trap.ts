import type { LearningModule } from '../types';

export const averageTrap: LearningModule = {
  id: 'd2',
  slug: 'average-trap',
  environment: 'detective',
  exhibitTag: 'D2',
  title: 'The Average Trap',
  summary: 'When one extreme value makes an average stop describing the typical case.',
  difficulty: 'beginner',
  estimatedMinutes: 6,
  objectives: [
    'When an average describes a group well, and when a single extreme value makes it misleading.',
  ],
  scenario:
    'Westbrook University advertises a $100,000 average starting salary for its ten graduates. Add up all ten salaries, divide by ten, and it really is $100,000 — the ad is technically true. So what is the catch?',
  interactionId: 'average-trap',
  predict: {
    id: 'predict-above-100k',
    prompt: 'How many of the 10 graduates earn more than $100,000?',
    options: [
      { id: 'six', text: '6 or more' },
      { id: 'half', text: 'About half' },
      {
        id: 'few',
        text: 'Just 1 or 2',
        feedback:
          'Good instinct. Only 1 of the 10 graduates earns more than $100,000. Now find out why the average is so high.',
      },
      { id: 'none', text: 'None' },
    ],
    correctOptionIds: ['few'],
    explanation:
      'Surprise: only 1 of the 10 graduates earns more than $100,000. Keep going to see how that is possible.',
  },
  questions: [
    {
      id: 'verdict',
      prompt: 'Which statement best describes the ad?',
      options: [
        {
          id: 'miscalculated',
          text: 'It is false advertising: the average is miscalculated.',
          feedback:
            'Check the math — add the ten salaries and divide by ten and it really is $100,000. The problem is not the arithmetic; look at how many graduates actually sit near that number.',
        },
        {
          id: 'median-better',
          text: 'The average is accurate, but the median better describes a typical graduate.',
          feedback:
            'The math checks out, so it is not a lie — but one $525k earner pulls the mean far above where nine of ten graduates sit. The median, $53,500, is the more honest “typical” figure.',
        },
        {
          id: 'expect-100k',
          text: 'A typical graduate should expect around $100,000.',
          feedback:
            'That is the trap. Only one graduate earns more than $100k; the other nine earn between $42k and $65k. Drag the slider down and watch what the average does.',
        },
        {
          id: 'always-misleading',
          text: 'Averages are always misleading and should never be used.',
          feedback:
            'Too far. Means are useful, especially when data is roughly symmetric. The lesson is to check the shape of the data and report the median alongside the mean when it is skewed.',
        },
      ],
      correctOptionIds: ['median-better'],
      explanation:
        'The average is accurate, but one outlier pulls it well above the typical graduate, so the median is the more honest summary here.',
    },
  ],
  takeaway:
    'The mean is not wrong — it just may not describe the typical person. When data is skewed, ask for the median too.',
  dataOrigin: 'synthetic',
  modelNote:
    'ten fictional salaries ($42k–$65k, plus one adjustable outlier). Not real university data.',
  sources: [],
  assumptions: [
    'The nine baseline salaries are fixed; only the top earner is adjustable.',
    'Salaries are illustrative, expressed in thousands of dollars.',
  ],
  limitations: ['This is a constructed teaching example, not real graduate outcomes.'],
  relatedModuleIds: ['s3', 'd1'],
  dataJamStages: ['Analyze data'],
};
