import { K, createTiledMap, fillLayerRect, setTile, stampTree, stampDirtPatch } from './tile_ids.js';

export function buildStage2TiledMap() {
  const cols = 38, rows = 28;
  const map = createTiledMap(cols, rows);

  // Forest ground
  fillLayerRect(map, 'ground', 0, 0, cols, rows, (x, y) => {
    if (x === 0 || y === 0 || x === cols - 1 || y === rows - 1) return K.GRASS_TEXTURED;
    return (x + y * 3) % 4 === 0 ? K.GRASS_TEXTURED : K.GRASS_PLAIN;
  });

  // Winding stream with proper left/right bank tiles
  for (let y = 2; y < rows - 2; y++) {
    const sx = 18 + Math.round(Math.sin(y * 0.4) * 2);
    setTile(map, 'ground', sx, y, K.WATER_L);
    setTile(map, 'ground', sx + 1, y, K.WATER_R);
  }

  // Dirt trail & wooden bridge across stream
  stampDirtPatch(map, 3, 13, 13, 3, 'overlay');
  stampDirtPatch(map, 22, 13, 13, 3, 'overlay');
  fillLayerRect(map, 'overlay', 16, 14, 6, 2, K.DOCK_WOOD);

  // Forest pine & round 1x2 trees (aligned with world.js)
  [[5, 5, 'pine'], [10, 4, 'round'], [12, 19, 'pine'], [6, 21, 'round'], [24, 5, 'pine'], [30, 7, 'round'], [25, 20, 'pine'], [31, 21, 'round']].forEach(([tx, ty, v]) => {
    stampTree(map, tx, ty, v);
  });
  [[3, 9], [15, 7], [22, 22], [33, 10]].forEach(([tx, ty]) => {
    stampTree(map, tx, ty, 'sapling');
  });

  // Forest floor mushrooms (ONLY on ground, never on trees!) & bushes
  [[8, 9], [14, 18], [23, 10], [28, 17]].forEach(([mx, my]) => {
    setTile(map, 'decoration', mx, my, K.MUSHROOM_RED);
  });
  [[7, 12], [14, 11], [23, 17], [30, 12]].forEach(([bx, by], i) => {
    setTile(map, 'decoration', bx, by, i % 2 === 0 ? K.BUSH_ROUND : K.BUSH_SMALL);
  });

  return map;
}
