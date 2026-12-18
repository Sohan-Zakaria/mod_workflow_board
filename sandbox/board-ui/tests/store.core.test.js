import test from 'node:test';
import assert from 'node:assert/strict';
import {createStore} from '../js/store/store.js';
const r=(s,a)=>a.type==='inc'?{n:s.n+1}:s;
test('dispatch',()=>{const st=createStore({n:0},r);st.dispatch({type:'inc'});assert.equal(st.getState().n,1);});
test('subscribe',()=>{const st=createStore({n:0},r);const seen=[];const u=st.subscribe(s=>seen.push(s.n));st.dispatch({type:'inc'});u();st.dispatch({type:'inc'});assert.deepEqual(seen,[1]);});
