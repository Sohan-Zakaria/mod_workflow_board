import {Board} from '../components/Board.js';
import {Toolbar} from '../components/Toolbar.js';
export function render(root,state){root.innerHTML=`${Toolbar(state.filters)}${Board(state)}`;}
export function bootstrap(root,getState){render(root,getState());return{render:()=>render(root,getState())};}
