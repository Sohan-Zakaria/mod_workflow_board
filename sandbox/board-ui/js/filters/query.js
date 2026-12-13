import { combine, isAssignee, isLabel, isStatus } from './predicates.js';
import { matches } from './search.js';

/**
 * Build a single predicate from toolbar state.
 * @param {{ status?: string, assignee?: string, labels?: string[], term?: string }} [state]
 * @returns {(card: object) => boolean}
 */
export function buildPredicate(state = {}) {
  return combine(
    isStatus(state.status),
    isAssignee(state.assignee),
    isLabel(state.labels),
    (card) => matches(card, state.term),
  );
}

/**
 * Filter cards with a toolbar state.
 * @param {object[]} cards
 * @param {object} [state]
 * @returns {object[]}
 */
export function applyQuery(cards, state) {
  return cards.filter(buildPredicate(state));
}
