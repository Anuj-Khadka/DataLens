import type { InteractionComponent } from '../content/types';
import AverageTrap from './detective/AverageTrap';
import MisleadingGraphs from './detective/MisleadingGraphs';
import CoinExperiment from './statplay/CoinExperiment';
import HiddenVariable from './causation/HiddenVariable';

/**
 * Maps a module's `interactionId` to its interactive component. Interactions
 * are registered here as they are built (step 4 onward). ModulePage renders the
 * shell with the matching interaction; an unregistered id shows a placeholder.
 */
export const interactions: Record<string, InteractionComponent> = {
  'average-trap': AverageTrap,
  'misleading-graphs': MisleadingGraphs,
  'coin-experiment': CoinExperiment,
  'hidden-variable': HiddenVariable,
};

export function getInteraction(interactionId: string): InteractionComponent | undefined {
  return interactions[interactionId];
}
