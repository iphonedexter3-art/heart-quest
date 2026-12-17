// Stage 1: The Quiet Meadow — V3 Concept-Art & Blueprint Reconstruction (44x26)
// Isolated test-only module (does NOT modify production stage1_hq_meadow.js, world.js, or stages.js).

export const STAGE1_V3_ASSET_IDS = [
  'terrain.grass.light_grass_01',
  'terrain.grass.light_grass_02',
  'terrain.grass.dark_grass_01',
  'terrain.grass.clover_grass_01',
  'terrain.grass.daisy_grass_01',
  'terrain.grass.pink_flower_grass_01',
  'terrain.grass.worn_grass_01',
  'terrain.grass.tall_grass_01',
  'terrain.water.water_tile_01',
  'terrain.shoreline.shoreline_01',
  'forest.object.r5_01',
  'forest.object.r5_04',
  'forest.object.r7_04',
  'forest.object.r7_07',
  'nature.tree.cherry_blossom_03',
  'nature.flower.wildflower_01',
  'nature.flower.wildflower_02',
  'nature.flower.wildflower_03',
  'nature.flower.wildflower_04',
  'nature.flower.wildflower_05',
  'nature.mushroom.red_mushroom_01_02',
  'nature.petal.fallen_petals_01_02',
  'nature.rock.stone_01',
  'nature.rock.stone_02',
  'nature.rock.stone_03',
  'nature.rock.stone_04',
  'nature.rock.stone_05',
  'nature.lilypad.lilypad_lotus_02_02',
  'nature.lilypad.lilypad_lotus_03_02',
  'coast.object.r8_05',
  'coast.object.r8_06',
  'coast.object.r9_01',
  'floating.object.r6_03',
  'floating.object.r8_09',
  'floating.object.r9_07',
  'architecture.exterior.prop_01_02',
  'architecture.exterior.prop_01_03',
  'architecture.exterior.prop_02_02',
  'architecture.exterior.prop_04_03',
  'architecture.exterior.prop_05_02',
  'architecture.exterior.prop_06',
  'architecture.exterior.prop_07',
  'interactive.lighting_storage.item_4_01',
  'interactive.lighting_storage.item_4_05',
  'interactive.world_prop.item_2_01',
  'interactive.world_prop.item_2_02'
];

export const STAGE1_V3_ANIM_IDS = [
  'animation.water.ripple_01',
  'animation.nature.lily_pad_01',
  'animation.nature.cherry_petals_01',
  'animation.nature.fireflies_01'
];

export const QUIET_MEADOW_V3 = {
  id: 'quiet_meadow_v3',
  name: 'The Quiet Meadow (V3)',
  cols: 44,
  rows: 26,
  tileSize: 16,
  spawn: { tx: 7.5, ty: 14.0 },
  companionSpawn: { tx: 8.8, ty: 14.3 },
  exit: { tx: 40, ty: 11, target: 'stage2' },
  interactables: [
    { id: 'rune_circle', label: 'Ancient Rune Circle', tx: 10.5, ty: 7.2, radius: 22 },
    { id: 'archway', label: 'Flower Archway', tx: 26.5, ty: 5.5, radius: 22 },
    { id: 'signpost', label: 'Meadow Signpost', tx: 22.5, ty: 13.5, radius: 20 },
    { id: 'bench', label: 'Willow Resting Bench', tx: 35.0, ty: 14.8, radius: 22 },
    { id: 'rowboat', label: 'Wooden Rowboat', tx: 5.2, ty: 21.6, radius: 24 }
  ]
};

