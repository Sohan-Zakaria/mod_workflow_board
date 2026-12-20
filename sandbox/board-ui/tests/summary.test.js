import test from 'node:test';
import assert from 'node:assert/strict';
import {buildSummary} from '../js/analytics/summary.js';
test('summary',()=>{const s=buildSummary([{status:'done',startedAt:'2026-11-29T00:00:00Z',completedAt:'2026-12-01T00:00:00Z'},{status:'in-progress'}]);assert.equal(s.total,2);assert.equal(s.done,1);assert.equal(s.averageCycleTime,2);});
