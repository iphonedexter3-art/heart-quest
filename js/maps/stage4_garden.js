import { K, createTiledMap, fillLayerRect, setTile, stampTree } from './tile_ids.js';

export function buildStage4TiledMap() {
  const cols = 38, rows = 28;
  const map = createTiledMap(cols, rows);

  // Garden grass & central stone plaza
  fillLayerRect(map, 'ground', 0, 0, cols, rows, (x, y) => {
    if (x >= 15 && x <= 22 && y >= 10 && y <= 17) return K.STONE_PLAZA;
    return (x + y) % 3 === 0 ? K.GRASS_TEXTURED : K.GRASS_PLAIN;
  });

  // Cross cobblestone walkways
  fillLayerRect(map, 'overlay', 4, 13, 30, 2, K.COBBLE);
  fillLayerRect(map, 'overlay', 18, 4, 2, 21, K.COBBLE);

  // Wildflower beds
  for (let x = 6; x <= 31; x += 3) {
    if (x >= 15 && x <= 22) continue;
    setTile(map, 'decoration', x, 11, K.FLOWER_RED);
    setTile(map, 'decoration', x, 16, K.FLOWER_YELLOW);
  }
  [[10, 7], [27, 7], [10, 21], [27, 21]].forEach(([bx, by]) => {
    setTile(map, 'decoration', bx, by, K.BUSH_ROUND);
    setTile(map, 'decoration', bx + 1, by, K.FLOWER_BLUE);
  });

  // Corner garden trees
  [[4, 4, 'apple'], [32, 4, 'apple'], [4, 21, 'round'], [32, 21, 'round']].forEach(([tx, ty, v]) => {
    stampTree(map, tx, ty, v);
  });

  // Wooden garden fences along plaza edges
  for (let fx = 14; fx <= 16; fx++) setTile(map, 'decoration', fx, 9, K.FENCE_H);
  for (let fx = 21; fx <= 23; fx++) setTile(map, 'decoration', fx, 9, K.FENCE_H);

  return map;
}
