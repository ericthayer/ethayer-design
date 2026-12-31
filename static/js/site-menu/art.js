// The artwork beside the desktop menu: a wall of poster quarter circles that
// turn a quarter at a time. Decorative, apart from its pause button.
// art.css draws and animates it; this builds the tiles and fits them to the window.

// Ground, disc, quarter turns to start with, and seconds before the first turn.
const TILES = [
  ['cream', 'rust', 3, 2], ['cream', 'navy', 0, 9], ['rust', 'cream', 2, 5], ['cream', 'navy', 1, 0],
  ['navy', 'cream', 1, 7], ['rust', 'navy', 2, 1], ['cream', 'rust', 0, 4], ['navy', 'rust', 3, 8],
  ['cream', 'navy', 0, 3], ['cream', 'rust', 1, 6], ['navy', 'cream', 3, 2], ['cream', 'navy', 2, 9],
  ['rust', 'cream', 2, 8], ['cream', 'navy', 3, 4], ['cream', 'rust', 1, 0], ['rust', 'navy', 0, 6],
  ['cream', 'navy', 1, 1], ['navy', 'rust', 0, 7], ['rust', 'cream', 2, 3], ['cream', 'navy', 3, 5],
];
const COLUMNS = 4;
const WIDE_COLUMNS = 6; // so tiles stay poster-sized on very wide screens
const WIDE = 960;

/**
 * @param {number} index
 * @param {number} columns
 * @returns {HTMLElement}
 */
function createTile(index, columns) {
  const [ground, disc, turns, wait] = TILES[index % TILES.length];
  const column = index % columns;
  const row = Math.floor(index / columns);
  const tile = document.createElement('span');
  tile.className = 'menu-art__tile';
  tile.style.setProperty('--ground', `var(--art-${ground})`);
  tile.style.setProperty('--disc', `var(--art-${disc})`);
  tile.style.setProperty('--start', `${turns * 90}deg`);
  tile.style.setProperty('--wait', String(wait));
  // Tiles arrive from the menu's edge outwards, top to bottom.
  tile.style.setProperty('--order', String(columns - 1 - column + row * 0.6));
  const turn = document.createElement('span');
  turn.className = 'menu-art__turn';
  turn.append(document.createElement('i'));
  tile.append(turn);
  return tile;
}

/** @returns {HTMLButtonElement} */
function createPause() {
  const pause = document.createElement('button');
  pause.type = 'button';
  pause.className = 'menu-art__pause';
  pause.setAttribute('aria-label', 'Pause the artwork');
  return pause;
}

/**
 * @returns {{ element: HTMLElement, fit: () => void }} Call `fit` when the art is
 *   shown and when the window changes size.
 */
export function createMenuArt() {
  const element = document.createElement('div');
  element.className = 'menu-art';
  const wall = document.createElement('div');
  wall.className = 'menu-art__wall';
  wall.setAttribute('aria-hidden', 'true');
  const pause = createPause();
  element.append(wall, pause);

  pause.addEventListener('click', event => {
    event.stopPropagation(); // a click anywhere else on the art closes the menu
    const paused = element.toggleAttribute('data-paused');
    pause.setAttribute('aria-label', paused ? 'Play the artwork' : 'Pause the artwork');
  });

  let built = '';
  const fit = () => {
    const { clientWidth: width, clientHeight: height } = element;
    if (!width) return; // hidden on phones
    const columns = width < WIDE ? COLUMNS : WIDE_COLUMNS;
    const count = columns * Math.ceil(height / (width / columns));
    if (built === `${columns}/${count}`) return;
    built = `${columns}/${count}`;
    wall.style.setProperty('--columns', String(columns));
    wall.replaceChildren(...Array.from({ length: count }, (_, index) => createTile(index, columns)));
  };
  return { element, fit };
}
