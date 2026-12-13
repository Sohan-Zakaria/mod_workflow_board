import { averageCycleTime } from './cycle-time.js';
import { throughputByWeek } from './throughput.js';
import { wipCards } from './wip.js';

/**
 * @param {object[]} cards
 */
export function buildSummary(cards) {
  return {
    total: cards.length,
    done: cards.filter((card) => card.status === 'done').length,
    wip: wipCards(cards).length,
    averageCycleTime: averageCycleTime(cards),
    throughput: throughputByWeek(cards),
  };
}
