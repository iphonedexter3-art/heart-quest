import { K, createTiledMap, fillLayerRect, setTile, stampTree, stampPond, stampDirtPatch } from './tile_ids.js';

export function buildStage1TiledMap() {
  const cols = 36, rows = 26;
  const map = createTiledMap(cols, rows);

  // Ground: meadow grass + sandy shore + water border
  fillLayerRect(map, 'ground', 0, 0, cols, rows, (x, y) => {
    if (x === 0 || y === 0 || x === cols - 1 || y === rows - 1) return K.WATER_CENTER;
    if (x === 1 || y === 1 || x === cols - 2 || y === rows - 2) return K.SAND;
    return (x * 7 + y * 13) % 5 === 0 ? K.GRASS_TEXTURED : K.GRASS_PLAIN;
  });

  // Little pond (x 15..20, y 16..20) with auto-tiled shores
  stampPond(map, 15, 16, 6, 5, 'ground');
  setTile(map, 'decoration', 17, 18, K.LILYPAD);
  setTile(map, 'decoration', 19, 17, K.WATER_FLOWER);

  // Dirt clearing & stone pathway east
  stampDirtPatch(map, 4, 12, 22, 4, 'overlay');
  fillLayerRect(map, 'overlay', 26, 13, 8, 2, K.COBBLE);

  // Wildflowers & meadow grass tufts
  [[8, 10], [11, 17], [22, 10], [25, 16], [19, 8], [13, 8], [29, 16]].forEach(([fx, fy], idx) => {
    const f = idx % 3 === 0 ? K.FLOWER_RED : idx % 3 === 1 ? K.FLOWER_YELLOW : K.FLOWER_BLUE;
    setTile(map, 'decoration', fx, fy, f);
  });
  [[7, 7], [14, 10], [21, 7], [27, 17], [9, 20], [31, 10]].forEach(([gx, gy]) => {
    setTile(map, 'decoration', gx, gy, K.GRASS_TUFT);
  });

  // Wooden sign matching world.js s1_sign (11, 11)
  setTile(map, 'decoration', 11, 11, K.SIGN_POST);

  // Fences & bushes near the pond
  for (let fx = 15; fx <= 20; fx++) setTile(map, 'decoration', fx, 15, K.FENCE_H);
  setTile(map, 'decoration', 14, 16, K.BUSH_ROUND);
  setTile(map, 'decoration', 21, 16, K.BUSH_SMALL);

  // 1x2 vertical trees (canopy in foreground, trunk in decoration) aligned with world.js solidBoxes
  [[4, 4, 'apple'], [10, 5, 'round'], [24, 4, 'round'], [29, 6, 'apple'], [6, 18, 'round'], [26, 18, 'round']].forEach(([tx, ty, v]) => {
    stampTree(map, tx, ty, v);
  });
  setTile(map, 'decoration', 18, 5, K.TREE_SAPLING);
  setTile(map, 'decoration', 31, 19, K.TREE_SAPLING);

  return map;
}
