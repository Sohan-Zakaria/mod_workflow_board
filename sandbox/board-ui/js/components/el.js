import { escapeHtml } from '../utils/dom.js';

const VOID_TAGS = new Set(['input', 'img', 'br', 'hr', 'meta', 'link']);

/**
 * Render an element as an HTML string.
 * @param {string} tag
 * @param {Record<string, unknown>} [attributes]
 * @param {string} [children]
 * @returns {string}
 */
export function el(tag, attributes = {}, children = '') {
  const attrs = Object.entries(attributes)
    .filter(([, value]) => value !== null && value !== undefined && value !== false)
    .map(([name, value]) => (value === true ? ` ${name}` : ` ${name}="${escapeHtml(value)}"`))
    .join('');
  return VOID_TAGS.has(tag)
    ? `<${tag}${attrs}>`
    : `<${tag}${attrs}>${children}</${tag}>`;
}
