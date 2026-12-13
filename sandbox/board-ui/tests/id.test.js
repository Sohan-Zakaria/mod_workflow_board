import test from 'node:test';
import assert from 'node:assert/strict';
import { createId, resetIdCounter } from '../js/utils/id.js';

test('createId is unique across calls', () => {
  resetIdCounter();
  const ids = new Set(Array.from({ length: 500 }, () => createId()));
  assert.equal(ids.size, 500);
});

test('createId keeps the requested prefix', () => {
  assert.match(createId('card'), /^card_/);
  assert.match(createId('column'), /^column_/);
});

test('createId sanitises a messy prefix', () => {
  assert.match(createId('  Board Card  '), /^board-card_/);
});
