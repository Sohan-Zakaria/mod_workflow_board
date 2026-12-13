import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSummary } from '../js/analytics/summary.js';

const cards = [
  { status: 'done', completedAt: '2026-12-01T00:00:00Z', startedAt: '2026-11-29T00:00:00Z' },
  { status: 'in-progress', startedAt: '2026-12-10T00:00:00Z' },
  { status: 'todo' },
];

test('buildSummary aggregates counts and metrics', () => {
  const summary = buildSummary(cards);
  assert.equal(summary.total, 3);
  assert.equal(summary.done, 1);
  assert.equal(summary.wip, 1);
  assert.equal(summary.averageCycleTime, 2);
  assert.equal(summary.throughput.get('2026-11-30'), 1);
});
