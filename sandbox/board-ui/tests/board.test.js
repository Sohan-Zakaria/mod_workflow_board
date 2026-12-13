import test from 'node:test';
import assert from 'node:assert/strict';
import { Board } from '../js/components/Board.js';

test('Board keeps column order and distributes cards', () => {
  const html = Board({
    columns: [
      { id: 'todo', title: 'To do' },
      { id: 'done', title: 'Done' },
    ],
    cards: [
      { id: 'a', title: 'A', columnId: 'done', status: 'done' },
      { id: 'b', title: 'B', columnId: 'todo', status: 'todo' },
    ],
  });
  assert.ok(html.indexOf('data-column="todo"') < html.indexOf('data-column="done"'));
  assert.match(html, /data-id="a"/);
  assert.match(html, /data-id="b"/);
});
