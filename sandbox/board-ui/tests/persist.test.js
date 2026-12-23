import test from 'node:test';
import assert from 'node:assert/strict';
import {saveFilters,loadFilters} from '../js/store/persist.js';
const mem=()=>{const m=new Map();return{getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v))};};
test('roundtrip',()=>{const s=mem();saveFilters(s,{status:'done'});assert.deepEqual(loadFilters(s),{status:'done'});});
test('corrupt',()=>{const s=mem();s.setItem('board.filters','{bad');assert.deepEqual(loadFilters(s),{});});
