import { K, createTiledMap, fillLayerRect, setTile, stampTree } from './tile_ids.js';

export function buildStage3TiledMap() {
  const cols = 40, rows = 28;
  const map = createTiledMap(cols, rows);

  // Moonlit Lake: west shore (0..11), lake (12..27), east island (28..39)
  fillLayerRect(map, 'ground', 0, 0, cols, rows, (x, y) => {
    if (x === 12) return K.WATER_L;
    if (x === 27) return K.WATER_R;
    if (x > 12 && x < 27) return K.WATER_CENTER;
    if (x === 11 || x === 28) return K.SAND;
    return (x + y) % 3 === 0 ? K.GRASS_TEXTURED : K.GRASS_PLAIN;
  });

  // Wooden docks & shore paths
  fillLayerRect(map, 'overlay', 3, 13, 9, 2, K.PATH_H);
  fillLayerRect(map, 'overlay', 12, 13, 5, 2, K.DOCK_WOOD);
  fillLayerRect(map, 'overlay', 25, 13, 5, 2, K.DOCK_WOOD);
  fillLayerRect(map, 'overlay', 30, 13, 7, 2, K.COBBLE);

  // Lilypads & water blossoms
  [[15, 8], [18, 19], [22, 9], [24, 20]].forEach(([lx, ly], i) => {
    setTile(map, 'decoration', lx, ly, i % 2 === 0 ? K.LILYPAD : K.WATER_FLOWER);
  });

  // Lakeside trees & bushes
  [[4, 5, 'pine'], [7, 20, 'round'], [33, 5, 'round'], [35, 19, 'pine']].forEach(([tx, ty, v]) => {
    stampTree(map, tx, ty, v);
  });
  [[9, 10], [9, 17], [30, 10], [30, 17]].forEach(([bx, by]) => {
    setTile(map, 'decoration', bx, by, K.BUSH_SMALL);
  });

  return map;
}
