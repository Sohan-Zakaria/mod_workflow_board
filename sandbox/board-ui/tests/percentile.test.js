import test from 'node:test';
import assert from 'node:assert/strict';
import {percentile} from '../js/analytics/percentile.js';
test('p50',()=>assert.equal(percentile([1,2,3,4],50),2));
test('p95',()=>assert.equal(percentile([1,2,3,4],95),4));
test('empty',()=>assert.equal(percentile([],50),0));
