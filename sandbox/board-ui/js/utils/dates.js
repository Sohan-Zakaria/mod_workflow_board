const DAY_MS = 86_400_000;

/**
 * ISO date key for the UTC day containing `value`.
 * @param {string|number|Date} value
 * @returns {string}
 */
export function dayKey(value) {
  return new Date(value).toISOString().slice(0, 10);
}

/**
 * Whole UTC days between two dates, signed from `a` to `b`.
 * @param {string|number|Date} a
 * @param {string|number|Date} b
 * @returns {number}
 */
export function daysBetween(a, b) {
  const start = Date.parse(`${dayKey(a)}T00:00:00.000Z`);
  const end = Date.parse(`${dayKey(b)}T00:00:00.000Z`);
  return Math.round((end - start) / DAY_MS);
}

/**
 * Start (Monday) of the ISO week containing `value`.
 * @param {string|number|Date} value
 * @returns {string}
 */
export function weekKey(value) {
  const date = new Date(value);
  const offset = (date.getUTCDay() + 6) % 7;
  date.setUTCDate(date.getUTCDate() - offset);
  return date.toISOString().slice(0, 10);
}
