/**
 * Strip accents, lowercase and trim a search term.
 * @param {unknown} value
 * @returns {string}
 */
export function normalize(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Match a card against a multi-word, accent-insensitive term.
 * @param {object} card
 * @param {string} term
 * @returns {boolean}
 */
export function matches(card, term) {
  const needle = normalize(term);
  if (needle === '') return true;
  const haystack = normalize(
    [card.title, card.description, ...(Array.isArray(card.labels) ? card.labels : [])].join(' '),
  );
  return needle.split(/\s+/).every((part) => haystack.includes(part));
}
