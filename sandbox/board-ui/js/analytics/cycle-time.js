import {daysBetween} from '../utils/dates.js';
export function cycleTimeDays(c){if(!c.startedAt||!c.completedAt)return null;const d=daysBetween(c.startedAt,c.completedAt);return d<0?null:d;}
export function median(v){const n=v.filter(Number.isFinite).sort((a,b)=>a-b);if(!n.length)return 0;const m=Math.floor(n.length/2);return n.length%2?n[m]:(n[m-1]+n[m])/2;}
export function averageCycleTime(cards){return median(cards.map(cycleTimeDays).filter(v=>v!==null));}
