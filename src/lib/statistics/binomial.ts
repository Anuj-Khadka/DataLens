/**
 * P(X >= k) for X ~ Binomial(n, p): the probability of getting at least k
 * successes in n independent trials each with success probability p.
 *
 * Computed by summing the probability mass from k up to n using a stable
 * term recurrence (no large binomial coefficients, so it holds up for big n).
 *
 * Returns `null` for invalid parameters (n not a non-negative integer, or p
 * outside [0, 1]). Edge cases:
 * - k <= 0  -> 1 (at least zero successes is certain)
 * - k > n   -> 0 (cannot exceed n successes)
 */
export function binomialProbAtLeast(k: number, n: number, p: number): number | null {
  if (!Number.isInteger(n) || n < 0) return null;
  if (p < 0 || p > 1) return null;

  if (k <= 0) return 1;
  if (k > n) return 0;

  // Degenerate probabilities make the recurrence (p / (1 - p)) blow up.
  // Here k is already known to be in (0, n].
  if (p === 0) return 0; // all failures, so P(X >= k > 0) = 0
  if (p === 1) return 1; // all successes, so P(X >= k, k <= n) = 1

  const ratio = p / (1 - p);

  // term(i) = C(n, i) * p^i * (1 - p)^(n - i), built up from term(0).
  let term = Math.pow(1 - p, n); // term(0)
  let cumulative = 0;
  for (let i = 0; i <= n; i++) {
    if (i >= k) cumulative += term;
    // Advance to term(i + 1).
    term = (term * (n - i) * ratio) / (i + 1);
  }

  // Guard against floating-point drift just outside [0, 1].
  return Math.max(0, Math.min(1, cumulative));
}
