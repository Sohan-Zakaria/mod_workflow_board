import test from 'node:test';
import assert from 'node:assert/strict';
import {cycleTimeDays,median,averageCycleTime} from '../js/analytics/cycle-time.js';
test('days',()=>assert.equal(cycleTimeDays({startedAt:'2026-12-01T00:00:00Z',completedAt:'2026-12-04T00:00:00Z'}),3));
test('median',()=>{assert.equal(median([1,2,3]),2);assert.equal(median([1,2,3,4]),2.5);});
test('avg',()=>assert.equal(averageCycleTime([{startedAt:'2026-12-01T00:00:00Z',completedAt:'2026-12-03T00:00:00Z'},{startedAt:'2026-12-01T00:00:00Z'}]),2));
