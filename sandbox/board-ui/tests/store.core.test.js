import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../js/store/store.js';

const reducer = (state, action) => (action.type === 'inc' ? { count: state.count + 1 } : state);

test('dispatch updates state', () => {
  const store = createStore({ count: 0 }, reducer);
  store.dispatch({ type: 'inc' });
  assert.equal(store.getState().count, 1);
});

test('subscribers receive state and action', () => {
  const store = createStore({ count: 0 }, reducer);
  const seen = [];
  const unsubscribe = store.subscribe((state, action) => seen.push([state.count, action.type]));
  store.dispatch({ type: 'inc' });
  unsubscribe();
  store.dispatch({ type: 'inc' });
  assert.deepEqual(seen, [[1, 'inc']]);
});
