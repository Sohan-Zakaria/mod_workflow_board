import { Board } from '../components/Board.js';
import { Toolbar } from '../components/Toolbar.js';

/**
 * Boot the sandbox demo.
 * @param {{ innerHTML: string }} root
 * @param {{ columns: object[], cards: object[], filters: object }} state
 */
export function bootstrap(root, state) {
  root.innerHTML = `${Toolbar(state.filters)}${Board(state)}`;
  return { root, state };
}
