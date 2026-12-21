import test from 'node:test';
import assert from 'node:assert/strict';
import {Column} from '../js/components/Column.js';
test('empty',()=>assert.match(Column({id:'todo',title:'To do'},[]),/wb-empty/));
test('cards',()=>assert.equal((Column({id:'done',title:'Done'},[{id:'a',title:'A',status:'done'}]).match(/class="wb-card"/g)??[]).length,1));
test('badge',()=>assert.match(Column({id:'done',title:'Done'},[]),/wb-badge--done/));
