# State shape

```js
{
  columns: [{ id, title }],
  cards: [{ id, columnId, title, status, assignee, labels, createdAt, startedAt, completedAt }],
  filters: { status: '', assignee: '', labels: [], term: '' }
}
```

Status values: `todo`, `in-progress`, `done`.

Actions:

- `board/move-card` – `{ id, toColumn }`
- `board/set-filters` – partial filter patch
- `board/replace-state` – full snapshot (used for rollback)
