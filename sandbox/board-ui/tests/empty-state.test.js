import test from 'node:test';
import assert from 'node:assert/strict';
import { EmptyState } from '../js/components/EmptyState.js';

test('EmptyState renders the default copy', () => {
  assert.equal(EmptyState(), '<p class="wb-empty">No cards match the current filters.</p>');
});

test('EmptyState accepts custom copy', () => {
  assert.match(EmptyState({ message: 'Nothing here' }), /Nothing here/);
});
