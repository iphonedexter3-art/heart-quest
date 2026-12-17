import { K, createTiledMap, fillLayerRect, setTile, stampTree } from './tile_ids.js';

export function buildStage5TiledMap() {
  const cols = 36, rows = 28;
  const map = createTiledMap(cols, rows);

  // Shrine grass & central stone sanctuary
  fillLayerRect(map, 'ground', 0, 0, cols, rows, (x, y) => {
    if (x >= 11 && x <= 24 && y >= 5 && y <= 17) return K.STONE_PLAZA;
    return (x + y) % 3 === 0 ? K.GRASS_TEXTURED : K.GRASS_PLAIN;
  });

  // Ceremonial cobblestone approach
  fillLayerRect(map, 'overlay', 17, 17, 2, 9, K.COBBLE);

  // Shrine perimeter trees (aligned with world.js)
  [[6, 6, 'apple'], [28, 6, 'apple'], [6, 18, 'round'], [28, 18, 'round']].forEach(([tx, ty, v]) => {
    stampTree(map, tx, ty, v);
  });

  // Flowers & stone statues framing the approach
  [[14, 19], [21, 19], [14, 22], [21, 22]].forEach(([fx, fy], i) => {
    setTile(map, 'decoration', fx, fy, i % 2 === 0 ? K.FLOWER_RED : K.FLOWER_YELLOW);
  });
  setTile(map, 'decoration', 15, 17, K.BUSH_ROUND);
  setTile(map, 'decoration', 20, 17, K.BUSH_ROUND);

  return map;
}
