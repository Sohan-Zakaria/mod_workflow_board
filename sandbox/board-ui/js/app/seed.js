/**
 * Demo data for the static shell.
 * @returns {{ columns: object[], cards: object[] }}
 */
export function seedState() {
  return {
    columns: [
      { id: 'todo', title: 'To do' },
      { id: 'in-progress', title: 'In progress' },
      { id: 'done', title: 'Done' },
    ],
    cards: [
      {
        id: 'card-1',
        columnId: 'todo',
        title: 'Audit toolbar keyboard order',
        status: 'todo',
        assignee: 'sam',
        labels: ['a11y'],
        createdAt: '2026-12-10T09:00:00Z',
      },
      {
        id: 'card-2',
        columnId: 'in-progress',
        title: 'Wire optimistic transitions',
        status: 'in-progress',
        assignee: 'kim',
        labels: ['ui', 'state'],
        createdAt: '2026-12-08T09:00:00Z',
        startedAt: '2026-12-09T09:00:00Z',
      },
      {
        id: 'card-3',
        columnId: 'done',
        title: 'Add filter predicates',
        status: 'done',
        assignee: 'sam',
        labels: ['filters'],
        createdAt: '2026-12-03T09:00:00Z',
        startedAt: '2026-12-04T09:00:00Z',
        completedAt: '2026-12-07T09:00:00Z',
      },
    ],
  };
}
