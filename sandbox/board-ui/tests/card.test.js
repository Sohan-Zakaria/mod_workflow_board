import test from 'node:test';
import assert from 'node:assert/strict';
import {Card} from '../js/components/Card.js';
test('card',()=>{const h=Card({id:'c1',title:'Fix login',status:'done',assignee:'sam'});assert.match(h,/data-id="c1"/);assert.match(h,/Fix login/);assert.match(h,/wb-badge--done/);});
