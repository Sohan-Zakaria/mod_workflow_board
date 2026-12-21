import test from 'node:test';
import assert from 'node:assert/strict';
import {matches,normalize} from '../js/filters/search.js';
const c={title:'Réparer le tableau',description:'glisser-déposer',labels:['bug']};
test('normalize',()=>assert.equal(normalize(' Réparer '),'reparer'));
test('matches',()=>{assert.equal(matches(c,'reparer glisser'),true);assert.equal(matches(c,'docs'),false);assert.equal(matches(c,' '),true);});
