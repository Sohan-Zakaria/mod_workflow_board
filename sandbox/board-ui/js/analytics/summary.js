import {averageCycleTime} from './cycle-time.js';
import {throughputByWeek} from './throughput.js';
import {wipCards} from './wip.js';
export function memoizeOne(fn){let last,lastR,called=false;return a=>{if(called&&a===last)return lastR;last=a;lastR=fn(a);called=true;return lastR;};}
export function buildSummary(cards){return{total:cards.length,done:cards.filter(c=>c.status==='done').length,wip:wipCards(cards).length,averageCycleTime:averageCycleTime(cards),throughput:throughputByWeek(cards)};}
export const selectSummary=memoizeOne(buildSummary);
