import { describe, it, expect } from 'vitest';
import { mulberry32, randomInt } from './index';

describe('mulberry32', () => {
  it('is deterministic: the same seed yields the same sequence', () => {
    const a = mulberry32(12345);
    const b = mulberry32(12345);
    const seqA = Array.from({ length: 5 }, () => a());
    const seqB = Array.from({ length: 5 }, () => b());
    expect(seqA).toEqual(seqB);
  });

  it('produces different sequences for different seeds', () => {
    const a = mulberry32(1);
    const b = mulberry32(2);
    const seqA = Array.from({ length: 5 }, () => a());
    const seqB = Array.from({ length: 5 }, () => b());
    expect(seqA).not.toEqual(seqB);
  });

  it('returns values in [0, 1)', () => {
    const rng = mulberry32(99);
    for (let i = 0; i < 1000; i++) {
      const v = rng();
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });

  it('replays identically after re-seeding (reset semantics)', () => {
    const rng1 = mulberry32(7);
    const first = Array.from({ length: 10 }, () => rng1());
    const rng2 = mulberry32(7); // simulate a reset
    const replay = Array.from({ length: 10 }, () => rng2());
    expect(replay).toEqual(first);
  });
});

describe('randomInt', () => {
  it('stays within the inclusive range', () => {
    const rng = mulberry32(42);
    for (let i = 0; i < 1000; i++) {
      const n = randomInt(rng, 1, 6);
      expect(n).toBeGreaterThanOrEqual(1);
      expect(n).toBeLessThanOrEqual(6);
      expect(Number.isInteger(n)).toBe(true);
    }
  });

  it('can reach both endpoints of the range', () => {
    const rng = mulberry32(3);
    const seen = new Set<number>();
    for (let i = 0; i < 2000; i++) seen.add(randomInt(rng, 0, 1));
    expect(seen.has(0)).toBe(true);
    expect(seen.has(1)).toBe(true);
  });

  it('is deterministic for a given seed', () => {
    const a = mulberry32(555);
    const b = mulberry32(555);
    const drawsA = Array.from({ length: 20 }, () => randomInt(a, 1, 100));
    const drawsB = Array.from({ length: 20 }, () => randomInt(b, 1, 100));
    expect(drawsA).toEqual(drawsB);
  });
});
