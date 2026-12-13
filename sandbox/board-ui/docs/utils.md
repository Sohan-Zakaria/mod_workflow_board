# Utility contracts

- `createId(prefix)` – returns a collision-resistant id; prefixes are trimmed and lowercased.
- `dayKey(value)` – ISO `YYYY-MM-DD` for the UTC day.
- `daysBetween(a, b)` – whole UTC days, signed.
- `groupBy(items, keyFn)` – `Map` of key to items, insertion ordered.
- `sumBy(items, valueFn)` – numeric sum, ignores non-finite values.
- `escapeHtml(value)` – escapes `& < > " '`.
- `classNames(...parts)` – joins truthy class fragments with a space.
