import test from 'node:test';
import assert from 'node:assert/strict';
import {Card} from '../js/components/Card.js';
test('xss',()=>{const h=Card({id:'c1',title:'<img src=x onerror=alert(1)>',assignee:'<script>x</script>',status:'todo'});assert.equal(h.includes('<img'),false);assert.equal(h.includes('<script>'),false);});
