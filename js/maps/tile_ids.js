import { TILE_CATALOG } from './tile_catalog.js';

// Verified 1-based Kenney Roguelike RPG Pack GIDs (57x31 grid, 16x16, 1px spacing)
// Every single GID is sourced directly from TILE_CATALOG (verified against Sample1.png & Sample2.png).
export const K = Object.freeze(
  Object.fromEntries(Object.entries(TILE_CATALOG).map(([key, item]) => [key, item.gid]))
);

export function createTiledMap(width, height, layerNames = ['ground', 'overlay', 'walls', 'furniture', 'decoration', 'foreground']) {
  return {
    orientation: 'orthogonal',
    width,
    height,
    tilewidth: 16,
    tileheight: 16,
    tilesets: [{ firstgid: 1, name: 'Roguelike', tilewidth: 16, tileheight: 16, spacing: 1 }],
    layers: layerNames.map((name) => ({
      type: 'tilelayer',
      name,
      width,
      height,
      visible: true,
      opacity: 1,
      data: new Array(width * height).fill(0)
    }))
  };
}

export function getLayer(map, name) {
  return map.layers.find((l) => l.name === name);
}

export function setTile(map, layerName, tx, ty, gid) {
  if (tx < 0 || ty < 0 || tx >= map.width || ty >= map.height) return;
  const layer = getLayer(map, layerName);
  if (layer) layer.data[ty * map.width + tx] = gid;
}

export function fillLayerRect(map, layerName, x, y, w, h, gidFn) {
  const layer = getLayer(map, layerName);
  if (!layer) return;
  for (let ty = y; ty < y + h; ty++) {
    if (ty < 0 || ty >= map.height) continue;
    for (let tx = x; tx < x + w; tx++) {
      if (tx < 0 || tx >= map.width) continue;
      const g = typeof gidFn === 'function' ? gidFn(tx, ty) : gidFn;
      layer.data[ty * map.width + tx] = g;
    }
  }
}

// 1x2 vertical tree assembly: canopy in foreground, trunk in decoration/walls
export function stampTree(map, tx, ty, variant = 'round', trunkLayer = 'decoration', canopyLayer = 'foreground') {
  if (variant === 'sapling') {
    setTile(map, trunkLayer, tx, ty, K.TREE_SAPLING);
    return;
  }
  const pairs = {
    round: [K.TREE_ROUND_TOP, K.TREE_ROUND_TRUNK],
    pine: [K.TREE_PINE_TOP, K.TREE_PINE_TRUNK],
    apple: [K.TREE_APPLE_TOP, K.TREE_APPLE_TRUNK]
  };
  const [topGid, trunkGid] = pairs[variant] || pairs.round;
  setTile(map, canopyLayer, tx, ty, topGid);
  setTile(map, trunkLayer, tx, ty + 1, trunkGid);
}

// Auto-tiled rectangular pond with proper shore edges and corners
export function stampPond(map, x, y, w, h, layerName = 'ground') {
  for (let ty = y; ty < y + h; ty++) {
    for (let tx = x; tx < x + w; tx++) {
      const top = ty === y;
      const bot = ty === y + h - 1;
      const left = tx === x;
      const right = tx === x + w - 1;
      let gid = K.WATER_CENTER;
      if (top && left) gid = K.WATER_TL;
      else if (top && right) gid = K.WATER_TR;
      else if (bot && left) gid = K.WATER_BL;
      else if (bot && right) gid = K.WATER_BR;
      else if (top) gid = K.WATER_T;
      else if (bot) gid = K.WATER_B;
      else if (left) gid = K.WATER_L;
      else if (right) gid = K.WATER_R;
      setTile(map, layerName, tx, ty, gid);
    }
  }
}

// Auto-tiled dirt patch with proper edges and corners
export function stampDirtPatch(map, x, y, w, h, layerName = 'overlay') {
  for (let ty = y; ty < y + h; ty++) {
    for (let tx = x; tx < x + w; tx++) {
      const top = ty === y;
      const bot = ty === y + h - 1;
      const left = tx === x;
      const right = tx === x + w - 1;
      let gid = K.DIRT_CENTER;
      if (top && left) gid = K.DIRT_CORNER_TL;
      else if (top && right) gid = K.DIRT_CORNER_TR;
      else if (bot && left) gid = K.DIRT_CORNER_BL;
      else if (bot && right) gid = K.DIRT_CORNER_BR;
      else if (top) gid = K.DIRT_EDGE_T;
      else if (bot) gid = K.DIRT_EDGE_B;
      else if (left) gid = K.DIRT_EDGE_L;
      else if (right) gid = K.DIRT_EDGE_R;
      setTile(map, layerName, tx, ty, gid);
    }
  }
}

