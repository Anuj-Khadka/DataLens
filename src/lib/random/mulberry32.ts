/**
 * mulberry32 — a small, fast, seedable PRNG.
 *
 * Returns a generator function producing numbers in [0, 1). The same seed
 * always yields the same sequence, which is what lets modules replay a
 * simulation identically after a reset.
 *
 * @param seed any 32-bit-coercible integer
 * @returns a function that returns the next value in [0, 1)
 */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function next(): number {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Draw a uniform integer in the inclusive range [min, max] from a generator.
 * Useful for seeded dice/coin-style draws without re-deriving the math.
 */
export function randomInt(rng: () => number, min: number, max: number): number {
  return min + Math.floor(rng() * (max - min + 1));
}
