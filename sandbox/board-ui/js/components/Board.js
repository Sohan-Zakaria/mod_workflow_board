import { Column } from './Column.js';
import { el } from './el.js';

/**
 * @param {{ columns: object[], cards: object[] }} state
 * @returns {string}
 */
export function Board(state) {
  const columns = state.columns
    .map((column) => Column(column, state.cards.filter((card) => card.columnId === column.id)))
    .join('');
  return el('div', { class: 'wb-board', role: 'list' }, columns);
}
