let c=0;
export function createId(p='card'){c++;return `${p}_${Date.now().toString(36)}_${c.toString(36)}_${Math.random().toString(36).slice(2,7)}`;}
export function resetIdCounter(){c=0;}
