import type { LearningModule } from '../types';

export const hiddenVariable: LearningModule = {
  id: 'c1',
  slug: 'hidden-variable',
  environment: 'causation',
  exhibitTag: 'C1',
  title: 'The Hidden Variable',
  summary: 'A common cause can make two unrelated things rise and fall together.',
  difficulty: 'beginner',
  estimatedMinutes: 7,
  objectives: [
    'How a third factor can make two unrelated things rise and fall together.',
  ],
  scenario:
    '“Months with more ice cream sales see more drownings,” a report finds — and the correlation is strong. Should towns start limiting ice cream?',
  interactionId: 'hidden-variable',
  predict: {
    id: 'predict-ban',
    prompt: 'If a town banned ice cream, what would happen to drownings?',
    options: [
      { id: 'fall', text: 'Drownings would fall' },
      { id: 'same', text: 'Nothing would change' },
      { id: 'unsure', text: 'Can’t tell from this' },
    ],
    correctOptionIds: ['same'],
    explanation:
      'Make your guess, then use the “Ban ice cream” intervention below and watch the drownings bars.',
  },
  questions: [
    {
      id: 'verdict',
      prompt: 'What can we conclude from the correlation?',
      options: [
        {
          id: 'causes',
          text: 'Ice cream causes drowning.',
          feedback:
            'Try the ban in the model: ice cream drops to zero, drownings do not move. A correlation alone cannot tell you which way — or whether — cause runs.',
        },
        {
          id: 'associated',
          text: 'The two are associated, but the data alone cannot show that one causes the other.',
          feedback:
            'The association is real (r ≈ 0.96), but in this model hot weather drives both ice cream sales and swimming. Only an intervention, or a study that accounts for temperature, could test a causal claim.',
        },
        {
          id: 'none',
          text: 'There is no relationship at all.',
          feedback:
            'They really do move together (r ≈ 0.96). The question is why — reveal the hidden variable to see it.',
        },
      ],
      correctOptionIds: ['associated'],
      explanation:
        'The two are associated, but a common cause (hot weather) explains the link; the data alone cannot establish causation.',
    },
  ],
  takeaway:
    'When two things move together, look for a third thing that could be moving both.',
  dataOrigin: 'synthetic',
  applyPrompt:
    'Cities with more fire stations report more fires. What hidden variable might explain it?',
  modelNote:
    'a constructed illustration. In this model temperature drives both variables and ice cream has no effect on drownings. These are not real drowning statistics.',
  sources: [],
  assumptions: [
    'Temperature drives both ice cream sales and swimming exposure.',
    'Ice cream has no causal effect on drownings in this model.',
  ],
  limitations: [
    'This is an illustrative model, not real drowning or ice cream data.',
    'A plausible causal diagram alone does not establish causation in real observational studies.',
  ],
  relatedModuleIds: ['c2', 'c3'],
  dataJamStages: ['Draw conclusions'],
};