// 3x3 green carpet assembly (verified from sample_indoor.tmx)
export function stampGreenRug(map, x, y, w = 3, h = 3, layerName = 'decoration') {
  for (let ty = y; ty < y + h; ty++) {
    for (let tx = x; tx < x + w; tx++) {
      const top = ty === y;
      const bot = ty === y + h - 1;
      const left = tx === x;
      const right = tx === x + w - 1;
      let gid = K.RUG_GREEN_C;
      if (top && left) gid = K.RUG_GREEN_TL;
      else if (top && right) gid = K.RUG_GREEN_TR;
      else if (bot && left) gid = K.RUG_GREEN_BL;
      else if (bot && right) gid = K.RUG_GREEN_BR;
      else if (top) gid = K.RUG_GREEN_T;
      else if (bot) gid = K.RUG_GREEN_B;
      else if (left) gid = K.RUG_GREEN_L;
      else if (right) gid = K.RUG_GREEN_R;
      setTile(map, layerName, tx, ty, gid);
    }
  }
}

// Complete 8x5 cottage building based on verified House_Big_Left from sample_map.tmx
// Left 3x5 gable (x..x+2) + Right 5x5 side wing (x+3..x+7)
// Front door is at (x+1, y+4)
export function stampCottageBuilding(map, x, y, wallLayer = 'walls', roofLayer = 'foreground', decoLayer = 'decoration') {
  // Gable roof (3x3)
  setTile(map, roofLayer, x, y, K.ROOF_GABLE_TL);
  setTile(map, roofLayer, x + 1, y, K.ROOF_GABLE_TM);
  setTile(map, roofLayer, x + 2, y, K.ROOF_GABLE_TR);
  setTile(map, roofLayer, x, y + 1, K.ROOF_GABLE_ML);
  setTile(map, roofLayer, x + 1, y + 1, K.ROOF_GABLE_MM);
  setTile(map, roofLayer, x + 2, y + 1, K.ROOF_GABLE_MR);
  setTile(map, roofLayer, x, y + 2, K.ROOF_GABLE_BL);
  setTile(map, roofLayer, x + 1, y + 2, K.ROOF_GABLE_BM);
  setTile(map, roofLayer, x + 2, y + 2, K.ROOF_GABLE_BR);

  // Side wing roof (5x2)
  for (let dx = 3; dx <= 6; dx++) {
    setTile(map, roofLayer, x + dx, y, K.ROOF_SIDE_T);
    setTile(map, roofLayer, x + dx, y + 1, K.ROOF_SIDE_B);
  }
  setTile(map, roofLayer, x + 7, y, K.ROOF_SIDE_TR);
  setTile(map, roofLayer, x + 7, y + 1, K.ROOF_SIDE_BR);

  // Gable wall backing behind eaves (row y+2) + walls (rows y+3..y+4)
  setTile(map, wallLayer, x, y + 2, K.WALL_UL);
  setTile(map, wallLayer, x + 1, y + 2, K.WALL_UM);
  setTile(map, wallLayer, x + 2, y + 2, K.WALL_UR);
  setTile(map, wallLayer, x, y + 3, K.WALL_UL);
  setTile(map, wallLayer, x + 1, y + 3, K.WALL_UM);
  setTile(map, wallLayer, x + 2, y + 3, K.WALL_UR);
  setTile(map, wallLayer, x, y + 4, K.WALL_BL);
  setTile(map, wallLayer, x + 1, y + 4, K.WALL_BM);
  setTile(map, wallLayer, x + 2, y + 4, K.WALL_BR);
  setTile(map, wallLayer, x + 1, y + 4, K.DOOR_WOOD);

  // Side wing walls (rows y+2..y+4)
  for (let dx = 3; dx <= 6; dx++) {
    setTile(map, wallLayer, x + dx, y + 2, K.WALL_UM);
    setTile(map, wallLayer, x + dx, y + 3, K.WALL_UM);
    setTile(map, wallLayer, x + dx, y + 4, K.WALL_BM);
  }
  setTile(map, wallLayer, x + 7, y + 2, K.WALL_UR);
  setTile(map, wallLayer, x + 7, y + 3, K.WALL_UR);
  setTile(map, wallLayer, x + 7, y + 4, K.WALL_BR);

  // Windows & Flowerboxes on side wing
  setTile(map, wallLayer, x + 4, y + 3, K.WIN_SHUTTER);
  setTile(map, wallLayer, x + 6, y + 3, K.WIN_PANE);
  setTile(map, decoLayer, x + 3, y + 4, K.FLOWERBOX_L);
  setTile(map, decoLayer, x + 4, y + 4, K.FLOWERBOX_M);
  setTile(map, decoLayer, x + 5, y + 4, K.FLOWERBOX_R);
}
