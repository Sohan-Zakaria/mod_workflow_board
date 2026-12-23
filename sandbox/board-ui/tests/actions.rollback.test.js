import test from 'node:test';
import assert from 'node:assert/strict';
import {optimisticTransition} from '../js/store/actions.js';
import {createStore} from '../js/store/store.js';
import {initialState,reducer} from '../js/store/reducer.js';
const mk=()=>createStore({...initialState,cards:[{id:'a',columnId:'todo'}]},reducer);
test('ok',async()=>{const s=mk();assert.equal(await optimisticTransition(s,'a','done',async()=>{}),true);assert.equal(s.getState().cards[0].columnId,'done');});
test('rollback',async()=>{const s=mk();assert.equal(await optimisticTransition(s,'a','done',async()=>{throw new Error('x');}),false);assert.equal(s.getState().cards[0].columnId,'todo');});
