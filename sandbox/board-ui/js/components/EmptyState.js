import {el} from './el.js';
export function EmptyState({message='No cards match the current filters.'}={}){return el('p',{class:'wb-empty'},message);}
