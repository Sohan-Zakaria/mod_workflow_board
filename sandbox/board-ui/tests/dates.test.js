import test from 'node:test';
import assert from 'node:assert/strict';
import { dayKey, daysBetween, weekKey } from '../js/utils/dates.js';

test('dayKey uses the UTC day', () => {
  assert.equal(dayKey('2026-12-14T23:59:59Z'), '2026-12-14');
  assert.equal(dayKey('2026-12-15T00:00:00Z'), '2026-12-15');
});

test('daysBetween is signed and ignores time of day', () => {
  assert.equal(daysBetween('2026-12-01T23:00:00Z', '2026-12-02T01:00:00Z'), 1);
  assert.equal(daysBetween('2026-12-02T01:00:00Z', '2026-12-01T23:00:00Z'), -1);
});

test('weekKey snaps to Monday', () => {
  assert.equal(weekKey('2026-12-14T12:00:00Z'), '2026-12-14');
  assert.equal(weekKey('2026-12-20T12:00:00Z'), '2026-12-14');
});
