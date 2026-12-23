import {daysBetween} from '../utils/dates.js';
export function wipCards(c){return c.filter(x=>x.status==='in-progress');}
export function agedWip(c,now,th=5){return wipCards(c).map(x=>({...x,age:daysBetween(x.startedAt??x.createdAt??now,now)})).filter(x=>x.age>=th).sort((a,b)=>b.age-a.age);}
