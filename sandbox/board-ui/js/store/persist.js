const KEY = 'board.filters';

/**
 * Save filter state to a Storage-compatible object.
 * @param {{ setItem(key: string, value: string): void }} storage
 * @param {object} filters
 */
export function saveFilters(storage, filters) {
  storage.setItem(KEY, JSON.stringify(filters));
}

/**
 * Load filter state, falling back to an empty object.
 * @param {{ getItem(key: string): string|null }} storage
 * @returns {object}
 */
export function loadFilters(storage) {
  try {
    const raw = storage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export { KEY as FILTER_STORAGE_KEY };
