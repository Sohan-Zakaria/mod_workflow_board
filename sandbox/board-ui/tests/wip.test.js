import test from 'node:test';
import assert from 'node:assert/strict';
import { agedWip, wipCards } from '../js/analytics/wip.js';

const cards = [
  { id: 'a', status: 'in-progress', startedAt: '2026-12-01T00:00:00Z' },
  { id: 'b', status: 'in-progress', startedAt: '2026-12-12T00:00:00Z' },
  { id: 'c', status: 'done', startedAt: '2026-11-01T00:00:00Z' },
];

test('wipCards keeps only in-progress cards', () => {
  assert.deepEqual(wipCards(cards).map((card) => card.id), ['a', 'b']);
});

test('agedWip filters and sorts by age', () => {
  const result = agedWip(cards, '2026-12-14T00:00:00Z', 5);
  assert.deepEqual(result.map((card) => card.id), ['a']);
  assert.equal(result[0].age, 13);
});
