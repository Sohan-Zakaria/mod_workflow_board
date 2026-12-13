const ESCAPES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/**
 * Escape a value for safe interpolation into HTML.
 * @param {unknown} value
 * @returns {string}
 */
export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ESCAPES[char]);
}

/**
 * Join class fragments, dropping falsy values.
 * @param {...unknown} parts
 * @returns {string}
 */
export function classNames(...parts) {
  return parts.filter(Boolean).join(' ');
}

/**
 * Serialise an attribute value for inline HTML.
 * @param {unknown} value
 * @returns {string}
 */
export function attr(value) {
  return escapeHtml(value);
}
