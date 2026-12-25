import test from 'node:test';
import assert from 'node:assert/strict';
import {applyQuery} from '../js/filters/query.js';
const c=[{id:'a',title:'Fix login',status:'todo',assignee:'sam',labels:['bug']},{id:'b',title:'Ship board',status:'done',assignee:'sam',labels:['ui']}];
test('query',()=>assert.deepEqual(applyQuery(c,{assignee:'sam',labels:['ui'],term:'board'}).map(x=>x.id),['b']));
test('empty',()=>assert.equal(applyQuery(c,{}).length,2));
