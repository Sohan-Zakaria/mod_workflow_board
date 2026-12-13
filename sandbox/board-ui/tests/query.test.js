import test from 'node:test';
import assert from 'node:assert/strict';
import { applyQuery, buildPredicate } from '../js/filters/query.js';

const cards = [
  { id: 'a', title: 'Fix login', status: 'todo', assignee: 'sam', labels: ['bug'] },
  { id: 'b', title: 'Polish board', status: 'in-progress', assignee: 'kim', labels: ['ui'] },
  { id: 'c', title: 'Ship board', status: 'done', assignee: 'sam', labels: ['ui', 'bug'] },
];

test('applyQuery combines status, assignee, labels and term', () => {
  const result = applyQuery(cards, {
    status: 'done',
    assignee: 'sam',
    labels: ['ui'],
    term: 'board',
  });
  assert.deepEqual(result.map((card) => card.id), ['c']);
});

test('applyQuery with empty state returns everything', () => {
  assert.equal(applyQuery(cards, {}).length, 3);
});

test('buildPredicate is reusable', () => {
  const predicate = buildPredicate({ labels: ['bug'] });
  assert.deepEqual(cards.filter(predicate).map((card) => card.id), ['a', 'c']);
});
