import { mean } from './mean';

/**
 * Pearson correlation coefficient (r) between two equal-length series.
 *
 * Returns `null` when r is undefined or cannot be computed:
 * - the series have different lengths,
 * - fewer than two points,
 * - either series is constant (zero variance -> division by zero).
 *
 * The result is clamped to [-1, 1] to absorb floating-point drift.
 */
export function pearson(xs: number[], ys: number[]): number | null {
  if (xs.length !== ys.length) return null;
  if (xs.length < 2) return null;

  const mx = mean(xs);
  const my = mean(ys);
  if (mx === null || my === null) return null;

  let num = 0;
  let sxx = 0;
  let syy = 0;
  for (let i = 0; i < xs.length; i++) {
    const dx = xs[i] - mx;
    const dy = ys[i] - my;
    num += dx * dy;
    sxx += dx * dx;
    syy += dy * dy;
  }

  const denom = Math.sqrt(sxx * syy);
  if (denom === 0) return null; // one or both series are constant

  const r = num / denom;
  // Clamp tiny overshoots like 1.0000000002 back into range.
  return Math.max(-1, Math.min(1, r));
}
