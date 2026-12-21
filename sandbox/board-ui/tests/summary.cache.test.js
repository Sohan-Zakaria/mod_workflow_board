import test from 'node:test';
import assert from 'node:assert/strict';
import {memoizeOne} from '../js/analytics/summary.js';
test('memo',()=>{let n=0;const f=memoizeOne(a=>{n++;return a.length;});const arr=[1,2];assert.equal(f(arr),2);assert.equal(f(arr),2);assert.equal(n,1);});
