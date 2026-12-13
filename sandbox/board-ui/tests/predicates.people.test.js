import test from 'node:test';
import assert from 'node:assert/strict';
import { isAssignee, isLabel } from '../js/filters/predicates.js';

const card = { assignee: 'sam', labels: ['ui', 'bug'] };

test('isAssignee matches exactly', () => {
  assert.equal(isAssignee('sam')(card), true);
  assert.equal(isAssignee('kim')(card), false);
  assert.equal(isAssignee()(card), true);
});

test('isLabel requires every requested label', () => {
  assert.equal(isLabel(['ui'])(card), true);
  assert.equal(isLabel(['ui', 'bug'])(card), true);
  assert.equal(isLabel(['ui', 'docs'])(card), false);
});

test('isLabel tolerates cards without labels', () => {
  assert.equal(isLabel(['ui'])({ assignee: 'sam' }), false);
  assert.equal(isLabel()({ assignee: 'sam' }), true);
});
