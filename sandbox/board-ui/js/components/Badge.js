import {el} from './el.js';
const L={todo:'To do','in-progress':'In progress',done:'Done'};
export function Badge({status='todo'}={}){return el('span',{class:`wb-badge wb-badge--${status}`,'data-status':status},L[status]??status);}
