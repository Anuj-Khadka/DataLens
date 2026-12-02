/**
 * Proportion of successes out of a total (count / total).
 * Returns `null` when the denominator is zero or negative, so a missing
 * denominator never silently becomes NaN or Infinity.
 */
export function proportion(count: number, total: number): number | null {
  if (total <= 0) return null;
  return count / total;
}
