import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveShortcut } from '../js/app/shortcuts.js';

test('slash focuses search outside inputs', () => {
  assert.deepEqual(resolveShortcut({ key: '/' }), { type: 'focus-search' });
  assert.equal(resolveShortcut({ key: '/', target: { tagName: 'INPUT' } }), null);
});

test('escape clears filters', () => {
  assert.deepEqual(resolveShortcut({ key: 'Escape' }), { type: 'clear-filters' });
});

test('n creates a card unless a modifier is held', () => {
  assert.deepEqual(resolveShortcut({ key: 'n' }), { type: 'new-card' });
  assert.equal(resolveShortcut({ key: 'n', metaKey: true }), null);
});
