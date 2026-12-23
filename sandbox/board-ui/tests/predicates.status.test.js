import test from 'node:test';
import assert from 'node:assert/strict';
import {isStatus,combine} from '../js/filters/predicates.js';
test('status',()=>{assert.equal(isStatus('done')({status:'done'}),true);assert.equal(isStatus('')({status:'todo'}),true);});
test('combine',()=>assert.equal(combine(isStatus('done'),c=>c.assignee==='sam')({status:'done',assignee:'sam'}),true));
