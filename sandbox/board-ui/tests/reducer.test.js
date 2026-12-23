import test from 'node:test';
import assert from 'node:assert/strict';
import {reducer,initialState} from '../js/store/reducer.js';
import {MOVE_CARD,SET_FILTERS} from '../js/store/types.js';
const s={...initialState,cards:[{id:'a',columnId:'todo'}]};
test('move',()=>assert.equal(reducer(s,{type:MOVE_CARD,payload:{id:'a',toColumn:'done'}}).cards[0].columnId,'done'));
test('filters',()=>assert.equal(reducer(s,{type:SET_FILTERS,payload:{status:'todo'}}).filters.status,'todo'));
