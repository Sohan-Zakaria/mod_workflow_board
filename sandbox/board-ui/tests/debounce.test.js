import test from 'node:test';
import assert from 'node:assert/strict';
import {debounce} from '../js/utils/debounce.js';
test('cancel',()=>{let n=0;const d=debounce(()=>n++,20);d();d.cancel();assert.equal(n,0);});
test('returns cancel',()=>assert.equal(typeof debounce(()=>{}).cancel,'function'));
