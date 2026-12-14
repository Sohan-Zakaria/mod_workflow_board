import test from 'node:test';
import assert from 'node:assert/strict';
import {escapeHtml,classNames} from '../js/utils/dom.js';
test('escapes',()=>assert.equal(escapeHtml('<b>x</b>'),'&lt;b&gt;x&lt;/b&gt;'));
test('classes',()=>assert.equal(classNames('a',false,'b'),'a b'));
