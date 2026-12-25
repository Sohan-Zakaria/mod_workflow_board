import {Column} from './Column.js';
import {el} from './el.js';
export function Board(state){const cols=state.columns.map(c=>Column(c,state.cards.filter(x=>x.columnId===c.id))).join('');return el('div',{class:'wb-board',role:'list'},cols);}
