import test from 'node:test';
import assert from 'node:assert/strict';
import {dayKey,daysBetween,weekKey} from '../js/utils/dates.js';
test('dayKey',()=>assert.equal(dayKey('2026-12-26T23:00:00Z'),'2026-12-26'));
test('delta',()=>assert.equal(daysBetween('2026-12-01T23:00:00Z','2026-12-03T01:00:00Z'),2));
test('weekKey',()=>assert.equal(weekKey('2026-12-26T12:00:00Z'),'2026-12-21'));
