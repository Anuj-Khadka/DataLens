import type { Environment } from './types';

export interface EnvironmentTheme {
  slug: Environment;
  label: string;
  /** Single-letter prefix used in exhibit tags (D/S/C). */
  letter: string;
  path: string;
  tagline: string;
  /** Title-band background + text color classes (amber needs ink text). */
  band: string;
  /** Exhibit-tag chip classes (ink background, environment-colored text). */
  chip: string;
  /** Lab-card header background classes. */
  cardHeader: string;
  /** Readable environment-colored text (for small labels on light backgrounds). */
  accentText: string;
}

export const ENVIRONMENTS: Record<Environment, EnvironmentTheme> = {
  detective: {
    slug: 'detective',
    label: 'Data Detective',
    letter: 'D',
    path: '/detective',
    tagline: 'Investigate real-looking claims. Is it supported, misleading, or unproven?',
    band: 'bg-detective text-ink',
    chip: 'bg-ink text-detective',
    cardHeader: 'bg-detective',
    accentText: 'text-detective-text',
  },
  statplay: {
    slug: 'statplay',
    label: 'StatPlay',
    letter: 'S',
    path: '/statplay',
    tagline: 'A sandbox for chance. Generate data and watch statistics react live.',
    band: 'bg-statplay text-paper',
    chip: 'bg-ink text-statplay',
    cardHeader: 'bg-statplay',
    accentText: 'text-statplay',
  },
  causation: {
    slug: 'causation',
    label: 'Causation Lab',
    letter: 'C',
    path: '/causation',
    tagline: 'Two things move together. Is one causing the other? Run the experiment.',
    band: 'bg-causation text-paper',
    chip: 'bg-ink text-causation',
    cardHeader: 'bg-causation',
    accentText: 'text-causation',
  },
};

export const ENVIRONMENT_ORDER: Environment[] = ['detective', 'statplay', 'causation'];
