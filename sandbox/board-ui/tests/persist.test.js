import test from 'node:test';
import assert from 'node:assert/strict';
import { loadFilters, saveFilters } from '../js/store/persist.js';

function memoryStorage() {
  const data = new Map();
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
  };
}

test('saveFilters round-trips through storage', () => {
  const storage = memoryStorage();
  saveFilters(storage, { status: 'done', labels: ['ui'] });
  assert.deepEqual(loadFilters(storage), { status: 'done', labels: ['ui'] });
});

test('loadFilters tolerates missing or corrupt data', () => {
  const storage = memoryStorage();
  assert.deepEqual(loadFilters(storage), {});
  storage.setItem('board.filters', '{not json');
  assert.deepEqual(loadFilters(storage), {});
});
