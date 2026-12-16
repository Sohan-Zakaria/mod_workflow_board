import test from 'node:test';
import assert from 'node:assert/strict';
import {Toolbar} from '../js/components/Toolbar.js';
test('toolbar',()=>{assert.match(Toolbar({status:'done',term:'board'}),/value="done" selected/);assert.match(Toolbar(),/All statuses/);});
