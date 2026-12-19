import {MOVE_CARD,REPLACE_STATE} from './types.js';
export function moveCard(id,toColumn){return{type:MOVE_CARD,payload:{id,toColumn}};}
export async function optimisticTransition(store,id,toColumn,send){const snap=store.getState();store.dispatch(moveCard(id,toColumn));try{await send({id,toColumn});return true;}catch{store.dispatch({type:REPLACE_STATE,payload:snap});return false;}}
