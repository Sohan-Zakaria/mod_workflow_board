const E={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
export function escapeHtml(v){return String(v??'').replace(/[&<>"']/g,c=>E[c]);}
export function classNames(...p){return p.filter(Boolean).join(' ');}
