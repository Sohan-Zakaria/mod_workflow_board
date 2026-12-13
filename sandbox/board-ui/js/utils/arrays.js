/**
 * Group items by a derived key, preserving insertion order.
 * @template T
 * @param {T[]} items
 * @param {(item: T) => string} keyFn
 * @returns {Map<string, T[]>}
 */
export function groupBy(items, keyFn) {
  const groups = new Map();
  for (const item of items) {
    const key = keyFn(item);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  }
  return groups;
}

/**
 * Sum numeric values derived from items, ignoring non-finite results.
 * @template T
 * @param {T[]} items
 * @param {(item: T) => number} valueFn
 * @returns {number}
 */
export function sumBy(items, valueFn) {
  return items.reduce((total, item) => {
    const value = valueFn(item);
    return Number.isFinite(value) ? total + value : total;
  }, 0);
}

/**
 * Keep the first item for each derived key.
 * @template T
 * @param {T[]} items
 * @param {(item: T) => string} keyFn
 * @returns {T[]}
 */
export function uniqueBy(items, keyFn) {
  const seen = new Set();
  return items.filter((item) => {
    const key = keyFn(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
