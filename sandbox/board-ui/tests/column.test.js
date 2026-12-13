import test from 'node:test';
import assert from 'node:assert/strict';
import { Column } from '../js/components/Column.js';

test('Column renders an empty state when there are no cards', () => {
  const html = Column({ id: 'todo', title: 'To do' }, []);
  assert.match(html, /data-column="todo"/);
  assert.match(html, /wb-empty/);
  assert.match(html, /wb-column__count">0</);
});

test('Column renders one card per item', () => {
  const html = Column({ id: 'done', title: 'Done' }, [
    { id: 'a', title: 'A', status: 'done' },
    { id: 'b', title: 'B', status: 'done' },
  ]);
  assert.equal((html.match(/class="wb-card"/g) ?? []).length, 2);
  assert.match(html, /wb-column__count">2</);
});
