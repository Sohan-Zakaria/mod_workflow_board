import test from 'node:test';
import assert from 'node:assert/strict';
import { memoizeOne, selectSummary } from '../js/analytics/summary.js';

const cards = [
  { status: 'done', completedAt: '2026-12-01T00:00:00Z', startedAt: '2026-11-29T00:00:00Z' },
  { status: 'in-progress', startedAt: '2026-12-10T00:00:00Z' },
];

test('memoizeOne returns the cached result for the same reference', () => {
  let calls = 0;
  const selector = memoizeOne((value) => {
    calls += 1;
    return value.length;
  });
  assert.equal(selector(cards), 2);
  assert.equal(selector(cards), 2);
  assert.equal(calls, 1);
});

test('selectSummary invalidates on a new array', () => {
  assert.equal(selectSummary(cards), selectSummary(cards));
  const next = [...cards, { status: 'todo' }];
  assert.equal(selectSummary(next).total, 3);
});
