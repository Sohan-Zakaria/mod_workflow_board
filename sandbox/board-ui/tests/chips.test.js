import test from 'node:test';
import assert from 'node:assert/strict';
import {activeChips} from '../js/filters/chips.js';
test('chips',()=>{const c=activeChips({status:'done',labels:['ui'],term:'board'});assert.deepEqual(c.map(x=>x.key),['status','label:ui','term']);});
test('empty',()=>assert.equal(activeChips({}).length,0));
