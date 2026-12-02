import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import ModuleShell from './ModuleShell';
import type { InteractionProps, LearningModule } from '../content/types';

function MockInteraction({ onProgress, resetSignal }: InteractionProps) {
  return (
    <section>
      <span>reset-{resetSignal}</span>
      <button type="button" onClick={() => onProgress?.(3)}>
        run experiment
      </button>
    </section>
  );
}

const MODULE: LearningModule = {
  id: 'test',
  slug: 'test-module',
  environment: 'detective',
  exhibitTag: 'D9',
  title: 'Test Module',
  summary: 'A summary.',
  difficulty: 'beginner',
  estimatedMinutes: 5,
  objectives: ['Learn the thing.'],
  scenario: 'Here is the claim to investigate.',
  interactionId: 'test',
  predict: {
    id: 'p',
    prompt: 'What do you predict?',
    options: [
      { id: 'lo', text: 'Low', feedback: 'Nice guess.' },
      { id: 'hi', text: 'High' },
    ],
    correctOptionIds: [],
    explanation: 'Either is fine.',
  },
  questions: [
    {
      id: 'v',
      prompt: 'Which statement is best?',
      options: [
        { id: 'a', text: 'The right answer', feedback: 'Yes — because reasons.' },
        { id: 'b', text: 'The wrong answer', feedback: 'Not this — here is a hint.' },
      ],
      correctOptionIds: ['a'],
      explanation: 'Fallback explanation.',
    },
  ],
  takeaway: 'The one lesson.',
  dataOrigin: 'synthetic',
  modelNote: 'ten fictional values.',
  sources: [],
  assumptions: [],
  limitations: [],
  relatedModuleIds: ['d2'],
  dataJamStages: [],
};

function renderShell() {
  return render(
    <MemoryRouter>
      <ModuleShell module={MODULE} Interaction={MockInteraction} />
    </MemoryRouter>,
  );
}

describe('ModuleShell', () => {
  it('renders the title band, scenario, takeaway and the interaction', () => {
    renderShell();
    expect(screen.getByRole('heading', { level: 1, name: /test module/i })).toBeInTheDocument();
    expect(screen.getByText(/here is the claim to investigate/i)).toBeInTheDocument();
    expect(screen.getByText(/the one lesson/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /run experiment/i })).toBeInTheDocument();
  });

  it('shows a confirming message for the correct verdict', async () => {
    const user = userEvent.setup();
    renderShell();
    await user.click(screen.getByRole('button', { name: /the right answer/i }));
    expect(screen.getByText(/^correct\.$/i)).toBeInTheDocument();
    expect(screen.getByText(/because reasons/i)).toBeInTheDocument();
  });

  it('gives a hint (not just "wrong") for an incorrect verdict', async () => {
    const user = userEvent.setup();
    renderShell();
    await user.click(screen.getByRole('button', { name: /the wrong answer/i }));
    expect(screen.getByText(/here is the hint/i)).toBeInTheDocument();
    expect(screen.getByText(/here is a hint/i)).toBeInTheDocument();
  });

  it('reset clears the verdict feedback and remounts the interaction', async () => {
    const user = userEvent.setup();
    renderShell();
    expect(screen.getByText('reset-0')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /the right answer/i }));
    expect(screen.getByText(/because reasons/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /reset exhibit/i }));
    expect(screen.queryByText(/because reasons/i)).not.toBeInTheDocument();
    expect(screen.getByText('reset-1')).toBeInTheDocument();
  });
});
