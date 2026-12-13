# Scope

Goal: validate a framework-free rendering and analytics layer for the board.

In scope:

- filter predicates driven by toolbar state
- optimistic card moves with rollback
- card/column renderers built from escaped HTML strings
- cycle time, throughput and WIP summaries

Out of scope:

- persistence beyond `sessionStorage`
- real network calls (transitions accept an injected sender)
- production Joomla asset wiring
