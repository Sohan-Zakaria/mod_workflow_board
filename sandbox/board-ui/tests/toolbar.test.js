import test from 'node:test';
import assert from 'node:assert/strict';
import { Toolbar } from '../js/components/Toolbar.js';

test('Toolbar marks the active status option', () => {
  const html = Toolbar({ status: 'done', term: 'board' });
  assert.match(html, /<option value="done" selected>done<\/option>/);
  assert.match(html, /value="board"/);
});

test('Toolbar defaults to all statuses', () => {
  const html = Toolbar();
  assert.match(html, /<option value="" selected>All statuses<\/option>/);
});
