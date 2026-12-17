import { K, createTiledMap, fillLayerRect, setTile, stampTree, stampPond, stampCottageBuilding } from './tile_ids.js';

export function buildCottageExteriorMap() {
  const cols = 28, rows = 20;
  const map = createTiledMap(cols, rows, ['floors', 'walls', 'furniture', 'collision', 'decoration', 'foreground']);

  // Meadow grass + water border
  fillLayerRect(map, 'floors', 0, 0, cols, rows, (x, y) => {
    if (x === 0 || y === 0 || x === cols - 1 || y === rows - 1) return K.WATER_CENTER;
    return (x + y) % 3 === 0 ? K.GRASS_TEXTURED : K.GRASS_PLAIN;
  });

  // Cobble garden path from south yard up to the cottage front door (x: 11, y: 8)
  fillLayerRect(map, 'floors', 10, 9, 3, 10, K.COBBLE);
  // Wooden front porch step
  fillLayerRect(map, 'floors', 10, 9, 3, 1, K.STONE_PLAZA);

  // Little garden pond on east side (x: 20..24, y: 12..15)
  stampPond(map, 20, 12, 5, 4, 'floors');
  setTile(map, 'decoration', 22, 13, K.LILYPAD);
  setTile(map, 'decoration', 23, 14, K.WATER_FLOWER);

  // Complete verified 8x5 cottage building at (10, 4) -> roof y=4..6, walls y=6..8, door at (11, 8)
  stampCottageBuilding(map, 10, 4, 'walls', 'foreground', 'decoration');

  // Garden fence & flowers
  for (let fx = 4; fx <= 8; fx++) setTile(map, 'furniture', fx, 11, K.FENCE_H);
  for (let fx = 19; fx <= 23; fx++) setTile(map, 'furniture', fx, 10, K.FENCE_H);
  [[5, 13], [6, 14], [7, 13], [5, 15], [7, 15], [15, 10], [17, 10]].forEach(([fx, fy], i) => {
    setTile(map, 'decoration', fx, fy, i % 3 === 0 ? K.FLOWER_RED : i % 3 === 1 ? K.FLOWER_YELLOW : K.FLOWER_BLUE);
  });

  // Signpost & Campfire
  setTile(map, 'furniture', 9, 11, K.SIGN_POST);
  setTile(map, 'furniture', 16, 12, K.CAMPFIRE);

  // 1x2 Trees around the cottage yard
  [[4, 3, 'apple'], [22, 3, 'round'], [5, 16, 'round'], [25, 15, 'pine']].forEach(([tx, ty, v]) => {
    stampTree(map, tx, ty, v, 'furniture', 'foreground');
  });
  setTile(map, 'decoration', 7, 7, K.BUSH_ROUND);
  setTile(map, 'decoration', 19, 7, K.BUSH_SMALL);

  // Collision boxes (cottage body, pond, fences, trees, campfire, sign)
  const solidBoxes = [
    { x: 10 * 16, y: 5 * 16, w: 8 * 16, h: 4 * 16 - 4 }, // Cottage body (door at 11, y=8 is trigger)
    { x: 20 * 16, y: 12 * 16, w: 5 * 16, h: 4 * 16 },    // Pond
    { x: 4 * 16, y: 11 * 16, w: 5 * 16, h: 14 },         // West fence
    { x: 19 * 16, y: 10 * 16, w: 5 * 16, h: 14 },        // East fence
    { x: 9 * 16 + 2, y: 11 * 16 + 4, w: 12, h: 10 },     // Sign
    { x: 16 * 16 + 2, y: 12 * 16 + 4, w: 12, h: 10 },    // Campfire
    { x: 4 * 16 + 2, y: 4 * 16 + 2, w: 12, h: 12 },      // Tree trunks
    { x: 22 * 16 + 2, y: 4 * 16 + 2, w: 12, h: 12 },
    { x: 5 * 16 + 2, y: 17 * 16 + 2, w: 12, h: 12 },
    { x: 25 * 16 + 2, y: 16 * 16 + 2, w: 12, h: 12 }
  ];

  // Solid collision layer markers
  fillLayerRect(map, 'collision', 0, 0, cols, 1, 1);
  fillLayerRect(map, 'collision', 0, rows - 1, cols, 1, 1);
  fillLayerRect(map, 'collision', 0, 0, 1, rows, 1);
  fillLayerRect(map, 'collision', cols - 1, 0, 1, rows, 1);

  return {
    tiledMap: map,
    cols,
    rows,
    solidBoxes,
    spawn: { x: 11 * 16, y: 11 * 16 },
    doors: [
      { id: 'cottage_front_door', x: 11 * 16 - 4, y: 8 * 16 + 4, w: 24, h: 18, target: 'cottage_interior', label: 'Enter Cottage' }
    ]
  };
}
