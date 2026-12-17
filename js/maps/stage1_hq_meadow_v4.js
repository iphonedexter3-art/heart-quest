// Stage 1: The Quiet Meadow — V4/V5 Artistic Reconstruction (Versions A, B, C, D)
// Isolated test-only module (does NOT modify production maps).

export const STAGE1_V4_ASSET_IDS = [
  'forest.object.r5_01',
  'forest.object.r5_04',
  'forest.object.r7_01',
  'forest.object.r7_02',
  'forest.object.r7_03',
  'forest.object.r7_04',
  'forest.object.r7_05',
  'forest.object.r7_07',
  'forest.object.r7_08',
  'forest.object.r8_01',
  'forest.object.r8_02',
  'forest.object.r8_03',
  'forest.object.r8_04',
  'forest.object.r8_05',
  'forest.object.r8_06',
  'forest.object.r8_07',
  'forest.object.r8_09',
  'nature.tree.cherry_blossom_03',
  'nature.bush.shrub_01',
  'nature.bush.shrub_04',
  'nature.bush.shrub_05',
  'nature.flower.wildflower_01',
  'nature.flower.wildflower_02',
  'nature.flower.wildflower_03',
  'nature.flower.wildflower_04',
  'nature.flower.wildflower_05',
  'nature.mushroom.red_mushroom_01',
  'nature.mushroom.red_mushroom_01_02',
  'nature.petal.fallen_petals_01',
  'nature.petal.fallen_petals_02',
  'nature.petal.fallen_petals_01_02',
  'nature.petal.fallen_petals_02_02',
  'nature.grass_tuft.tuft_01_02',
  'nature.grass_tuft.tuft_01',
  'nature.grass_tuft.tuft_02',
  'nature.reed.cattail_01_02',
  'nature.reed.cattail_02_02',
  'nature.rock.stone_01',
  'nature.rock.stone_02',
  'nature.rock.stone_03',
  'nature.rock.stone_04',
  'nature.rock.stone_05',
  'nature.lilypad.lilypad_lotus_01_02',
  'nature.lilypad.lilypad_lotus_02_02',
  'nature.lilypad.lilypad_lotus_03',
  'nature.lilypad.lilypad_lotus_03_02',
  'nature.lilypad.lilypad_lotus_04',
  'nature.lilypad.lilypad_lotus_05',
  'nature.lilypad.lilypad_lotus_07',
  'coast.object.r7_09',
  'coast.object.r8_05',
  'coast.object.r8_06',
  'coast.object.r8_09',
  'coast.object.r8_10',
  'coast.object.r9_01',
  'coast.object.r9_04',
  'coast.object.r9_05',
  'coast.object.r9_07',
  'coast.object.r9_08',
  'coast.object.r9_09',
  'floating.object.r6_03',
  'floating.object.r8_09',
  'floating.object.r9_07',
  'architecture.exterior.prop_01_02',
  'architecture.exterior.prop_01_03',
  'architecture.exterior.prop_02_02',
  'architecture.exterior.prop_04_03',
  'architecture.exterior.prop_05_02',
  'architecture.exterior.prop_06',
  'interactive.garden_mail.item_3_06',
  'interactive.lighting_storage.item_4_01',
  'interactive.lighting_storage.item_4_05',
  'interactive.world_prop.item_2_01',
  'interactive.world_prop.item_2_02',
  'interactive.world_prop.item_2_04'
];

export const STAGE1_V4_ANIM_IDS = [
  'animation.nature.cherry_petals_01',
  'animation.nature.fireflies_01'
];

export const QUIET_MEADOW_V4_META = {
  cols: 44,
  rows: 26,
  tileSize: 16,
  spawn: { x: 112, y: 214 },
  companionSpawn: { x: 132, y: 218 },
  exit: { x: 648, y: 176 },
  interactables: [
    { id: 'rune_circle', label: 'Ancient Rune Circle', x: 168, y: 118, radius: 26 },
    { id: 'archway', label: 'Flower Archway', x: 424, y: 84, radius: 24 },
    { id: 'signpost', label: 'Meadow Signpost', x: 358, y: 216, radius: 22 },
    { id: 'bench', label: 'Willow Resting Bench', x: 564, y: 234, radius: 24 },
    { id: 'picnic', label: 'Meadow Picnic Blanket', x: 344, y: 314, radius: 26 },
    { id: 'rowboat', label: 'Wooden Rowboat', x: 86, y: 344, radius: 26 }
  ]
};

