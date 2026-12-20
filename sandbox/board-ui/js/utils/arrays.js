export function groupBy(a,f){const m=new Map();for(const x of a){const k=f(x);if(!m.has(k))m.set(k,[]);m.get(k).push(x);}return m;}
export function sumBy(a,f){return a.reduce((t,x)=>{const v=f(x);return Number.isFinite(v)?t+v:t;},0);}
export function uniqueBy(a,f){const s=new Set();return a.filter(x=>{const k=f(x);if(s.has(k))return false;s.add(k);return true;});}
