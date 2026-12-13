import { Board } from '../components/Board.js';
import { Toolbar } from '../components/Toolbar.js';

/**
 * Mount the board into an element.
 * @param {{ innerHTML: string }} root
 * @param {{ columns: object[], cards: object[], filters: object }} state
 */
export function render(root, state) {
  root.innerHTML = `${Toolbar(state.filters)}${Board(state)}`;
}

/**
 * Boot the sandbox demo.
 * @param {{ innerHTML: string }} root
 * @param {() => { columns: object[], cards: object[], filters: object }} getState
 */
export function bootstrap(root, getState) {
  render(root, getState());
  return { render: () => render(root, getState()) };
}
