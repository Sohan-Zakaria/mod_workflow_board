import { daysBetween } from '../utils/dates.js';

/**
 * @param {object[]} cards
 * @returns {object[]}
 */
export function wipCards(cards) {
  return cards.filter((card) => card.status === 'in-progress');
}

/**
 * WIP cards at or above the age threshold, oldest first.
 * @param {object[]} cards
 * @param {string|number|Date} now
 * @param {number} [threshold]
 * @returns {(object & { age: number })[]}
 */
export function agedWip(cards, now, threshold = 5) {
  return wipCards(cards)
    .map((card) => ({
      ...card,
      age: daysBetween(card.startedAt ?? card.createdAt ?? now, now),
    }))
    .filter((card) => card.age >= threshold)
    .sort((a, b) => b.age - a.age);
}
