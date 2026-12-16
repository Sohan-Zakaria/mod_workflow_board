import {el} from './el.js';
import {Badge} from './Badge.js';
import {escapeHtml} from '../utils/dom.js';
export function Card(card){const m=card.assignee?el('span',{class:'wb-card__assignee'},escapeHtml(card.assignee)):'';return el('article',{class:'wb-card','data-id':card.id,draggable:'true'},`${el('h3',{class:'wb-card__title'},escapeHtml(card.title))}${m}${Badge({status:card.status})}`);}