export function buildQuietMeadowV4Props(version = 'E') {
  const isB = version === 'B' || version === 'C' || version === 'D' || version === 'E';
  const isC = version === 'C';
  const isD = version === 'D' || version === 'E';
  const isE = version === 'E';
  const tScale = isB ? 1.0 : 0.78;

  const props = [
    // === 1. CHERRY BLOSSOM SANCTUARY (NW) ===
    { id: 'forest.object.r5_01', x: 74,  y: 120, dw: Math.round(56 * tScale), dh: Math.round(65 * tScale), solid: { w: 18, h: 10 }, shadow: 20 },
    { id: 'forest.object.r5_04', x: 102, y: 92,  dw: Math.round(54 * tScale), dh: Math.round(68 * tScale), solid: { w: 18, h: 10 }, shadow: 20 },
    { id: 'nature.tree.cherry_blossom_03', x: 138, y: 80, dw: Math.round(44 * tScale), dh: Math.round(66 * tScale), solid: { w: 16, h: 10 }, shadow: 18 },
    { id: 'forest.object.r5_04', x: 166, y: 82,  dw: Math.round(54 * tScale), dh: Math.round(68 * tScale), solid: { w: 18, h: 10 }, shadow: 20 },
    { id: 'forest.object.r5_01', x: 196, y: 78,  dw: Math.round(56 * tScale), dh: Math.round(65 * tScale), solid: { w: 18, h: 10 }, shadow: 20 },
    { id: 'forest.object.r5_04', x: 234, y: 90,  dw: Math.round(54 * tScale), dh: Math.round(68 * tScale), solid: { w: 18, h: 10 }, shadow: 20 },
    { id: 'forest.object.r5_04', x: 104, y: 146, dw: Math.round(52 * tScale), dh: Math.round(65 * tScale), solid: { w: 18, h: 10 }, shadow: 18 },
    { id: 'forest.object.r5_01', x: 122, y: 168, dw: Math.round(52 * tScale), dh: Math.round(60 * tScale), solid: { w: 16, h: 10 }, shadow: 18 },
    { id: 'forest.object.r5_04', x: 158, y: 174, dw: Math.round(48 * tScale), dh: Math.round(60 * tScale), solid: { w: 16, h: 10 }, shadow: 18 },

    // Ancient Rune Circle (168, 118)
    { id: 'interactive.world_prop.item_2_02', x: 166, y: 104, dw: 20, dh: 32, solid: { w: 12, h: 8 } },
    { id: 'interactive.world_prop.item_2_02', x: 194, y: 124, dw: 19, dh: 30, solid: { w: 12, h: 8 } },
    { id: 'interactive.world_prop.item_2_01', x: 142, y: 118, dw: 17, dh: 28, solid: { w: 10, h: 8 } },
    { id: 'interactive.world_prop.item_2_01', x: 186, y: 108, dw: 16, dh: 26, solid: { w: 10, h: 8 } },

    // Sanctuary Wooden Fence, Stone Wall & Lantern
    { id: 'architecture.exterior.prop_01_02', x: 96,  y: 194, dw: 36, dh: 10, solid: { w: 34, h: 8 } },
    { id: 'architecture.exterior.prop_01_02', x: 130, y: 194, dw: 36, dh: 10, solid: { w: 34, h: 8 } },
    { id: 'architecture.exterior.prop_02_02', x: 78,  y: 188, dw: 9,  dh: 18, solid: { w: 8, h: 8 } },
    { id: 'architecture.exterior.prop_01_03', x: 268, y: 178, dw: 46, dh: 14, solid: { w: 44, h: 10 } },
    { id: 'interactive.lighting_storage.item_4_01', x: 214, y: 176, dw: 16, dh: 28, solid: { w: 10, h: 8 } },

    // === 3. NORTHERN FLOWER GARDEN & ARCHWAY ===
    { id: 'architecture.exterior.prop_04_03', x: 424, y: 84, dw: 34, dh: 46, solid: { w: 8, h: 8 } },
    { id: 'architecture.exterior.prop_01_02', x: 394, y: 85, dw: 30, dh: 9, solid: { w: 28, h: 8 } },
    { id: 'architecture.exterior.prop_01_02', x: 454, y: 85, dw: 30, dh: 9, solid: { w: 28, h: 8 } },
    { id: 'forest.object.r5_01', x: 382, y: 98,  dw: Math.round(52 * tScale), dh: Math.round(60 * tScale), solid: { w: 18, h: 10 }, shadow: 18 },
    { id: 'forest.object.r5_01', x: 468, y: 102, dw: Math.round(52 * tScale), dh: Math.round(60 * tScale), solid: { w: 18, h: 10 }, shadow: 18 },

    // === 4. CENTRAL MEADOW CROSSROADS ===
    { id: 'architecture.exterior.prop_06', x: 356, y: 216, dw: 18, dh: 26, solid: { w: 10, h: 8 } },
    { id: 'interactive.lighting_storage.item_4_01', x: 374, y: 204, dw: 16, dh: 28, solid: { w: 10, h: 8 } },

    // === 7. EASTERN BRIDGE GARDEN & WILLOW RESTING AREA ===
    { id: 'architecture.exterior.prop_05_02', x: 468, y: 216, dw: 52, dh: 42 },
    { id: 'forest.object.r5_01', x: 582, y: 112, dw: Math.round(56 * tScale), dh: Math.round(65 * tScale), solid: { w: 18, h: 10 }, shadow: 20 },
    { id: 'interactive.lighting_storage.item_4_01', x: 544, y: 168, dw: 16, dh: 28, solid: { w: 10, h: 8 } },
    { id: 'forest.object.r5_01', x: 598, y: 214, dw: Math.round(56 * tScale), dh: Math.round(65 * tScale), solid: { w: 18, h: 10 }, shadow: 20 },
    { id: 'interactive.lighting_storage.item_4_05', x: 564, y: 236, dw: 26, dh: 26, solid: { w: 22, h: 10 } },
    { id: 'floating.object.r9_07', x: 626, y: 158, dw: 14, dh: 30, solid: { w: 10, h: 8 } },
    { id: 'floating.object.r9_07', x: 626, y: 204, dw: 14, dh: 30, solid: { w: 10, h: 8 } },
    { id: 'architecture.exterior.prop_01_03', x: 664, y: 158, dw: 48, dh: 15, solid: { w: 46, h: 8 } },
    { id: 'architecture.exterior.prop_01_03', x: 664, y: 202, dw: 48, dh: 15, solid: { w: 46, h: 8 } },

    // === 6. POND SANCTUARY (SE) ===
    { id: 'nature.lilypad.lilypad_lotus_02_02', x: 448, y: 284, dw: 18, dh: 24, layer: isD ? 'ground' : undefined },
    { id: 'nature.lilypad.lilypad_lotus_03_02', x: 504, y: 296, dw: 18, dh: 24, layer: isD ? 'ground' : undefined },
    { id: 'coast.object.r8_06', x: 430, y: 290, dw: 18, dh: 18 },
    { id: 'coast.object.r8_06', x: 454, y: 332, dw: 18, dh: 18 },
    { id: 'coast.object.r8_06', x: 528, y: 294, dw: 18, dh: 18 },

    // === 8. SOUTHWESTERN BEACH COVE & SOUTHERN MEADOW ===
    { id: 'coast.object.r9_01', x: 86,  y: 344, dw: 40, dh: 26, solid: { w: 32, h: 14 } },
    { id: 'architecture.exterior.prop_01_02', x: 136, y: 268, dw: 40, dh: 11, solid: { w: 38, h: 8 } },
    { id: 'forest.object.r5_01', x: 248, y: 318, dw: Math.round(54 * tScale), dh: Math.round(62 * tScale), solid: { w: 18, h: 10 }, shadow: 20 },
    { id: 'architecture.exterior.prop_01_03', x: 256, y: 344, dw: 52, dh: 16, solid: { w: 50, h: 10 } }
  ];

  // VERSION B+: Expanded Sanctuary Grove, Bushes, Pond Rocks & Garden Framing
  if (isB) {
    props.push(
      { id: 'nature.tree.cherry_blossom_03', x: 274, y: 108, dw: 40, dh: 60, solid: { w: 16, h: 10 }, shadow: 16 },
      { id: 'forest.object.r5_04', x: 246, y: 142, dw: 50, dh: 63, solid: { w: 18, h: 10 }, shadow: 18 },
      { id: 'nature.tree.cherry_blossom_03', x: 274, y: 150, dw: 36, dh: 54, solid: { w: 14, h: 10 }, shadow: 14 },
      { id: 'forest.object.r7_07', x: 76,  y: 134, dw: 18, dh: 16, solid: { w: 12, h: 8 } },
      { id: 'forest.object.r7_07', x: 222, y: 152, dw: 18, dh: 16, solid: { w: 12, h: 8 } },
      { id: 'forest.object.r7_07', x: 294, y: 170, dw: 20, dh: 18, solid: { w: 12, h: 8 } },
      { id: 'interactive.world_prop.item_2_01', x: 144, y: 138, dw: 16, dh: 26, solid: { w: 10, h: 8 } },
      { id: 'interactive.world_prop.item_2_01', x: 184, y: 140, dw: 16, dh: 26, solid: { w: 10, h: 8 } },
      { id: 'nature.rock.stone_04', x: 158, y: 140, dw: 16, dh: 13 },
      { id: 'nature.rock.stone_05', x: 176, y: 140, dw: 16, dh: 13 },
      { id: 'forest.object.r5_01', x: 354, y: 108, dw: 44, dh: 52, solid: { w: 16, h: 10 }, shadow: 16 },
      { id: 'forest.object.r7_04', x: 392, y: 126, dw: 20, dh: 16, solid: { w: 12, h: 8 } },
      { id: 'forest.object.r7_07', x: 454, y: 128, dw: 18, dh: 16, solid: { w: 12, h: 8 } },
      { id: 'nature.flower.wildflower_01', x: 398, y: 106, dw: 24, dh: 22 },
      { id: 'nature.flower.wildflower_02', x: 448, y: 106, dw: 24, dh: 22 },
      { id: 'nature.flower.wildflower_03', x: 404, y: 118, dw: 22, dh: 18 },
      { id: 'nature.flower.wildflower_04', x: 442, y: 118, dw: 22, dh: 16 },
      { id: 'nature.lilypad.lilypad_lotus_02_02', x: 484, y: 318, dw: 18, dh: 24, layer: isD ? 'ground' : undefined },
      { id: 'nature.rock.stone_01', x: 438, y: 336, dw: 18, dh: 16, solid: { w: 12, h: 8 } },
      { id: 'nature.rock.stone_02', x: 518, y: 326, dw: 18, dh: 16, solid: { w: 12, h: 8 } },
      { id: 'nature.rock.stone_03', x: 534, y: 274, dw: 24, dh: 21, solid: { w: 10, h: 8 } },
      { id: 'nature.rock.stone_01', x: 126, y: 306, dw: 20, dh: 18, solid: { w: 14, h: 8 } },
      { id: 'forest.object.r7_07', x: 112, y: 304, dw: 18, dh: 16, solid: { w: 12, h: 8 } }
    );
  }

  // VERSION C ONLY (preserved for A/B/C comparison)
  if (isC) {
    props.push(
      { id: 'nature.petal.fallen_petals_01_02', x: 126, y: 106, dw: 22, dh: 16 },
      { id: 'nature.petal.fallen_petals_01_02', x: 198, y: 146, dw: 22, dh: 16 },
      { id: 'nature.petal.fallen_petals_01_02', x: 142, y: 176, dw: 20, dh: 15 },
      { id: 'nature.petal.fallen_petals_01_02', x: 186, y: 182, dw: 20, dh: 15 },
      { id: 'floating.object.r6_03', x: 598, y: 196, dw: 26, dh: 26 },
      { id: 'forest.object.r7_07', x: 404, y: 162, dw: 18, dh: 16, solid: { w: 12, h: 8 } },
      { id: 'forest.object.r7_07', x: 498, y: 166, dw: 18, dh: 16, solid: { w: 12, h: 8 } },
      { id: 'forest.object.r7_04', x: 516, y: 164, dw: 18, dh: 15, solid: { w: 12, h: 8 } },
      { id: 'nature.rock.stone_04', x: 294, y: 198, dw: 12, dh: 10 },
      { id: 'nature.rock.stone_05', x: 326, y: 228, dw: 12, dh: 10 },
      { id: 'nature.flower.wildflower_01', x: 386, y: 190, dw: 28, dh: 25 },
      { id: 'nature.flower.wildflower_03', x: 398, y: 198, dw: 28, dh: 25 },
      { id: 'coast.object.r8_05', x: 224, y: 332, dw: 20, dh: 16 },
      { id: 'coast.object.r8_05', x: 274, y: 332, dw: 20, dh: 16 },
      { id: 'nature.flower.wildflower_02', x: 236, y: 274, dw: 28, dh: 25 },
      { id: 'nature.flower.wildflower_04', x: 256, y: 282, dw: 28, dh: 25 },
      { id: 'nature.flower.wildflower_05', x: 264, y: 268, dw: 28, dh: 25 },
      { id: 'nature.mushroom.red_mushroom_01_02', x: 404, y: 328, dw: 14, dh: 12 },
      { id: 'nature.mushroom.red_mushroom_01_02', x: 416, y: 334, dw: 12, dh: 10 },
      { id: 'forest.object.r7_04', x: 402, y: 268, dw: 18, dh: 15, solid: { w: 12, h: 8 } },
      { id: 'forest.object.r7_07', x: 544, y: 326, dw: 18, dh: 16, solid: { w: 12, h: 8 } },
      { id: 'nature.flower.wildflower_01', x: 562, y: 308, dw: 28, dh: 25 },
      { id: 'nature.flower.wildflower_02', x: 574, y: 314, dw: 28, dh: 25 },
      { id: 'nature.flower.wildflower_05', x: 566, y: 324, dw: 28, dh: 25 },
      { id: 'nature.flower.wildflower_05', x: 386, y: 112, dw: 28, dh: 25 },
      { id: 'nature.flower.wildflower_01', x: 458, y: 114, dw: 28, dh: 25 },
      { id: 'nature.flower.wildflower_01', x: 210, y: 266, dw: 26, dh: 24 },
      { id: 'nature.flower.wildflower_03', x: 228, y: 282, dw: 26, dh: 24 },
      { id: 'nature.flower.wildflower_04', x: 316, y: 274, dw: 26, dh: 24 },
      { id: 'nature.flower.wildflower_02', x: 368, y: 318, dw: 26, dh: 24 },
      { id: 'nature.flower.wildflower_05', x: 382, y: 304, dw: 26, dh: 24 }
    );
  }

  // VERSION D (V5): Handcrafted 8-Region Layered Environmental Composition
  if (isD) {
    props.push(
      // --- 1. CHERRY BLOSSOM SANCTUARY (ground petals, smaller cherry trees, root mushrooms & ferns) ---
      { id: 'nature.petal.fallen_petals_01_02', x: 128, y: 108, dw: 24, dh: 19, layer: 'ground' },
      { id: 'nature.petal.fallen_petals_01_02', x: 198, y: 148, dw: 24, dh: 19, layer: 'ground' },
      { id: 'nature.petal.fallen_petals_01_02', x: 144, y: 178, dw: 22, dh: 17, layer: 'ground' },
      { id: 'nature.petal.fallen_petals_01_02', x: 186, y: 184, dw: 22, dh: 17, layer: 'ground' },
      { id: 'nature.bush.shrub_01', x: 212, y: 114, dw: 36, dh: 34, solid: { w: 12, h: 8 }, shadow: 12 },
      { id: 'nature.bush.shrub_04', x: 82,  y: 158, dw: 30, dh: 42, solid: { w: 12, h: 8 }, shadow: 12 },
      { id: 'forest.object.r8_04', x: 108, y: 154, dw: 16, dh: 15 },
      { id: 'forest.object.r8_05', x: 236, y: 148, dw: 16, dh: 15 },
      { id: 'forest.object.r8_01', x: 132, y: 142, dw: 18, dh: 15 },
      { id: 'nature.grass_tuft.tuft_01', x: 230, y: 178, dw: 16, dh: 21 },
      { id: 'forest.object.r8_07', x: 256, y: 186, dw: 16, dh: 16 },

      // --- 2. WESTERN EXPLORATION GROVE (around spawn & SW-N, clear walking path) ---
      { id: 'forest.object.r8_06', x: 88,  y: 200, dw: 20, dh: 17 },
      { id: 'nature.grass_tuft.tuft_02', x: 148, y: 198, dw: 22, dh: 18 },
      { id: 'forest.object.r7_01', x: 112, y: 256, dw: 36, dh: 23, solid: { w: 28, h: 10 } },
      { id: 'forest.object.r7_02', x: 174, y: 266, dw: 28, dh: 19, solid: { w: 18, h: 10 } },
      { id: 'forest.object.r8_02', x: 154, y: 274, dw: 22, dh: 17 },
      { id: 'forest.object.r8_07', x: 190, y: 268, dw: 17, dh: 17 },
      { id: 'nature.petal.fallen_petals_02', x: 94, y: 264, dw: 18, dh: 21 },
      { id: 'nature.reed.cattail_01_02', x: 122, y: 278, dw: 15, dh: 13 },

      // --- 3. NORTHERN FLOWER GARDEN (planters, multi-species flowerbeds, shrubs & boulder) ---
      { id: 'interactive.garden_mail.item_3_06', x: 398, y: 94, dw: 24, dh: 20, solid: { w: 18, h: 8 } },
      { id: 'interactive.garden_mail.item_3_06', x: 450, y: 94, dw: 24, dh: 20, solid: { w: 18, h: 8 } },
      { id: 'nature.petal.fallen_petals_01', x: 374, y: 114, dw: 20, dh: 22 },
      { id: 'nature.petal.fallen_petals_02', x: 386, y: 124, dw: 19, dh: 22 },
      { id: 'nature.grass_tuft.tuft_02', x: 462, y: 114, dw: 23, dh: 18 },
      { id: 'forest.object.r8_06', x: 446, y: 132, dw: 21, dh: 18 },
      { id: 'forest.object.r8_07', x: 408, y: 132, dw: 18, dh: 18 },
      { id: 'forest.object.r8_03', x: 368, y: 132, dw: 18, dh: 15 },
      { id: 'nature.bush.shrub_04', x: 332, y: 94, dw: 32, dh: 44, solid: { w: 12, h: 8 }, shadow: 12 },
      { id: 'nature.grass_tuft.tuft_01', x: 344, y: 118, dw: 17, dh: 22 },

      // --- 4. CENTRAL MEADOW (3 deliberate vegetation islands + crossroads discovery, wide clear paths) ---
      // NW-Central Meadow Island (285..325, 118..162)
      { id: 'nature.bush.shrub_05', x: 304, y: 142, dw: 36, dh: 52, solid: { w: 14, h: 10 }, shadow: 15 },
      { id: 'forest.object.r7_08', x: 282, y: 146, dw: 20, dh: 17, solid: { w: 12, h: 8 } },
      { id: 'nature.grass_tuft.tuft_01', x: 324, y: 152, dw: 18, dh: 23 },
      { id: 'forest.object.r8_07', x: 294, y: 156, dw: 17, dh: 17 },
      { id: 'nature.reed.cattail_01_02', x: 318, y: 134, dw: 15, dh: 13 },

      // Crossroads Discovery (330..405, 165..232)
      { id: 'nature.lilypad.lilypad_lotus_03', x: 342, y: 226, dw: 20, dh: 16, layer: 'ground' },
      { id: 'forest.object.r8_01', x: 366, y: 224, dw: 18, dh: 15 },
      { id: 'forest.object.r8_07', x: 386, y: 192, dw: 17, dh: 17 },
      { id: 'nature.petal.fallen_petals_02', x: 400, y: 184, dw: 19, dh: 22 },
      { id: 'forest.object.r7_07', x: 404, y: 162, dw: 18, dh: 16, solid: { w: 12, h: 8 } },
      { id: 'nature.rock.stone_04', x: 292, y: 194, dw: 16, dh: 13 },
      { id: 'nature.flower.wildflower_03', x: 320, y: 230, dw: 18, dh: 15 },

      // Mid-South Meadow Island (285..380, 248..288)
      { id: 'forest.object.r7_02', x: 326, y: 268, dw: 28, dh: 19, solid: { w: 18, h: 10 } },
      { id: 'forest.object.r8_04', x: 312, y: 274, dw: 17, dh: 15 },
      { id: 'nature.petal.fallen_petals_02', x: 346, y: 274, dw: 20, dh: 23 },
      { id: 'forest.object.r8_02', x: 362, y: 264, dw: 22, dh: 17 },
      { id: 'forest.object.r7_05', x: 296, y: 258, dw: 20, dh: 16, solid: { w: 14, h: 8 } },
      { id: 'nature.grass_tuft.tuft_01', x: 284, y: 274, dw: 17, dh: 22 },
      { id: 'nature.flower.wildflower_03', x: 336, y: 252, dw: 18, dh: 15 },

      // --- 5. SOUTHERN RESTING MEADOW (Oak Bower + Picnic Blanket Clearing) ---
      // Southern Oak & Flower Bower (200..280, 275..345)
      { id: 'coast.object.r8_05', x: 222, y: 332, dw: 20, dh: 16 },
      { id: 'coast.object.r8_05', x: 276, y: 332, dw: 20, dh: 16 },
      { id: 'forest.object.r8_05', x: 236, y: 322, dw: 16, dh: 15 },
      { id: 'forest.object.r8_06', x: 212, y: 294, dw: 21, dh: 18 },
      { id: 'nature.petal.fallen_petals_01', x: 228, y: 282, dw: 20, dh: 22 },
      { id: 'forest.object.r8_01', x: 268, y: 314, dw: 19, dh: 16 },
      { id: 'nature.reed.cattail_02_02', x: 200, y: 324, dw: 15, dh: 15 },

      // Romantic Picnic Clearing (312..392, 294..346)
      { id: 'interactive.world_prop.item_2_04', x: 344, y: 326, dw: 40, dh: 24, layer: 'ground' },
      { id: 'nature.bush.shrub_04', x: 378, y: 314, dw: 32, dh: 44, solid: { w: 12, h: 8 }, shadow: 12 },
      { id: 'interactive.lighting_storage.item_4_01', x: 318, y: 312, dw: 15, dh: 26, solid: { w: 10, h: 8 } },
      { id: 'nature.grass_tuft.tuft_02', x: 368, y: 334, dw: 22, dh: 18 },
      { id: 'forest.object.r8_07', x: 314, y: 336, dw: 17, dh: 17 },
      { id: 'forest.object.r8_03', x: 390, y: 328, dw: 18, dh: 15 },

      // --- 6. POND SANCTUARY (SE: lotuses, reeds, boulders, mushrooms & flower bank) ---
      { id: 'nature.lilypad.lilypad_lotus_04', x: 462, y: 278, dw: 20, dh: 17, layer: 'ground' },
      { id: 'nature.lilypad.lilypad_lotus_05', x: 492, y: 316, dw: 22, dh: 19, layer: 'ground' },
      { id: 'nature.lilypad.lilypad_lotus_07', x: 452, y: 314, dw: 20, dh: 16, layer: 'ground' },
      { id: 'nature.reed.cattail_01_02', x: 422, y: 268, dw: 16, dh: 14 },
      { id: 'nature.reed.cattail_02_02', x: 526, y: 314, dw: 16, dh: 16 },
      { id: 'nature.lilypad.lilypad_lotus_01_02', x: 406, y: 328, dw: 18, dh: 14 },
      { id: 'forest.object.r8_04', x: 420, y: 336, dw: 16, dh: 15 },
      { id: 'forest.object.r7_04', x: 404, y: 266, dw: 20, dh: 16, solid: { w: 12, h: 8 } },
      { id: 'forest.object.r7_07', x: 544, y: 326, dw: 18, dh: 16, solid: { w: 12, h: 8 } },
      { id: 'nature.petal.fallen_petals_01', x: 552, y: 294, dw: 20, dh: 22 },
      { id: 'nature.petal.fallen_petals_02', x: 566, y: 302, dw: 19, dh: 22 },
      { id: 'forest.object.r8_06', x: 548, y: 312, dw: 20, dh: 17 },
      { id: 'forest.object.r8_02', x: 540, y: 260, dw: 22, dh: 17 },

      // --- 7. EASTERN BRIDGE GARDEN (bridge framing, NE oak cluster & willow nook) ---
      { id: 'forest.object.r7_07', x: 498, y: 166, dw: 18, dh: 16, solid: { w: 12, h: 8 } },
      { id: 'forest.object.r7_04', x: 516, y: 164, dw: 18, dh: 15, solid: { w: 12, h: 8 } },
      { id: 'forest.object.r8_01', x: 494, y: 228, dw: 18, dh: 15 },
      { id: 'nature.grass_tuft.tuft_01', x: 512, y: 224, dw: 16, dh: 21 },
      { id: 'nature.bush.shrub_04', x: 612, y: 122, dw: 28, dh: 39, solid: { w: 12, h: 8 }, shadow: 11 },
      { id: 'forest.object.r7_05', x: 566, y: 126, dw: 18, dh: 14, solid: { w: 12, h: 8 } },
      { id: 'forest.object.r8_07', x: 598, y: 132, dw: 16, dh: 16 },
      { id: 'floating.object.r6_03', x: 598, y: 196, dw: 26, dh: 26 },
      { id: 'interactive.garden_mail.item_3_06', x: 584, y: 242, dw: 22, dh: 18, solid: { w: 16, h: 8 } },
      { id: 'nature.petal.fallen_petals_01', x: 604, y: 246, dw: 18, dh: 20 },

      // --- 8. SOUTHWESTERN BEACH COVE & COASTAL DETAILS ---
      { id: 'coast.object.r7_09', x: 114, y: 332, dw: 24, dh: 18, solid: { w: 12, h: 8 } },
      { id: 'coast.object.r8_09', x: 86,  y: 308, dw: 24, dh: 17, solid: { w: 18, h: 8 } },
      { id: 'coast.object.r8_10', x: 150, y: 332, dw: 21, dh: 15 },
      { id: 'coast.object.r9_04', x: 68,  y: 272, dw: 20, dh: 16, solid: { w: 14, h: 8 } },
      { id: 'coast.object.r9_05', x: 172, y: 342, dw: 22, dh: 18, solid: { w: 14, h: 8 } },
      { id: 'coast.object.r9_07', x: 116, y: 344, dw: 15, dh: 14, layer: 'ground' },
      { id: 'coast.object.r9_08', x: 72,  y: 336, dw: 15, dh: 13, layer: 'ground' },
      { id: 'coast.object.r9_09', x: 136, y: 344, dw: 18, dh: 12, layer: 'ground' },
      { id: 'coast.object.r8_05', x: 96,  y: 294, dw: 19, dh: 15 },
      // Extra coastal rocks & shells around N/E/S beaches
      { id: 'coast.object.r9_07', x: 352, y: 348, dw: 14, dh: 13, layer: 'ground' },
      { id: 'coast.object.r9_04', x: 568, y: 336, dw: 19, dh: 15, solid: { w: 12, h: 8 } },
      { id: 'coast.object.r9_08', x: 630, y: 122, dw: 14, dh: 12, layer: 'ground' },
      { id: 'coast.object.r8_09', x: 306, y: 66,  dw: 22, dh: 15, solid: { w: 16, h: 8 } }
    );
  }


  // VERSION E (V6): Transitional Blending & Landmark Cohesion Refinements (no clutter)
  if (isE) {
    props.push(
      // Sanctuary soft petal & grass-tuft edge blending
      { id: 'nature.petal.fallen_petals_02_02', x: 162, y: 158, dw: 10, dh: 9, layer: 'ground' },
      { id: 'nature.petal.fallen_petals_02_02', x: 184, y: 166, dw: 10, dh: 9, layer: 'ground' },
      { id: 'nature.petal.fallen_petals_02_02', x: 120, y: 184, dw: 10, dh: 9, layer: 'ground' },
      { id: 'nature.grass_tuft.tuft_01_02', x: 196, y: 174, dw: 14, dh: 12 },
      // Northern Archway fence-corner blending (green grass tufts)
      { id: 'nature.reed.cattail_01_02', x: 378, y: 90, dw: 14, dh: 12 },
      { id: 'nature.reed.cattail_01_02', x: 470, y: 90, dw: 14, dh: 12 },
      // Crossroads & Central Meadow transitional tufts
      { id: 'nature.reed.cattail_01_02', x: 348, y: 204, dw: 14, dh: 12 },
      { id: 'nature.reed.cattail_01_02', x: 280, y: 222, dw: 14, dh: 12 },
      // Southern Picnic Area edge blending
      { id: 'nature.reed.cattail_01_02', x: 326, y: 334, dw: 14, dh: 12 },
      { id: 'nature.reed.cattail_01_02', x: 358, y: 310, dw: 14, dh: 12 },
      // Northern beach driftwood companion shell (avoiding isolated prop)
      { id: 'coast.object.r9_07', x: 322, y: 68, dw: 13, dh: 12, layer: 'ground' }
    );
  }

  return props;
}
