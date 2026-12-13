/**
 * Predicate for an exact status match.
 * @param {string} [status]
 * @returns {(card: object) => boolean}
 */
export function isStatus(status) {
  return (card) => !status || card.status === status;
}

/**
 * Predicate for an exact assignee match.
 * @param {string} [assignee]
 * @returns {(card: object) => boolean}
 */
export function isAssignee(assignee) {
  return (card) => !assignee || card.assignee === assignee;
}

/**
 * Predicate requiring every requested label to be present.
 * Cards without labels are treated as having an empty list.
 * @param {string[]} [labels]
 * @returns {(card: object) => boolean}
 */
export function isLabel(labels = []) {
  const requested = labels.filter(Boolean);
  return (card) => {
    if (requested.length === 0) return true;
    const own = Array.isArray(card.labels) ? card.labels : [];
    return requested.every((label) => own.includes(label));
  };
}

/**
 * Combine predicates with logical AND.
 * @param {...((card: object) => boolean)} predicates
 * @returns {(card: object) => boolean}
 */
export function combine(...predicates) {
  return (card) => predicates.every((predicate) => predicate(card));
}
