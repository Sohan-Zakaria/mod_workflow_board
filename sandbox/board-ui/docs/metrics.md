# Metric definitions

- **Cycle time** – UTC days between `startedAt` and `completedAt`; cards missing either timestamp are ignored.
- **Throughput** – number of completions per ISO week (Monday start, UTC).
- **WIP** – cards currently `in-progress`.
- **Aged WIP** – WIP cards at or above the age threshold (default 5 days), oldest first.
