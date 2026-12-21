import {el} from './el.js';
import {Badge} from './Badge.js';
import {Card} from './Card.js';
import {EmptyState} from './EmptyState.js';
export function Column(col,cards=[]){const body=cards.length?cards.map(Card).join(''):EmptyState();const count=el('span',{class:'wb-column__count'},String(cards.length));return el('section',{class:'wb-column','data-column':col.id},`${el('header',{class:'wb-column__header'},`${el('h2',{},col.title)}${Badge({status:col.status??col.id})}${count}`)}${el('div',{class:'wb-column__body'},body)}`);}
