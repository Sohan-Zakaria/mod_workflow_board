export function isStatus(s){return c=>!s||c.status===s;}
export function isAssignee(a){return c=>!a||c.assignee===a;}
export function hasLabels(labels=[]){const r=labels.filter(Boolean);return c=>r.length===0||r.every(l=>(c.labels??[]).includes(l));}
export function combine(...ps){return c=>ps.every(p=>p(c));}
