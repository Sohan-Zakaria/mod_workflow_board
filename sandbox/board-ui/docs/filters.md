# Filter grammar

A toolbar state is `{ status, assignee, labels, term }`.

- `status` – exact match; empty string disables the predicate.
- `assignee` – exact match; empty string disables the predicate.
- `labels` – every requested label must be present; missing labels are treated as empty.
- `term` – accent-insensitive, multi-word search across title, description and labels.

Predicates compose with `combine(...)` and short-circuit on the first `false`.
