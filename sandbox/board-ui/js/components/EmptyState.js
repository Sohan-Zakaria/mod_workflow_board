import { el } from './el.js';

/**
 * @param {{ message?: string }} props
 * @returns {string}
 */
export function EmptyState({ message = 'No cards match the current filters.' } = {}) {
  return el('p', { class: 'wb-empty' }, message);
}
