import {Board} from '../components/Board.js';
import {Toolbar} from '../components/Toolbar.js';
export function bootstrap(root,state){root.innerHTML=`${Toolbar(state.filters)}${Board(state)}`;return{root,state};}
