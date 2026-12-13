# Board UI Sandbox

A self-contained front-end spike for the workflow board module. It explores
filtering, string-based component rendering and lightweight analytics without
touching the production Joomla assets.

## Layout

- `js/utils` – small primitives (ids, dates, arrays, escaping)
- `js/filters` – toolbar predicates and search
- `js/store` – observable store, reducer and optimistic transitions
- `js/components` – string renderers for cards, columns and toolbar
- `js/analytics` – cycle time, throughput and WIP reports
- `tests` – `node:test` coverage for the pure modules

Run `npm test` inside this folder.
