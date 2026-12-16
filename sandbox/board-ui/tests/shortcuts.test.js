import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveShortcut} from '../js/app/shortcuts.js';
test('slash',()=>assert.deepEqual(resolveShortcut({key:'/'}),{type:'focus-search'}));
test('input guard',()=>assert.equal(resolveShortcut({key:'/',target:{tagName:'INPUT'}}),null));
test('escape',()=>assert.deepEqual(resolveShortcut({key:'Escape'}),{type:'clear-filters'}));
