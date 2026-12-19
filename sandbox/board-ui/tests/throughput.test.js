import test from 'node:test';
import assert from 'node:assert/strict';
import {throughputByWeek,throughputSeries} from '../js/analytics/throughput.js';
const c=[{completedAt:'2026-12-01T10:00:00Z'},{completedAt:'2026-12-08T10:00:00Z'},{completedAt:null}];
test('buckets',()=>assert.equal(throughputByWeek(c).size,2));
test('series',()=>assert.equal(throughputSeries(c).length,2));
