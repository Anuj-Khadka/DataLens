import type { InteractionComponent } from '../content/types';

/**
 * Maps a module's `interactionId` to its interactive component. Interactions
 * are registered here as they are built (step 4 onward). ModulePage renders the
 * shell with the matching interaction; an unregistered id shows a placeholder.
 */
export const interactions: Record<string, InteractionComponent> = {};

export function getInteraction(interactionId: string): InteractionComponent | undefined {
  return interactions[interactionId];
}
