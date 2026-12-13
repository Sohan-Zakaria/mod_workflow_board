import { MOVE_CARD, REPLACE_STATE, SET_FILTERS } from './types.js';

export const initialState = {
  columns: [],
  cards: [],
  filters: { status: '', assignee: '', labels: [], term: '' },
};

/**
 * @param {typeof initialState} state
 * @param {{ type: string, payload?: any }} action
 * @returns {typeof initialState}
 */
export function reducer(state = initialState, action) {
  switch (action.type) {
    case MOVE_CARD: {
      const { id, toColumn } = action.payload;
      return {
        ...state,
        cards: state.cards.map((card) => (card.id === id ? { ...card, columnId: toColumn } : card)),
      };
    }
    case SET_FILTERS:
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case REPLACE_STATE:
      return action.payload;
    default:
      return state;
  }
}
