import test from 'node:test';
import assert from 'node:assert/strict';
import {Board} from '../js/components/Board.js';
test('board',()=>{const h=Board({columns:[{id:'todo',title:'To do'},{id:'done',title:'Done'}],cards:[{id:'a',title:'A',columnId:'done',status:'done'}]});assert.ok(h.indexOf('todo')<h.indexOf('done'));assert.match(h,/data-id="a"/);});