export function buildQuietMeadowV3Grid() {
  const COLS = 44;
  const ROWS = 26;
  const grid = Array.from({ length: ROWS }, () => new Array(COLS).fill('water'));

  // A. Organic Island Grass Core
  for (let y = 3; y <= 22; y++) {
    for (let x = 3; x <= 40; x++) {
      const nx = (x - 21.5) / 19.2;
      const ny = (y - 12.5) / 9.8;
      const wobble =
        Math.sin(x * 0.26 + y * 0.19) * 0.06 +
        Math.cos(x * 0.16 - y * 0.29) * 0.05;
      const northBay = (x >= 30 && x <= 35 && y <= 5) ? 0.20 : 0;
      const swCove = (x <= 7 && y >= 19) ? 0.12 : 0;
      const d = Math.hypot(nx, ny) + wobble + northBay + swCove;
      if (d <= 0.90) grid[y][x] = 'grass';
    }
  }

  // Ensure key land regions are solid grass
  for (let y = 3; y <= 11; y++) {
    for (let x = 4; x <= 17; x++) grid[y][x] = 'grass';
  }
  for (let y = 3; y <= 9; y++) {
    for (let x = 22; x <= 30; x++) grid[y][x] = 'grass';
  }
  for (let y = 8; y <= 16; y++) {
    for (let x = 33; x <= 39; x++) grid[y][x] = 'grass';
  }
  for (let y = 15; y <= 21; y++) {
    for (let x = 25; x <= 35; x++) grid[y][x] = 'grass';
  }

  // Guarantee continuous 1-2 tile sandy beach perimeter around ALL grass tiles (except stream inlet & east bridge)
  const grassSnapshot = grid.map((r) => [...r]);
  for (let y = 1; y < ROWS - 1; y++) {
    for (let x = 1; x < COLS - 1; x++) {
      if (grassSnapshot[y][x] !== 'water') continue;
      // Skip northern stream inlet & eastern bridge exit
      if (x >= 31 && x <= 34 && y <= 4) continue;
      if (x >= 39 && y >= 9 && y <= 13) continue;
      let nearGrass = false;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (grassSnapshot[y + dy]?.[x + dx] === 'grass') nearGrass = true;
        }
      }
      if (nearGrass) grid[y][x] = 'sand';
    }
  }

  // SW Beach Cove roomy sandy shore for the rowboat at (5, 21)
  for (let y = 19; y <= 22; y++) {
    for (let x = 3; x <= 7; x++) {
      if (y === 22 && x >= 6) continue;
      grid[y][x] = 'sand';
    }
  }
  grid[19][6] = 'grass'; grid[19][7] = 'grass';
  grid[20][6] = 'sand'; grid[20][7] = 'grass';

  // E. Winding Stream from Northern Bay -> Wooden Bridge (29..31, 12..13) -> SE Pond
  const stream = [
    [32,2],[32,3],[33,3],[33,4],[32,4],[32,5],[33,5],[33,6],[32,6],[32,7],
    [31,7],[31,8],[30,8],[30,9],[29,9],[29,10],[28,10],[28,11],[29,11],
    [29,12],[30,12],[29,13],[30,13],[30,14],[31,14]
  ];
  for (const [sx, sy] of stream) grid[sy][sx] = 'water';

  // F. Southeast Irregular Pond (cols 25..34, rows 15..20)
  const pond = [
    [28,15],[29,15],[30,15],[31,15],[32,15],
    [27,16],[28,16],[29,16],[30,16],[31,16],[32,16],[33,16],
    [26,17],[27,17],[28,17],[29,17],[30,17],[31,17],[32,17],[33,17],[34,17],
    [26,18],[27,18],[28,18],[29,18],[30,18],[31,18],[32,18],[33,18],[34,18],
    [26,19],[27,19],[28,19],[29,19],[30,19],[31,19],[32,19],[33,19],
    [27,20],[28,20],[29,20],[30,20],[31,20],[32,20]
  ];
  for (const [px, py] of pond) grid[py][px] = 'water';

  // D. Organic Winding Dirt Paths
  const dirtPaths = [
    // Spawn (7,14) -> Crossroads & Sanctuary
    [7,14],[8,14],[9,14],[10,14],[11,13],[11,12],[12,12],[12,11],[13,11],[14,11],
    // Sanctuary approach into Rune Circle
    [12,10],[12,9],[11,9],
    // Crossroads E-W spine
    [15,11],[15,12],[16,12],[17,12],[18,12],[18,13],[19,13],[20,13],[21,13],[22,13],
    // Branch NE to Flower Archway (up to row 5)
    [21,12],[22,12],[22,11],[23,11],[23,10],[24,10],[25,10],[25,9],[26,9],[26,8],[26,7],[26,6],[26,5],
    // Branch SE to Wooden Bridge
    [23,13],[23,14],[24,14],[25,14],[26,14],[27,14],[27,13],[28,13],[28,12],
    // Bridge east bank -> Resting Bench & Stone Bridge Exit
    [31,12],[31,13],[32,12],[33,12],[33,11],[34,11],[35,11],[36,11],[37,11],[38,11],
    [34,12],[34,13],[34,14],[34,15]
  ];
  for (const [dx, dy] of dirtPaths) {
    if (grid[dy][dx] !== 'water') grid[dy][dx] = 'dirt';
  }

  // E2. Eastern Stone Bridge Exit (cols 39..43, rows 10..12)
  for (let y = 10; y <= 12; y++) {
    for (let x = 39; x <= 43; x++) grid[y][x] = 'stone';
  }

  // B2. Stone Circle Paving inside Cherry Blossom Sanctuary (cols 9..11, rows 6..8)
  for (let y = 6; y <= 8; y++) {
    for (let x = 9; x <= 11; x++) grid[y][x] = 'stone';
  }

  // Multi-Scale Grass Zones
  const flowerZones = [
    [24,5],[25,5],[27,5],[28,5],[24,6],[25,6],[27,6],[28,6],[24,7],[25,7],[27,7],[28,7],
    [13,19],[14,19],[15,19],[16,19],[17,19],[14,20],[15,20],
    [23,18],[24,18],[24,19],[36,16],[37,16],[37,17],[38,17]
  ];
  for (const [fx, fy] of flowerZones) if (grid[fy][fx] === 'grass') grid[fy][fx] = 'grass_flower';

  const cloverZones = [
    [16,16],[17,16],[18,16],[16,17],[17,17],[18,17],[19,17],[18,18],[19,18],
    [25,10],[26,11],[27,11],[28,11]
  ];
  for (const [cx, cy] of cloverZones) if (grid[cy][cx] === 'grass') grid[cy][cx] = 'grass_clover';

  const rootZones = [
    [5,5],[6,5],[9,4],[10,4],[12,4],[13,5],[16,7],[6,9],[11,10],
    [23,6],[29,6],[36,6],[36,13]
  ];
  for (const [rx, ry] of rootZones) if (grid[ry][rx] === 'grass') grid[ry][rx] = 'grass_root';

  const tallZones = [
    [25,16],[25,17],[25,18],[25,19],[26,20],[33,20],[34,19],[35,18],[35,17]
  ];
  for (const [tx, ty] of tallZones) if (grid[ty][tx] === 'grass') grid[ty][tx] = 'grass_tall';

  return grid;
}

