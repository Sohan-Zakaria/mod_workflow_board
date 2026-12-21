export function normalize(v){return String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();}
export function matches(card,term){const n=normalize(term);if(!n)return true;const h=normalize([card.title,card.description,...(card.labels??[])].join(' '));return n.split(/\s+/).every(p=>h.includes(p));}
