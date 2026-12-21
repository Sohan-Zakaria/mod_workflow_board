import test from 'node:test';
import assert from 'node:assert/strict';
import {createId,resetIdCounter} from '../js/utils/id.js';
test('unique',()=>{resetIdCounter();const s=new Set(Array.from({length:500},()=>createId()));assert.equal(s.size,500);});
test('prefix',()=>{assert.match(createId('card'),/^card_/);assert.match(createId(' Board Card '),/^board-card_/);});
