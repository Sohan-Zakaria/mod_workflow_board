import { weekKey } from '../utils/dates.js';

/**
 * Count completions per ISO week.
 * @param {object[]} cards
 * @returns {Map<string, number>}
 */
export function throughputByWeek(cards) {
  const buckets = new Map();
  for (const card of cards) {
    if (!card.completedAt) continue;
    const key = weekKey(card.completedAt);
    buckets.set(key, (buckets.get(key) ?? 0) + 1);
  }
  return buckets;
}

/**
 * Ordered throughput series for charting.
 * @param {object[]} cards
 * @returns {{ week: string, completed: number }[]}
 */
export function throughputSeries(cards) {
  return [...throughputByWeek(cards).entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([week, completed]) => ({ week, completed }));
}
