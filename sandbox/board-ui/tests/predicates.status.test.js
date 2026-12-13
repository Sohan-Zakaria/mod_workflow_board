import test from 'node:test';
import assert from 'node:assert/strict';
import { combine, isStatus } from '../js/filters/predicates.js';

test('isStatus matches exactly', () => {
  assert.equal(isStatus('done')({ status: 'done' }), true);
  assert.equal(isStatus('done')({ status: 'todo' }), false);
});

test('isStatus with an empty value passes everything', () => {
  assert.equal(isStatus('')({ status: 'todo' }), true);
  assert.equal(isStatus()({ status: 'done' }), true);
});

test('combine requires every predicate', () => {
  const predicate = combine(isStatus('done'), (card) => card.assignee === 'sam');
  assert.equal(predicate({ status: 'done', assignee: 'sam' }), true);
  assert.equal(predicate({ status: 'done', assignee: 'kim' }), false);
});
