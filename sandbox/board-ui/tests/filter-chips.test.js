import test from 'node:test';
import assert from 'node:assert/strict';
import {FilterChips} from '../js/components/FilterChips.js';
test('renders',()=>{const h=FilterChips([{key:'status',label:'Status: done'}]);assert.match(h,/data-chip="status"/);assert.match(h,/Status: done/);});
test('empty',()=>assert.equal(FilterChips([]),''));