export function buildQuietMeadowV3Props() {
  return [
    // B. Northwest — Lush Cherry Blossom Sanctuary (6 pink cherry + 3 green trees framing Rune Circle)
    { id: 'forest.object.r5_04', tx: 5.8, ty: 5.5, dw: 46, dh: 58, solid: { w: 18, h: 10 } },
    { id: 'nature.tree.cherry_blossom_03', tx: 8.2, ty: 4.3, dw: 44, dh: 56, solid: { w: 18, h: 10 } },
    { id: 'forest.object.r5_04', tx: 10.6, ty: 4.2, dw: 46, dh: 58, solid: { w: 18, h: 10 } },
    { id: 'forest.object.r5_01', tx: 12.8, ty: 4.1, dw: 44, dh: 54, solid: { w: 18, h: 10 } },
    { id: 'forest.object.r5_04', tx: 14.6, ty: 5.4, dw: 44, dh: 56, solid: { w: 18, h: 10 } },
    { id: 'nature.tree.cherry_blossom_03', tx: 17.0, ty: 6.8, dw: 40, dh: 50, solid: { w: 16, h: 10 } },
    { id: 'forest.object.r5_04', tx: 14.6, ty: 8.8, dw: 42, dh: 52, solid: { w: 16, h: 10 } },
    { id: 'forest.object.r5_01', tx: 4.6, ty: 8.0, dw: 44, dh: 52, solid: { w: 18, h: 10 } },
    { id: 'forest.object.r5_01', tx: 6.5, ty: 9.8, dw: 42, dh: 50, solid: { w: 16, h: 10 } },
    { id: 'forest.object.r5_04', tx: 9.2, ty: 10.4, dw: 42, dh: 52, solid: { w: 16, h: 10 } },

    // Ancient Rune Stones around unobstructed Stone Circle (cols 9..11, rows 6..8)
    { id: 'interactive.world_prop.item_2_02', tx: 9.8, ty: 6.2, dw: 18, dh: 26, solid: { w: 12, h: 8 } },
    { id: 'interactive.world_prop.item_2_02', tx: 11.7, ty: 7.4, dw: 18, dh: 26, solid: { w: 12, h: 8 } },
    { id: 'interactive.world_prop.item_2_01', tx: 8.6, ty: 7.3, dw: 16, dh: 22, solid: { w: 10, h: 8 } },
    { id: 'interactive.world_prop.item_2_01', tx: 11.1, ty: 6.0, dw: 16, dh: 22, solid: { w: 10, h: 8 } },
    { id: 'nature.rock.stone_04', tx: 9.2, ty: 8.4, dw: 14, dh: 12 },
    { id: 'nature.rock.stone_05', tx: 11.3, ty: 8.5, dw: 14, dh: 12 },
    { id: 'nature.petal.fallen_petals_01_02', tx: 7.4, ty: 6.5, dw: 18, dh: 12 },
    { id: 'nature.petal.fallen_petals_01_02', tx: 13.4, ty: 7.8, dw: 18, dh: 12 },
    { id: 'nature.petal.fallen_petals_01_02', tx: 10.2, ty: 11.2, dw: 16, dh: 12 },

    // Sanctuary Wooden Fence & Stone Wall
    { id: 'architecture.exterior.prop_01_02', tx: 6.0, ty: 11.2, dw: 26, dh: 14, solid: { w: 24, h: 8 } },
    { id: 'architecture.exterior.prop_01_02', tx: 7.5, ty: 11.2, dw: 26, dh: 14, solid: { w: 24, h: 8 } },
    { id: 'architecture.exterior.prop_02_02', tx: 4.8, ty: 10.7, dw: 10, dh: 18, solid: { w: 8, h: 8 } },
    { id: 'architecture.exterior.prop_01_03', tx: 17.5, ty: 11.2, dw: 36, dh: 16, solid: { w: 34, h: 10 } },
    { id: 'interactive.lighting_storage.item_4_01', tx: 13.2, ty: 11.4, dw: 16, dh: 24, solid: { w: 10, h: 8 } },

    // C. Northern Area — Flower Archway, Fences & Colorful Flower Clearing
    { id: 'architecture.exterior.prop_04_03', tx: 26.5, ty: 5.2, dw: 32, dh: 36, solid: { w: 8, h: 8 } },
    { id: 'architecture.exterior.prop_01_02', tx: 24.8, ty: 5.3, dw: 24, dh: 14, solid: { w: 22, h: 8 } },
    { id: 'architecture.exterior.prop_01_02', tx: 28.2, ty: 5.3, dw: 24, dh: 14, solid: { w: 22, h: 8 } },
    { id: 'forest.object.r5_01', tx: 23.5, ty: 6.2, dw: 42, dh: 50, solid: { w: 18, h: 10 } },
    { id: 'forest.object.r5_01', tx: 29.8, ty: 6.2, dw: 42, dh: 50, solid: { w: 18, h: 10 } },
    { id: 'nature.flower.wildflower_01', tx: 24.3, ty: 6.7, dw: 14, dh: 12 },
    { id: 'nature.flower.wildflower_02', tx: 28.5, ty: 6.7, dw: 14, dh: 12 },
    { id: 'nature.flower.wildflower_03', tx: 24.8, ty: 7.6, dw: 14, dh: 12 },
    { id: 'nature.flower.wildflower_04', tx: 28.1, ty: 7.6, dw: 14, dh: 12 },
    { id: 'nature.flower.wildflower_05', tx: 25.4, ty: 6.1, dw: 14, dh: 12 },
    { id: 'nature.flower.wildflower_01', tx: 27.6, ty: 6.1, dw: 14, dh: 12 },
    { id: 'forest.object.r7_04', tx: 29.4, ty: 8.1, dw: 18, dh: 16, solid: { w: 12, h: 8 } },

    // D. Central Area — Main Crossroads Signpost & Lantern
    { id: 'architecture.exterior.prop_06', tx: 22.0, ty: 13.5, dw: 16, dh: 20, solid: { w: 10, h: 8 } },
    { id: 'interactive.lighting_storage.item_4_01', tx: 23.1, ty: 12.6, dw: 16, dh: 24, solid: { w: 10, h: 8 } },
    { id: 'forest.object.r7_07', tx: 19.2, ty: 10.6, dw: 16, dh: 14, solid: { w: 10, h: 8 } },
    { id: 'forest.object.r7_07', tx: 26.2, ty: 11.4, dw: 16, dh: 14, solid: { w: 10, h: 8 } },

    // E. Eastern Area — Wooden Bridge, Resting Bench, Shade Tree & Stone Bridge Exit
    { id: 'architecture.exterior.prop_05_02', tx: 29.5, ty: 13.1, dw: 48, dh: 26 },
    { id: 'forest.object.r5_01', tx: 36.2, ty: 6.5, dw: 44, dh: 52, solid: { w: 18, h: 10 } },
    { id: 'interactive.lighting_storage.item_4_01', tx: 34.4, ty: 10.7, dw: 16, dh: 24, solid: { w: 10, h: 8 } },
    { id: 'forest.object.r5_01', tx: 36.8, ty: 13.4, dw: 44, dh: 52, solid: { w: 18, h: 10 } },
    { id: 'floating.object.r6_03', tx: 36.8, ty: 12.0, dw: 24, dh: 22 },
    { id: 'interactive.lighting_storage.item_4_05', tx: 35.6, ty: 14.9, dw: 26, dh: 22, solid: { w: 22, h: 10 } },
    { id: 'nature.flower.wildflower_05', tx: 37.8, ty: 15.2, dw: 14, dh: 12 },
    // Stone Bridge Exit Pillars & Parapets (cols 39..43, rows 10..12)
    { id: 'floating.object.r9_07', tx: 39.2, ty: 10.0, dw: 14, dh: 24, solid: { w: 10, h: 8 } },
    { id: 'floating.object.r9_07', tx: 39.2, ty: 13.0, dw: 14, dh: 24, solid: { w: 10, h: 8 } },
    { id: 'architecture.exterior.prop_01_03', tx: 41.4, ty: 9.9, dw: 36, dh: 14, solid: { w: 34, h: 8 } },
    { id: 'architecture.exterior.prop_01_03', tx: 41.4, ty: 12.9, dw: 36, dh: 14, solid: { w: 34, h: 8 } },

    // F. Southeast — Pond (Lilypads, Cattails, Shoreline Rocks, Mushrooms & SE Wildflowers)
    { id: 'nature.lilypad.lilypad_lotus_02_02', tx: 28.0, ty: 17.6, dw: 16, dh: 14 },
    { id: 'nature.lilypad.lilypad_lotus_03_02', tx: 31.8, ty: 18.2, dw: 16, dh: 14 },
    { id: 'nature.lilypad.lilypad_lotus_02_02', tx: 29.8, ty: 19.6, dw: 16, dh: 14 },
    { id: 'coast.object.r8_06', tx: 26.8, ty: 17.5, dw: 16, dh: 16 },
    { id: 'coast.object.r8_06', tx: 28.2, ty: 20.1, dw: 16, dh: 16 },
    { id: 'coast.object.r8_06', tx: 33.4, ty: 18.0, dw: 16, dh: 16 },
    { id: 'nature.rock.stone_01', tx: 27.0, ty: 20.6, dw: 16, dh: 14, solid: { w: 12, h: 8 } },
    { id: 'nature.rock.stone_02', tx: 32.2, ty: 20.4, dw: 16, dh: 14, solid: { w: 12, h: 8 } },
    { id: 'nature.rock.stone_03', tx: 33.8, ty: 16.5, dw: 14, dh: 12, solid: { w: 10, h: 8 } },
    { id: 'nature.mushroom.red_mushroom_01_02', tx: 24.5, ty: 20.2, dw: 14, dh: 12 },
    { id: 'nature.flower.wildflower_02', tx: 35.6, ty: 17.5, dw: 14, dh: 12 },
    { id: 'nature.flower.wildflower_04', tx: 36.4, ty: 18.2, dw: 14, dh: 12 },

    // G. Southwest & Southern Meadow (Rowboat, Fence, Tree, Stone Wall & Coastal Rocks)
    { id: 'coast.object.r9_01', tx: 5.2, ty: 21.6, dw: 32, dh: 22, solid: { w: 26, h: 12 } },
    { id: 'nature.rock.stone_01', tx: 8.2, ty: 19.6, dw: 16, dh: 14, solid: { w: 12, h: 8 } },
    { id: 'architecture.exterior.prop_01_02', tx: 9.0, ty: 17.2, dw: 28, dh: 14, solid: { w: 26, h: 8 } },
    { id: 'forest.object.r5_01', tx: 16.0, ty: 19.8, dw: 42, dh: 50, solid: { w: 18, h: 10 } },
    { id: 'architecture.exterior.prop_01_03', tx: 16.2, ty: 21.4, dw: 38, dh: 16, solid: { w: 36, h: 10 } },
    { id: 'coast.object.r8_05', tx: 14.2, ty: 20.8, dw: 16, dh: 14 },
    { id: 'coast.object.r8_05', tx: 17.8, ty: 20.8, dw: 16, dh: 14 }
  ];
}
