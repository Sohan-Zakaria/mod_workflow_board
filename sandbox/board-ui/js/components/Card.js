import { el } from './el.js';
import { Badge } from './Badge.js';

/**
 * @param {{ id: string, title: string, status?: string, assignee?: string }} card
 * @returns {string}
 */
export function Card(card) {
  const meta = card.assignee
    ? el('span', { class: 'wb-card__assignee' }, card.assignee)
    : '';
  return el(
    'article',
    { class: 'wb-card', 'data-id': card.id, draggable: 'true' },
    `${el('h3', { class: 'wb-card__title' }, card.title)}${meta}${Badge({ status: card.status })}`,
  );
}
