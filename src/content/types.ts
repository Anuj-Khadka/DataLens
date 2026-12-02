import type { ComponentType } from 'react';

export type Environment = 'detective' | 'statplay' | 'causation';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type DataOrigin = 'synthetic' | 'public' | 'licensed';

/** One answer option within a question. */
export interface QuestionOption {
  id: string;
  text: string;
  /**
   * Per-option explanatory feedback. The module template requires that wrong
   * answers give a constructive hint, never just "wrong", so each option can
   * carry its own feedback. Falls back to the question-level `explanation`.
   */
  feedback?: string;
}

export interface Question {
  id: string;
  prompt: string;
  options: QuestionOption[];
  correctOptionIds: string[];
  /** Summary explanation, used when an option has no `feedback` of its own. */
  explanation: string;
}

export interface SourceRef {
  title: string;
  url?: string;
  license?: string;
}

/**
 * The content contract for a learning module (brief §10), with one addition:
 * `interactionId` maps to a component in the interaction registry.
 */
export interface LearningModule {
  id: string;
  slug: string;
  environment: Environment;
  /** Exhibit tag shown as a mono chip, e.g. "D2", "S1", "C1". */
  exhibitTag: string;
  title: string;
  summary: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  objectives: string[];
  scenario: string;
  interactionId: string;
  /** The Predict question (step 2): commit a guess before experimenting. */
  predict?: Question;
  /** The Verdict question(s) (step 5): understand, with per-option feedback. */
  questions: Question[];
  takeaway: string;
  dataOrigin: DataOrigin;
  /** Optional Apply prompt (step 6): a new scenario to reason about. */
  applyPrompt?: string;
  /** Short model/data note shown under the Apply block. */
  modelNote?: string;
  sources: SourceRef[];
  assumptions: string[];
  limitations: string[];
  relatedModuleIds: string[];
  dataJamStages: string[];
}

/** Lightweight listing info for lab indexes and navigation. */
export interface ModuleMeta {
  id: string;
  slug: string;
  environment: Environment;
  exhibitTag: string;
  title: string;
  summary: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  /** 'available' modules link to their page; 'planned' ones are shown as upcoming. */
  status: 'available' | 'planned';
}

/** The six-step learning arc. The step bar fills as the user progresses. */
export const STEP_LABELS = [
  'Investigate',
  'Predict',
  'Experiment',
  'Observe',
  'Understand',
  'Apply',
] as const;

/**
 * Props every interaction component receives from the ModuleShell. The
 * interaction owns the Predict → Experiment → Observe portion and reports its
 * furthest step so the shell can advance the step bar.
 */
export interface InteractionProps {
  module: LearningModule;
  /** Report the furthest step completed: 2 (Predict), 3 (Experiment), 4 (Observe). */
  onProgress?: (step: number) => void;
  /** Increments when the user presses Reset; restore the initial state. */
  resetSignal: number;
}

export type InteractionComponent = ComponentType<InteractionProps>;
