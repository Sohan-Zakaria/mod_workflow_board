import { el } from './el.js';

/**
 * @param {object} filters
 * @returns {string}
 */
export function Toolbar(filters = {}) {
  const status = ['', 'todo', 'in-progress', 'done']
    .map((value) => {
      const selected = (filters.status ?? '') === value ? ' selected' : '';
      const label = value === '' ? 'All statuses' : value;
      return `<option value="${value}"${selected}>${label}</option>`;
    })
    .join('');

  return el(
    'form',
    { class: 'wb-toolbar', 'data-filters': 'true' },
    [
      el('input', {
        type: 'search',
        name: 'term',
        placeholder: 'Search cards…',
        value: filters.term ?? '',
        'aria-label': 'Search cards',
      }),
      el('select', { name: 'status', 'aria-label': 'Filter by status' }, status),
      el('input', {
        type: 'text',
        name: 'assignee',
        placeholder: 'Assignee',
        value: filters.assignee ?? '',
        'aria-label': 'Filter by assignee',
      }),
    ].join(''),
  );
}
