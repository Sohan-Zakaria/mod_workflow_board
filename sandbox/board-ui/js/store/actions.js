import { MOVE_CARD } from './types.js';

/**
 * Move a card between columns.
 * @param {string} id
 * @param {string} toColumn
 */
export function moveCard(id, toColumn) {
  return { type: MOVE_CARD, payload: { id, toColumn } };
}

/**
 * Apply a move and wait for the sender.
 * @param {object} store
 * @param {string} id
 * @param {string} toColumn
 * @param {(payload: { id: string, toColumn: string }) => Promise<unknown>} send
 * @returns {Promise<boolean>}
 */
export async function optimisticTransition(store, id, toColumn, send) {
  store.dispatch(moveCard(id, toColumn));
  await send({ id, toColumn });
  return true;
}
