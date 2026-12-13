let counter = 0;

/**
 * Normalise a caller supplied id prefix.
 * @param {string} prefix
 * @returns {string}
 */
function normalisePrefix(prefix) {
  const value = String(prefix ?? '').trim().toLowerCase();
  return value === '' ? 'id' : value.replace(/[^a-z0-9_-]/g, '-');
}

/**
 * Create a collision-resistant id for client-side entities.
 * @param {string} [prefix]
 * @returns {string}
 */
export function createId(prefix = 'card') {
  counter += 1;
  const stamp = Date.now().toString(36);
  const random = Math.random().toString(36).slice(2, 7);
  return `${normalisePrefix(prefix)}_${stamp}_${counter.toString(36)}_${random}`;
}

export function resetIdCounter() {
  counter = 0;
}
