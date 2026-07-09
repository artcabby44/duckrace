/**
 * Cryptographically secure random utilities using crypto.getRandomValues()
 */

/** Returns a float in [0, 1) using crypto.getRandomValues */
export function cryptoRandom(): number {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] / (0xFFFFFFFF + 1);
}

/** Returns an integer in [min, max] inclusive */
export function cryptoRandomInt(min: number, max: number): number {
  return Math.floor(cryptoRandom() * (max - min + 1)) + min;
}

/** Returns a float in [min, max) */
export function cryptoRandomFloat(min: number, max: number): number {
  return cryptoRandom() * (max - min) + min;
}

/** Shuffles an array in place using Fisher-Yates with crypto random */
export function shuffleArray<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = cryptoRandomInt(0, i);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Picks a random item from an array */
export function pickRandom<T>(arr: T[]): T {
  return arr[cryptoRandomInt(0, arr.length - 1)];
}

/** Select winner index using crypto random */
export function selectWinner(count: number): number {
  return cryptoRandomInt(0, count - 1);
}
