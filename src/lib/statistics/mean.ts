/**
 * Arithmetic mean of a list of numbers.
 * Returns `null` for an empty list, so callers must handle "no data" explicitly.
 */
export function mean(values: number[]): number | null {
  if (values.length === 0) return null;
  let sum = 0;
  for (const v of values) sum += v;
  return sum / values.length;
}
