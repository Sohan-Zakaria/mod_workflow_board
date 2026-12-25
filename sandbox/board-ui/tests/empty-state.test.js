import test from 'node:test';
import assert from 'node:assert/strict';
import {EmptyState} from '../js/components/EmptyState.js';
test('default',()=>assert.match(EmptyState(),/No cards/));
test('custom',()=>assert.match(EmptyState({message:'Nothing'}),/Nothing/));
