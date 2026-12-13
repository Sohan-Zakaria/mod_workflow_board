/**
 * Resolve a keyboard event to a board command.
 * @param {{ key: string, metaKey?: boolean, ctrlKey?: boolean, target?: { tagName?: string } }} event
 * @returns {{ type: string } | null}
 */
export function resolveShortcut(event) {
  const tag = event.target?.tagName?.toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return null;
  if (event.key === '/') return { type: 'focus-search' };
  if (event.key === 'Escape') return { type: 'clear-filters' };
  if (event.key.toLowerCase() === 'n' && !event.metaKey && !event.ctrlKey) {
    return { type: 'new-card' };
  }
  return null;
}
