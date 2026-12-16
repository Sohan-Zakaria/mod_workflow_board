import test from 'node:test';
import assert from 'node:assert/strict';
import {isAssignee,hasLabels} from '../js/filters/predicates.js';
const c={assignee:'sam',labels:['ui','bug']};
test('assignee',()=>assert.equal(isAssignee('sam')(c),true));
test('labels',()=>{assert.equal(hasLabels(['ui','bug'])(c),true);assert.equal(hasLabels(['docs'])(c),false);assert.equal(hasLabels(['ui'])({}),false);});
