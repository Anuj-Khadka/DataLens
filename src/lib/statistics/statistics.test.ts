import { describe, it, expect } from 'vitest';
import { mean, median, pearson, proportion, binomialProbAtLeast } from './index';

// The Average Trap fixture (salaries in $k) from the brief and CLAUDE.md.
const SALARIES = [42, 45, 48, 50, 52, 55, 58, 60, 65, 525];

describe('mean', () => {
  it('computes the arithmetic mean', () => {
    expect(mean([1, 2, 3, 4])).toBe(2.5);
    expect(mean([10])).toBe(10);
  });

  it('matches the Average Trap fixture: mean = 100', () => {
    expect(mean(SALARIES)).toBe(100);
  });

  it('handles negatives', () => {
    expect(mean([-2, 0, 2])).toBe(0);
  });

  it('returns null for an empty array', () => {
    expect(mean([])).toBeNull();
  });
});

describe('median', () => {
  it('returns the middle value for an odd count', () => {
    expect(median([3, 1, 2])).toBe(2);
  });

  it('averages the two middle values for an even count', () => {
    expect(median([1, 2, 3, 4])).toBe(2.5);
  });

  it('matches the Average Trap fixture: median = 53.5', () => {
    expect(median(SALARIES)).toBe(53.5);
  });

  it('does not mutate the input array', () => {
    const input = [3, 1, 2];
    median(input);
    expect(input).toEqual([3, 1, 2]);
  });

  it('returns null for an empty array', () => {
    expect(median([])).toBeNull();
  });
});

describe('proportion', () => {
  it('computes count / total', () => {
    expect(proportion(1, 4)).toBe(0.25);
    expect(proportion(0, 10)).toBe(0);
  });

  it('returns null for a zero or negative denominator', () => {
    expect(proportion(5, 0)).toBeNull();
    expect(proportion(5, -3)).toBeNull();
  });
});

describe('pearson', () => {
  it('returns 1 for a perfect positive linear relationship', () => {
    expect(pearson([1, 2, 3], [2, 4, 6])).toBeCloseTo(1, 10);
  });

  it('returns -1 for a perfect negative linear relationship', () => {
    expect(pearson([1, 2, 3], [6, 4, 2])).toBeCloseTo(-1, 10);
  });

  it('matches a hand-computed moderate correlation', () => {
    // xs mean 3, ys mean 4; num=6, sxx=10, syy=6 -> r = 6/sqrt(60)
    expect(pearson([1, 2, 3, 4, 5], [2, 4, 5, 4, 5])).toBeCloseTo(0.774597, 5);
  });

  it('is clamped within [-1, 1]', () => {
    const r = pearson([1, 2, 3], [2, 4, 6]);
    expect(r).not.toBeNull();
    expect(r as number).toBeLessThanOrEqual(1);
    expect(r as number).toBeGreaterThanOrEqual(-1);
  });

  it('returns null when a series is constant (zero variance)', () => {
    expect(pearson([2, 2, 2], [1, 2, 3])).toBeNull();
    expect(pearson([1, 2, 3], [5, 5, 5])).toBeNull();
  });

  it('returns null for mismatched lengths', () => {
    expect(pearson([1, 2, 3], [1, 2])).toBeNull();
  });

  it('returns null for fewer than two points', () => {
    expect(pearson([1], [1])).toBeNull();
    expect(pearson([], [])).toBeNull();
  });
});

describe('binomialProbAtLeast', () => {
  it('matches the coin fixture: P(X >= 8 | n=10, p=0.5) ~= 0.0547', () => {
    expect(binomialProbAtLeast(8, 10, 0.5)).toBeCloseTo(0.0546875, 7);
  });

  it('P(X >= 1 | n=10, p=0.5) = 1 - 0.5^10', () => {
    expect(binomialProbAtLeast(1, 10, 0.5)).toBeCloseTo(1 - Math.pow(0.5, 10), 10);
  });

  it('P(X >= 10 | n=10, p=0.5) = 1/1024', () => {
    expect(binomialProbAtLeast(10, 10, 0.5)).toBeCloseTo(1 / 1024, 10);
  });

  it('k <= 0 is certain (probability 1)', () => {
    expect(binomialProbAtLeast(0, 10, 0.5)).toBe(1);
    expect(binomialProbAtLeast(-3, 10, 0.5)).toBe(1);
  });

  it('k > n is impossible (probability 0)', () => {
    expect(binomialProbAtLeast(11, 10, 0.5)).toBe(0);
  });

  it('handles the degenerate p = 0 and p = 1', () => {
    expect(binomialProbAtLeast(1, 5, 0)).toBe(0);
    expect(binomialProbAtLeast(5, 5, 1)).toBe(1);
    expect(binomialProbAtLeast(6, 5, 1)).toBe(0); // k > n wins
  });

  it('stays numerically sane for a larger n', () => {
    const p = binomialProbAtLeast(250, 500, 0.5);
    expect(p).toBeGreaterThan(0.5);
    expect(p).toBeLessThanOrEqual(1);
  });

  it('returns null for invalid parameters', () => {
    expect(binomialProbAtLeast(1, 10, 1.5)).toBeNull();
    expect(binomialProbAtLeast(1, 10, -0.1)).toBeNull();
    expect(binomialProbAtLeast(1, -1, 0.5)).toBeNull();
    expect(binomialProbAtLeast(1, 2.5, 0.5)).toBeNull();
  });
});
