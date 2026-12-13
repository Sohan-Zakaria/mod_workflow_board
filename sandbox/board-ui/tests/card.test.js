import test from 'node:test';
import assert from 'node:assert/strict';
import { Card } from '../js/components/Card.js';

test('Card renders id, title and status', () => {
  const html = Card({ id: 'c1', title: 'Fix login', status: 'done', assignee: 'sam' });
  assert.match(html, /^<article class="wb-card" data-id="c1"/);
  assert.match(html, /Fix login/);
  assert.match(html, /wb-badge--done/);
  assert.match(html, /sam/);
});
