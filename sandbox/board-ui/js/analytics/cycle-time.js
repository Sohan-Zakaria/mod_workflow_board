import { daysBetween } from '../utils/dates.js';

/**
 * @param {object} card
 * @returns {number|null}
 */
export function cycleTimeDays(card) {
  if (!card.startedAt || !card.completedAt) return null;
  const days = daysBetween(card.startedAt, card.completedAt);
  return days < 0 ? null : days;
}

/**
 * @param {number[]} values
 * @returns {number}
 */
export function median(values) {
  const numbers = values.filter((value) => Number.isFinite(value)).sort((a, b) => a - b);
  if (numbers.length === 0) return 0;
  const middle = Math.floor(numbers.length / 2);
  return numbers.length % 2 === 1
    ? numbers[middle]
    : (numbers[middle - 1] + numbers[middle]) / 2;
}

/**
 * @param {object[]} cards
 * @returns {number}
 */
export function averageCycleTime(cards) {
  return median(cards.map(cycleTimeDays).filter((value) => value !== null));
}
