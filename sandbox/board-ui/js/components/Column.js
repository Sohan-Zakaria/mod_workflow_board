import { el } from './el.js';
import { Card } from './Card.js';
import { EmptyState } from './EmptyState.js';

/**
 * @param {{ id: string, title: string }} column
 * @param {object[]} cards
 * @returns {string}
 */
export function Column(column, cards = []) {
  const body = cards.length ? cards.map(Card).join('') : EmptyState();
  const count = el('span', { class: 'wb-column__count' }, String(cards.length));
  return el(
    'section',
    { class: 'wb-column', 'data-column': column.id },
    `${el(
      'header',
      { class: 'wb-column__header' },
      `${el('h2', {}, column.title)}${count}`,
    )}${el('div', { class: 'wb-column__body' }, body)}`,
  );
}
