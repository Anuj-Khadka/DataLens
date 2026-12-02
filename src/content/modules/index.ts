import type { LearningModule } from '../types';
import { averageTrap } from './average-trap';
import { coinExperiment } from './coin-experiment';
import { hiddenVariable } from './hidden-variable';
import { misleadingGraphs } from './misleading-graphs';

/**
 * Full module content, keyed by slug. Entries are added as each module is
 * authored (step 4 onward). Until a slug appears here, its page shows an
 * "exhibit being built" state driven by the catalog metadata.
 */
export const MODULES: Record<string, LearningModule> = {
  [averageTrap.slug]: averageTrap,
  [coinExperiment.slug]: coinExperiment,
  [hiddenVariable.slug]: hiddenVariable,
  [misleadingGraphs.slug]: misleadingGraphs,
};

export function getModule(slug: string): LearningModule | undefined {
  return MODULES[slug];
}
