import test from 'node:test';
import assert from 'node:assert/strict';
import { attr, classNames, escapeHtml } from '../js/utils/dom.js';

test('escapeHtml escapes the dangerous five', () => {
  assert.equal(
    escapeHtml(`<img src="x" onerror='alert(1)'>`),
    '&lt;img src=&quot;x&quot; onerror=&#39;alert(1)&#39;&gt;',
  );
});

test('escapeHtml stringifies nullish input', () => {
  assert.equal(escapeHtml(null), '');
  assert.equal(escapeHtml(undefined), '');
  assert.equal(escapeHtml(0), '0');
});

test('classNames drops falsy fragments', () => {
  assert.equal(classNames('wb-card', false, '', 'is-active', null), 'wb-card is-active');
});

test('attr escapes quotes', () => {
  assert.equal(attr('a"b'), 'a&quot;b');
});
