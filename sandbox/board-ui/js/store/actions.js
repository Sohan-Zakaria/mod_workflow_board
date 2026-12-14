import {MOVE_CARD,REPLACE_STATE} from './types.js';
export function moveCard(id,toColumn){return{type:MOVE_CARD,payload:{id,toColumn}};}
export async function optimisticTransition(store,id,toColumn,send){store.dispatch(moveCard(id,toColumn));await send({id,toColumn});return true;}
