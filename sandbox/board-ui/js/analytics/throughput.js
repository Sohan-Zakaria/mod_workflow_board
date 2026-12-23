import {weekKey} from '../utils/dates.js';
export function throughputByWeek(cards){const m=new Map();for(const c of cards){if(!c.completedAt)continue;const k=weekKey(c.completedAt);m.set(k,(m.get(k)??0)+1);}return m;}
export function throughputSeries(cards){return[...throughputByWeek(cards).entries()].sort(([a],[b])=>a.localeCompare(b)).map(([week,completed])=>({week,completed}));}
