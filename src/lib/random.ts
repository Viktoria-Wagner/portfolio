/**
 * Small seeded PRNG (mulberry32). Demos use it so their "random" runs are
 * reproducible – in tests and between React re-renders.
 *
 * @param seed any integer
 * @returns a function yielding numbers in [0, 1)
 */
export function seededRandom(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
