import { el } from './el.js';

const LABELS = {
  todo: 'To do',
  'in-progress': 'In progress',
  done: 'Done',
};

/**
 * @param {{ status?: string }} props
 * @returns {string}
 */
export function Badge({ status = 'todo' } = {}) {
  return el(
    'span',
    { class: `wb-badge wb-badge--${status}`, 'data-status': status },
    LABELS[status] ?? status,
  );
}
