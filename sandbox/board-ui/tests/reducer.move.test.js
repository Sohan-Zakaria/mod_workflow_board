import test from 'node:test';
import assert from 'node:assert/strict';
import { initialState, reducer } from '../js/store/reducer.js';
import { MOVE_CARD, SET_FILTERS } from '../js/store/types.js';

const state = {
  ...initialState,
  cards: [
    { id: 'a', columnId: 'todo' },
    { id: 'b', columnId: 'todo' },
  ],
};

test('move-card updates only the target card', () => {
  const next = reducer(state, { type: MOVE_CARD, payload: { id: 'a', toColumn: 'done' } });
  assert.equal(next.cards[0].columnId, 'done');
  assert.equal(next.cards[1].columnId, 'todo');
  assert.equal(state.cards[0].columnId, 'todo', 'original state is not mutated');
});

test('set-filters merges a partial patch', () => {
  const next = reducer(state, { type: SET_FILTERS, payload: { status: 'todo' } });
  assert.equal(next.filters.status, 'todo');
  assert.deepEqual(next.filters.labels, []);
});
