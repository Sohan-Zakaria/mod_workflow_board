import test from 'node:test';
import assert from 'node:assert/strict';
import {groupBy,sumBy,uniqueBy} from '../js/utils/arrays.js';
const c=[{id:'a',col:'todo',p:2},{id:'b',col:'done',p:3}];
test('groupBy',()=>assert.deepEqual([...groupBy(c,x=>x.col).keys()],['todo','done']));
test('sumBy',()=>assert.equal(sumBy(c,x=>x.p),5));
test('uniqueBy',()=>assert.equal(uniqueBy(c,x=>x.col).length,2));
