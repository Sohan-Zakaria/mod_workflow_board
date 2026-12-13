import { averageCycleTime } from './cycle-time.js';
import { throughputByWeek } from './throughput.js';
import { wipCards } from './wip.js';

/**
 * Memoise a single-argument selector by reference.
 * @template A, R
 * @param {(arg: A) => R} selector
 * @returns {(arg: A) => R}
 */
export function memoizeOne(selector) {
  let lastArg;
  let lastResult;
  let called = false;
  return (arg) => {
    if (called && arg === lastArg) return lastResult;
    lastArg = arg;
    lastResult = selector(arg);
    called = true;
    return lastResult;
  };
}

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

export const selectSummary = memoizeOne(buildSummary);
