import test from 'node:test';
import assert from 'node:assert/strict';
import { groupBy, sumBy, uniqueBy } from '../js/utils/arrays.js';

const cards = [
  { id: 'a', column: 'todo', points: 2 },
  { id: 'b', column: 'done', points: 3 },
  { id: 'c', column: 'todo', points: 5 },
];

test('groupBy keeps insertion order', () => {
  const groups = groupBy(cards, (card) => card.column);
  assert.deepEqual([...groups.keys()], ['todo', 'done']);
  assert.deepEqual(groups.get('todo').map((card) => card.id), ['a', 'c']);
});

test('sumBy ignores non-finite values', () => {
  assert.equal(sumBy(cards, (card) => card.points), 10);
  assert.equal(sumBy(cards, () => Number.NaN), 0);
});

test('uniqueBy keeps the first match', () => {
  const result = uniqueBy([...cards, { id: 'd', column: 'todo', points: 1 }], (card) => card.column);
  assert.deepEqual(result.map((card) => card.id), ['a', 'b']);
});
