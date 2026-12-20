import test from 'node:test';
import assert from 'node:assert/strict';
import {reducer,initialState} from '../js/store/reducer.js';
import {selectCard} from '../js/store/actions.js';
test('select',()=>{const s=reducer(initialState,selectCard('a'));assert.equal(s.selectedId,'a');});
test('replace',()=>{const s=reducer({...initialState,selectedId:'a'},{type:'board/replace-state',payload:{...initialState,selectedId:null}});assert.equal(s.selectedId,null);});
