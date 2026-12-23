import test from 'node:test';
import assert from 'node:assert/strict';
import {wipCards,agedWip} from '../js/analytics/wip.js';
const c=[{id:'a',status:'in-progress',startedAt:'2026-12-01T00:00:00Z'},{id:'b',status:'done',startedAt:'2026-11-01T00:00:00Z'}];
test('wip',()=>assert.equal(wipCards(c).length,1));
test('aged',()=>assert.equal(agedWip(c,'2026-12-14T00:00:00Z')[0].age,13));
