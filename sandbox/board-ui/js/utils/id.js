let c=0;
function norm(p){const v=String(p??'').trim().toLowerCase();return v===''?'id':v.replace(/[^a-z0-9_-]/g,'-');}
export function createId(p='card'){c++;return `${norm(p)}_${Date.now().toString(36)}_${c.toString(36)}_${Math.random().toString(36).slice(2,7)}`;}
export function resetIdCounter(){c=0;}
