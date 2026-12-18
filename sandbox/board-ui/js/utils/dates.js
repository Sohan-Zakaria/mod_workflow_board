const DAY=86400000;
export function dayKey(v){return new Date(v).toISOString().slice(0,10);}
export function daysBetween(a,b){return Math.round((Date.parse(dayKey(b)+'T00:00:00Z')-Date.parse(dayKey(a)+'T00:00:00Z'))/DAY);}
export function weekKey(v){const d=new Date(v);d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return d.toISOString().slice(0,10);}
