/**
 * Predicate for an exact status match.
 * @param {string} [status]
 * @returns {(card: object) => boolean}
 */
export function isStatus(status) {
  return (card) => !status || card.status === status;
}
