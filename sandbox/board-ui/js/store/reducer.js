import {MOVE_CARD,REPLACE_STATE,SET_FILTERS} from './types.js';
export const initialState={columns:[],cards:[],filters:{status:'',assignee:'',labels:[],term:''}};
export function reducer(s=initialState,a){switch(a.type){case MOVE_CARD:return{...s,cards:s.cards.map(c=>c.id===a.payload.id?{...c,columnId:a.payload.toColumn}:c)};case SET_FILTERS:return{...s,filters:{...s.filters,...a.payload}};case REPLACE_STATE:return a.payload;default:return s;}}
