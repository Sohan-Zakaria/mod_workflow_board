import test from 'node:test';
import assert from 'node:assert/strict';
import { averageCycleTime, cycleTimeDays, median } from '../js/analytics/cycle-time.js';

test('cycleTimeDays measures whole days', () => {
  assert.equal(
    cycleTimeDays({ startedAt: '2026-12-01T08:00:00Z', completedAt: '2026-12-04T18:00:00Z' }),
    3,
  );
});

test('cycleTimeDays ignores incomplete cards', () => {
  assert.equal(cycleTimeDays({ startedAt: '2026-12-01T08:00:00Z' }), null);
  assert.equal(cycleTimeDays({}), null);
});

test('median handles odd and even samples', () => {
  assert.equal(median([3, 1, 2]), 2);
  assert.equal(median([1, 2, 3, 4]), 2.5);
  assert.equal(median([]), 0);
});

test('averageCycleTime skips incomplete cards', () => {
  const cards = [
    { startedAt: '2026-12-01T00:00:00Z', completedAt: '2026-12-03T00:00:00Z' },
    { startedAt: '2026-12-01T00:00:00Z', completedAt: '2026-12-06T00:00:00Z' },
    { startedAt: '2026-12-01T00:00:00Z' },
  ];
  assert.equal(averageCycleTime(cards), 3.5);
});
