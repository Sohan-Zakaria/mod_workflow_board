import test from 'node:test';
import assert from 'node:assert/strict';
import { throughputByWeek, throughputSeries } from '../js/analytics/throughput.js';

const cards = [
  { completedAt: '2026-12-01T10:00:00Z' },
  { completedAt: '2026-12-02T10:00:00Z' },
  { completedAt: '2026-12-08T10:00:00Z' },
  { completedAt: null },
];

test('throughputByWeek groups completions by Monday', () => {
  const buckets = throughputByWeek(cards);
  assert.equal(buckets.get('2026-11-30'), 2);
  assert.equal(buckets.get('2026-12-07'), 1);
  assert.equal(buckets.size, 2);
});

test('throughputSeries is sorted by week', () => {
  assert.deepEqual(throughputSeries(cards), [
    { week: '2026-11-30', completed: 2 },
    { week: '2026-12-07', completed: 1 },
  ]);
});
