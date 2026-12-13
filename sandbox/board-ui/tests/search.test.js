import test from 'node:test';
import assert from 'node:assert/strict';
import { matches, normalize } from '../js/filters/search.js';

const card = {
  title: 'Réparer le tableau Kanban',
  description: 'Corriger le glisser-déposer',
  labels: ['ui', 'bug'],
};

test('normalize strips accents and case', () => {
  assert.equal(normalize('  Réparer  '), 'reparer');
});

test('matches finds every word in any field', () => {
  assert.equal(matches(card, 'reparer'), true);
  assert.equal(matches(card, 'kanban glisser'), true);
  assert.equal(matches(card, 'bug'), true);
  assert.equal(matches(card, 'docs'), false);
});

test('matches treats a blank term as a pass', () => {
  assert.equal(matches(card, '   '), true);
});
