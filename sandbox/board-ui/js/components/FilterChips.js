import {el} from './el.js';
import {escapeHtml} from '../utils/dom.js';
export function FilterChips(chips=[]){if(!chips.length)return '';return el('div',{class:'wb-chips'},chips.map(c=>el('button',{type:'button',class:'wb-chip','data-chip':c.key},escapeHtml(c.label))).join(''));}
