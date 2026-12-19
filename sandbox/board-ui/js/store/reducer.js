import {MOVE_CARD,REPLACE_STATE,SELECT_CARD,SET_FILTERS} from './types.js';
export const initialState={columns:[],cards:[],filters:{status:'',assignee:'',labels:[],term:''},selectedId:null};
export function reducer(s=initialState,a){switch(a.type){case MOVE_CARD:return{...s,cards:s.cards.map(c=>c.id===a.payload.id?{...c,columnId:a.payload.toColumn}:c)};case SET_FILTERS:return{...s,filters:{...s.filters,...a.payload}};case SELECT_CARD:return{...s,selectedId:a.payload.id};case REPLACE_STATE:return a.payload;default:return s;}}
