import test from 'node:test';
import assert from 'node:assert/strict';
import { optimisticTransition } from '../js/store/actions.js';
import { createStore } from '../js/store/store.js';
import { initialState, reducer } from '../js/store/reducer.js';

function makeStore() {
  return createStore(
    { ...initialState, cards: [{ id: 'a', columnId: 'todo' }] },
    reducer,
  );
}

test('successful transition keeps the move', async () => {
  const store = makeStore();
  const ok = await optimisticTransition(store, 'a', 'done', async () => {});
  assert.equal(ok, true);
  assert.equal(store.getState().cards[0].columnId, 'done');
});

test('failed transition restores the snapshot', async () => {
  const store = makeStore();
  const ok = await optimisticTransition(store, 'a', 'done', async () => {
    throw new Error('network down');
  });
  assert.equal(ok, false);
  assert.equal(store.getState().cards[0].columnId, 'todo');
});
