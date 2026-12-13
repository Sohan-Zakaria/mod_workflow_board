import test from 'node:test';
import assert from 'node:assert/strict';
import { Card } from '../js/components/Card.js';

test('Card escapes user supplied title and assignee', () => {
  const html = Card({
    id: 'c1',
    title: '<img src=x onerror=alert(1)>',
    assignee: '"><script>alert(1)</script>',
    status: 'todo',
  });
  assert.equal(html.includes('<img'), false);
  assert.equal(html.includes('<script>'), false);
  assert.match(html, /&lt;img src=x onerror=alert\(1\)&gt;/);
});
