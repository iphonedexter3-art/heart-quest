// Stage 1: The Quiet Meadow — Production V5/V6 Integration (44x26)
// Uses TerrainAutotilerV4 (continuous SDF coastline, dithered meadow grass, animated ripples)
// paired with the verified 8-region asset composition from assets/heartquest/catalogue/.
import { TerrainAutotilerV4 } from '../autotiler_v4.js';
// Custom Nano Banana Top-Down Wooden Bridge (56x43 native ratio, embedded RGBA)
const BRIDGE_V2_DECK_SRC = 'data:image/png;base64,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';
const BRIDGE_V2_RAIL_SRC = 'data:image/png;base64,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';
let _bridgeV2DeckImg = null;
let _bridgeV2RailImg = null;
function getBridgeV2Images() {
  if (!_bridgeV2DeckImg) {
    _bridgeV2DeckImg = new Image();
    _bridgeV2DeckImg.src = BRIDGE_V2_DECK_SRC;
  }
  if (!_bridgeV2RailImg) {
    _bridgeV2RailImg = new Image();
    _bridgeV2RailImg.src = BRIDGE_V2_RAIL_SRC;
  }
  return { deck: _bridgeV2DeckImg, rail: _bridgeV2RailImg };
}


export const STAGE1_ASSET_IDS = [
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

export const STAGE1_ANIM_IDS = [
  'animation.nature.cherry_petals_01',
  'animation.nature.fireflies_01'
];

export const STAGE1_V5_META = {
  cols: 44,
  rows: 26,
  tileSize: 16,
  spawnSoufiane: { x: 112, y: 214 },
  spawnMarwa: { x: 132, y: 218 },
  exit: { x: 644, y: 160, w: 32, h: 36 },
  sign: { x: 348, y: 202, w: 16, h: 20 },
  creature: { x: 160, y: 110, w: 16, h: 16 },
  bench: { x: 550, y: 218, w: 28, h: 18 },
  archway: { x: 410, y: 66, w: 28, h: 24 },
  picnic: { x: 324, y: 312, w: 40, h: 24 },
  rowboat: { x: 66, y: 326, w: 40, h: 26 },
  pond: { x: 458, y: 266, w: 40, h: 30 },
  bridge: { x: 442, y: 186, w: 56, h: 43 },
  lantern: { x: 366, y: 188, w: 16, h: 24 }
};

function buildStage1V5Props(version = 'E') {
  const isB = version === 'B' || version === 'C' || version === 'D' || version === 'E';
  const isC = version === 'C';
  const isD = version === 'D' || version === 'E';
  const isE = version === 'E';
  const tScale = isB ? 1.0 : 0.78;

  const props = [
    // === 1. CHERRY BLOSSOM SANCTUARY (NW) ===
    { id: 'forest.object.r5_01', x: 74,  y: 120, dw: Math.round(56 * tScale), dh: Math.round(65 * tScale), colType: 'conditional', solid: { w: 12, h: 7 }, shadow: 20 },
    { id: 'forest.object.r5_04', x: 102, y: 92,  dw: Math.round(54 * tScale), dh: Math.round(68 * tScale), colType: 'conditional', solid: { w: 12, h: 7 }, shadow: 20 },
    { id: 'nature.tree.cherry_blossom_03', x: 138, y: 80, dw: Math.round(44 * tScale), dh: Math.round(66 * tScale), colType: 'conditional', solid: { w: 10, h: 7 }, shadow: 18 },
    { id: 'forest.object.r5_04', x: 166, y: 82,  dw: Math.round(54 * tScale), dh: Math.round(68 * tScale), colType: 'conditional', solid: { w: 12, h: 7 }, shadow: 20 },
    { id: 'forest.object.r5_01', x: 196, y: 78,  dw: Math.round(56 * tScale), dh: Math.round(65 * tScale), colType: 'conditional', solid: { w: 12, h: 7 }, shadow: 20 },
    { id: 'forest.object.r5_04', x: 234, y: 90,  dw: Math.round(54 * tScale), dh: Math.round(68 * tScale), colType: 'conditional', solid: { w: 12, h: 7 }, shadow: 20 },
    { id: 'forest.object.r5_04', x: 104, y: 146, dw: Math.round(52 * tScale), dh: Math.round(65 * tScale), colType: 'conditional', solid: { w: 12, h: 7 }, shadow: 18 },
    { id: 'forest.object.r5_01', x: 122, y: 168, dw: Math.round(52 * tScale), dh: Math.round(60 * tScale), colType: 'conditional', solid: { w: 12, h: 7 }, shadow: 18 },
    { id: 'forest.object.r5_04', x: 158, y: 174, dw: Math.round(48 * tScale), dh: Math.round(60 * tScale), colType: 'conditional', solid: { w: 12, h: 7 }, shadow: 18 },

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
    { id: 'architecture.exterior.prop_04_03', x: 424, y: 84, dw: 34, dh: 46, colType: 'conditional', extraSolid: [{ dx: -12, dy: -6, w: 5, h: 6 }, { dx: 7, dy: -6, w: 5, h: 6 }] },
    { id: 'architecture.exterior.prop_01_02', x: 394, y: 85, dw: 30, dh: 9, solid: { w: 28, h: 8 } },
    { id: 'architecture.exterior.prop_01_02', x: 454, y: 85, dw: 30, dh: 9, solid: { w: 28, h: 8 } },
    { id: 'forest.object.r5_01', x: 382, y: 98,  dw: Math.round(52 * tScale), dh: Math.round(60 * tScale), colType: 'conditional', solid: { w: 12, h: 7 }, shadow: 18 },
    { id: 'forest.object.r5_01', x: 468, y: 102, dw: Math.round(52 * tScale), dh: Math.round(60 * tScale), colType: 'conditional', solid: { w: 12, h: 7 }, shadow: 18 },

    // === 4. CENTRAL MEADOW CROSSROADS ===
    { id: 'architecture.exterior.prop_06', x: 356, y: 216, dw: 18, dh: 26, solid: { w: 10, h: 8 } },
    { id: 'interactive.lighting_storage.item_4_01', x: 374, y: 204, dw: 16, dh: 28, solid: { w: 10, h: 8 } },

    // === 7. EASTERN BRIDGE GARDEN & WILLOW RESTING AREA ===
    { id: 'custom.bridge_v2', x: 470, y: 229, dw: 58, dh: 46, colType: 'conditional', layer: 'bridge' },
    { id: 'forest.object.r5_01', x: 582, y: 112, dw: Math.round(56 * tScale), dh: Math.round(65 * tScale), colType: 'conditional', solid: { w: 12, h: 7 }, shadow: 20 },
    { id: 'interactive.lighting_storage.item_4_01', x: 544, y: 168, dw: 16, dh: 28, solid: { w: 10, h: 8 } },
    { id: 'forest.object.r5_01', x: 598, y: 214, dw: Math.round(56 * tScale), dh: Math.round(65 * tScale), colType: 'conditional', solid: { w: 12, h: 7 }, shadow: 20 },
    { id: 'interactive.lighting_storage.item_4_05', x: 564, y: 236, dw: 26, dh: 26, solid: { w: 22, h: 10 } },
    { id: 'floating.object.r9_07', x: 626, y: 158, dw: 14, dh: 30, solid: { w: 10, h: 8 } },
    { id: 'floating.object.r9_07', x: 626, y: 204, dw: 14, dh: 30, solid: { w: 10, h: 8 } },
    { id: 'architecture.exterior.prop_01_03', x: 664, y: 158, dw: 48, dh: 15, solid: { w: 46, h: 8 } },
    { id: 'architecture.exterior.prop_01_03', x: 664, y: 202, dw: 48, dh: 15, solid: { w: 46, h: 8 } },

    // === 6. POND SANCTUARY (SE) ===
    { id: 'nature.lilypad.lilypad_lotus_02_02', x: 448, y: 284, dw: 18, dh: 24, layer: isD ? 'ground' : undefined },
    { id: 'nature.lilypad.lilypad_lotus_03_02', x: 492, y: 288, dw: 18, dh: 24, layer: isD ? 'ground' : undefined, colType: 'walkable' },
    { id: 'coast.object.r8_06', x: 430, y: 290, dw: 18, dh: 18 },
    { id: 'coast.object.r8_06', x: 454, y: 332, dw: 18, dh: 18 },
    { id: 'coast.object.r8_06', x: 528, y: 294, dw: 18, dh: 18 },

    // === 8. SOUTHWESTERN BEACH COVE & SOUTHERN MEADOW ===
    { id: 'coast.object.r9_01', x: 86,  y: 344, dw: 40, dh: 26, solid: { w: 32, h: 14 } },
    { id: 'architecture.exterior.prop_01_02', x: 136, y: 268, dw: 40, dh: 11, solid: { w: 38, h: 8 } },
    { id: 'forest.object.r5_01', x: 248, y: 318, dw: Math.round(54 * tScale), dh: Math.round(62 * tScale), colType: 'conditional', solid: { w: 12, h: 7 }, shadow: 20 },
    { id: 'architecture.exterior.prop_01_03', x: 256, y: 344, dw: 52, dh: 16, solid: { w: 50, h: 10 } }
  ];

  // VERSION B+: Expanded Sanctuary Grove, Bushes, Pond Rocks & Garden Framing
  if (isB) {
    props.push(
      { id: 'nature.tree.cherry_blossom_03', x: 274, y: 108, dw: 40, dh: 60, colType: 'conditional', solid: { w: 10, h: 7 }, shadow: 16 },
      { id: 'forest.object.r5_04', x: 246, y: 142, dw: 50, dh: 63, colType: 'conditional', solid: { w: 12, h: 7 }, shadow: 18 },
      { id: 'nature.tree.cherry_blossom_03', x: 274, y: 150, dw: 36, dh: 54, colType: 'conditional', solid: { w: 10, h: 7 }, shadow: 14 },
      { id: 'forest.object.r7_07', x: 76,  y: 134, dw: 18, dh: 16, colType: 'walkable' },
      { id: 'forest.object.r7_07', x: 222, y: 152, dw: 18, dh: 16, colType: 'walkable' },
      { id: 'forest.object.r7_07', x: 294, y: 170, dw: 20, dh: 18, colType: 'walkable' },
      { id: 'interactive.world_prop.item_2_01', x: 144, y: 138, dw: 16, dh: 26, solid: { w: 10, h: 8 } },
      { id: 'interactive.world_prop.item_2_01', x: 184, y: 140, dw: 16, dh: 26, solid: { w: 10, h: 8 } },
      { id: 'nature.rock.stone_04', x: 158, y: 140, dw: 16, dh: 13 },
      { id: 'nature.rock.stone_05', x: 176, y: 140, dw: 16, dh: 13 },
      { id: 'forest.object.r5_01', x: 354, y: 108, dw: 44, dh: 52, colType: 'conditional', solid: { w: 12, h: 7 }, shadow: 16 },
      { id: 'forest.object.r7_04', x: 392, y: 126, dw: 20, dh: 16, colType: 'walkable' },
      { id: 'forest.object.r7_07', x: 454, y: 128, dw: 18, dh: 16, colType: 'walkable' },
      { id: 'nature.flower.wildflower_01', x: 398, y: 106, dw: 24, dh: 22 },
      { id: 'nature.flower.wildflower_02', x: 448, y: 106, dw: 24, dh: 22 },
      { id: 'nature.flower.wildflower_03', x: 404, y: 118, dw: 22, dh: 18 },
      { id: 'nature.flower.wildflower_04', x: 442, y: 118, dw: 22, dh: 16 },
      { id: 'nature.lilypad.lilypad_lotus_02_02', x: 484, y: 318, dw: 18, dh: 24, layer: isD ? 'ground' : undefined },
      { id: 'nature.rock.stone_01', x: 438, y: 336, dw: 18, dh: 16, solid: { w: 12, h: 8 } },
      { id: 'nature.rock.stone_02', x: 530, y: 294, dw: 18, dh: 16, colType: 'solid', solid: { w: 12, h: 8 } },
      { id: 'nature.rock.stone_03', x: 534, y: 274, dw: 24, dh: 21, solid: { w: 10, h: 8 } },
      { id: 'nature.rock.stone_01', x: 126, y: 306, dw: 20, dh: 18, solid: { w: 14, h: 8 } },
      { id: 'forest.object.r7_07', x: 112, y: 304, dw: 18, dh: 16, colType: 'walkable' }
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
      { id: 'forest.object.r7_07', x: 404, y: 162, dw: 18, dh: 16, colType: 'walkable' },
      { id: 'forest.object.r7_07', x: 506, y: 162, dw: 18, dh: 16, colType: 'walkable' },
      { id: 'forest.object.r7_04', x: 516, y: 164, dw: 18, dh: 15, colType: 'walkable' },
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
      { id: 'forest.object.r7_04', x: 402, y: 268, dw: 18, dh: 15, colType: 'walkable' },
      { id: 'forest.object.r7_07', x: 556, y: 294, dw: 18, dh: 16, colType: 'walkable' },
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
      { id: 'nature.bush.shrub_01', x: 212, y: 114, dw: 36, dh: 34, colType: 'conditional', solid: { w: 10, h: 7 }, shadow: 12 },
      { id: 'nature.bush.shrub_04', x: 82,  y: 158, dw: 30, dh: 42, colType: 'conditional', solid: { w: 10, h: 7 }, shadow: 12 },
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
      { id: 'nature.bush.shrub_04', x: 332, y: 94, dw: 32, dh: 44, colType: 'conditional', solid: { w: 10, h: 7 }, shadow: 12 },
      { id: 'nature.grass_tuft.tuft_01', x: 344, y: 118, dw: 17, dh: 22 },

      // --- 4. CENTRAL MEADOW (3 deliberate vegetation islands + crossroads discovery, wide clear paths) ---
      // NW-Central Meadow Island (285..325, 118..162)
      { id: 'nature.bush.shrub_05', x: 304, y: 142, dw: 36, dh: 52, colType: 'conditional', solid: { w: 11, h: 7 }, shadow: 15 },
      { id: 'forest.object.r7_08', x: 282, y: 146, dw: 20, dh: 17, colType: 'walkable' },
      { id: 'nature.grass_tuft.tuft_01', x: 324, y: 152, dw: 18, dh: 23 },
      { id: 'forest.object.r8_07', x: 294, y: 156, dw: 17, dh: 17 },
      { id: 'nature.reed.cattail_01_02', x: 318, y: 134, dw: 15, dh: 13 },

      // Crossroads Discovery (330..405, 165..232)
      { id: 'nature.lilypad.lilypad_lotus_03', x: 342, y: 226, dw: 20, dh: 16, layer: 'ground' },
      { id: 'forest.object.r8_01', x: 366, y: 224, dw: 18, dh: 15 },
      { id: 'forest.object.r8_07', x: 386, y: 192, dw: 17, dh: 17 },
      { id: 'nature.petal.fallen_petals_02', x: 400, y: 184, dw: 19, dh: 22 },
      { id: 'forest.object.r7_07', x: 404, y: 162, dw: 18, dh: 16, colType: 'walkable' },
      { id: 'nature.rock.stone_04', x: 292, y: 194, dw: 16, dh: 13 },
      { id: 'nature.flower.wildflower_03', x: 320, y: 230, dw: 18, dh: 15 },

      // Mid-South Meadow Island (285..380, 248..288)
      { id: 'forest.object.r7_02', x: 326, y: 268, dw: 28, dh: 19, solid: { w: 18, h: 10 } },
      { id: 'forest.object.r8_04', x: 312, y: 274, dw: 17, dh: 15 },
      { id: 'nature.petal.fallen_petals_02', x: 346, y: 274, dw: 20, dh: 23 },
      { id: 'forest.object.r8_02', x: 362, y: 264, dw: 22, dh: 17 },
      { id: 'forest.object.r7_05', x: 296, y: 258, dw: 20, dh: 16, colType: 'walkable' },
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
      { id: 'nature.bush.shrub_04', x: 378, y: 314, dw: 32, dh: 44, colType: 'conditional', solid: { w: 10, h: 7 }, shadow: 12 },
      { id: 'interactive.lighting_storage.item_4_01', x: 318, y: 312, dw: 15, dh: 26, solid: { w: 10, h: 8 } },
      { id: 'nature.grass_tuft.tuft_02', x: 368, y: 334, dw: 22, dh: 18 },
      { id: 'forest.object.r8_07', x: 314, y: 336, dw: 17, dh: 17 },
      { id: 'forest.object.r8_03', x: 390, y: 328, dw: 18, dh: 15 },

      // --- 6. POND SANCTUARY (SE: lotuses, reeds, boulders, mushrooms & flower bank) ---
      { id: 'nature.lilypad.lilypad_lotus_04', x: 462, y: 278, dw: 20, dh: 17, layer: 'ground' },
      { id: 'nature.lilypad.lilypad_lotus_05', x: 472, y: 310, dw: 22, dh: 19, layer: 'ground', colType: 'walkable' },
      { id: 'nature.lilypad.lilypad_lotus_07', x: 452, y: 314, dw: 20, dh: 16, layer: 'ground' },
      { id: 'nature.reed.cattail_01_02', x: 422, y: 268, dw: 16, dh: 14 },
      { id: 'nature.reed.cattail_02_02', x: 510, y: 280, dw: 16, dh: 16, colType: 'walkable' },
      { id: 'nature.lilypad.lilypad_lotus_01_02', x: 406, y: 328, dw: 18, dh: 14 },
      { id: 'forest.object.r8_04', x: 420, y: 336, dw: 16, dh: 15 },
      { id: 'forest.object.r7_04', x: 404, y: 266, dw: 20, dh: 16, colType: 'walkable' },
      { id: 'forest.object.r7_07', x: 556, y: 294, dw: 18, dh: 16, colType: 'walkable' },
      { id: 'nature.petal.fallen_petals_01', x: 552, y: 294, dw: 20, dh: 22 },
      { id: 'nature.petal.fallen_petals_02', x: 566, y: 302, dw: 19, dh: 22 },
      { id: 'forest.object.r8_06', x: 562, y: 278, dw: 20, dh: 17, colType: 'walkable' },
      { id: 'forest.object.r8_02', x: 540, y: 260, dw: 22, dh: 17 },

      // --- 7. EASTERN BRIDGE GARDEN (bridge framing, NE oak cluster & willow nook) ---
      { id: 'forest.object.r7_07', x: 506, y: 162, dw: 18, dh: 16, colType: 'walkable' },
      { id: 'forest.object.r7_04', x: 516, y: 164, dw: 18, dh: 15, colType: 'walkable' },
      { id: 'forest.object.r8_01', x: 506, y: 230, dw: 18, dh: 15 },
      { id: 'nature.grass_tuft.tuft_01', x: 512, y: 224, dw: 16, dh: 21 },
      { id: 'nature.bush.shrub_04', x: 612, y: 122, dw: 28, dh: 39, colType: 'conditional', solid: { w: 10, h: 7 }, shadow: 11 },
      { id: 'forest.object.r7_05', x: 566, y: 126, dw: 18, dh: 14, colType: 'walkable' },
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
      { id: 'coast.object.r9_04', x: 586, y: 306, dw: 19, dh: 15, colType: 'solid', solid: { w: 12, h: 8 } },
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

export const STAGE1_PROPS = buildStage1V5Props('E');

// Shared SDF helper so terrain rendering & tile collision grid always agree 1:1
export function buildStage1BlueprintGrid() {
  const cols = 44;
  const rows = 26;
  const tileSize = 16;
  const sdf = new TerrainAutotilerV4(cols * tileSize, rows * tileSize);
  const tiles = Array.from({ length: rows }, () => new Array(cols).fill(0));

  for (let ty = 0; ty < rows; ty++) {
    for (let tx = 0; tx < cols; tx++) {
      const wx = tx * tileSize + 8;
      const wy = ty * tileSize + 8;
      // Walkable East Stone Bridge Exit
      if (sdf._isStoneBridge(wx, wy)) {
        tiles[ty][tx] = 8;
        continue;
      }
      // Walkable Wooden Bridge deck over the river channel (matches prop_05_02)
      if (wx >= 440 && wx <= 500 && wy >= 186 && wy <= 226) {
        tiles[ty][tx] = 3;
        continue;
      }
      const { d, grassLimit } = sdf._islandMetrics(wx, wy);
      if (sdf.isWaterAt(wx, wy)) {
        tiles[ty][tx] = 1; // Solid connected water (ocean, river, lake, outflow)
      } else if (d > grassLimit) {
        tiles[ty][tx] = 4; // Walkable sand
      } else if (sdf._pathDist(wx, wy) <= 0) {
        tiles[ty][tx] = 2; // Walkable dirt path
      } else {
        tiles[ty][tx] = 0; // Walkable meadow grass
      }
    }
  }

  return { cols, rows, tiles };
}

export function getStage1WalkableZones() {
  // Dedicated walkable wooden bridge deck overriding underlying river water tiles
  return [
    { id: 'wooden_bridge_deck', x: 438, y: 192, w: 64, h: 28 }
  ];
}

export function getStage1BlueprintSolidBoxes() {
  const boxes = [];
  for (const p of STAGE1_PROPS) {
    // Explicit walkable props never generate physical collision
    if (p.colType === 'walkable') continue;
    // Never block the wooden bridge deck via generic sprite bounds
    if (p.id === 'architecture.exterior.prop_05_02' || p.id === 'custom.bridge_v2') continue;
    if (p.extraSolid) {
      for (const ex of p.extraSolid) {
        boxes.push({
          x: Math.round(p.x + ex.dx),
          y: Math.round(p.y + ex.dy),
          w: ex.w,
          h: ex.h,
          colType: p.colType || 'conditional'
        });
      }
      continue;
    }
    if (!p.solid) continue;
    boxes.push({
      x: Math.round(p.x - p.solid.w / 2),
      y: Math.round(p.y - p.solid.h),
      w: p.solid.w,
      h: p.solid.h,
      colType: p.colType || 'solid'
    });
  }
  // Thin bridge rail guards (keep characters on deck while keeping BOTH entrances wide open)
  boxes.push({ x: 444, y: 186, w: 52, h: 6, colType: 'conditional' }); // rear rail
  boxes.push({ x: 444, y: 219, w: 52, h: 6, colType: 'conditional' }); // front rail
  return boxes;
}

export class Stage1HQMeadow {
  constructor(assets) {
    this.assets = assets;
    this.cols = 44;
    this.rows = 26;
    this.tileSize = 16;
    this.autotiler = new TerrainAutotilerV4(this.cols * this.tileSize, this.rows * this.tileSize);
    this.props = STAGE1_PROPS;
    this.groundProps = this.props.filter((p) => p.layer === 'ground');
    this.bridgeProp = this.props.find((p) => p.layer === 'bridge') || null;
    this.depthProps = this.props.filter((p) => p.layer !== 'ground' && p.layer !== 'bridge');
    this.bridgeDeckCanvas = null;
    this.bridgeRailCanvas = null;
    this.baked = false;
    getBridgeV2Images();
  }

  _ensureBridgeSplit() {
    if (this.bridgeDeckCanvas && this.bridgeRailCanvas) return;
    const { deck, rail } = getBridgeV2Images();
    if (deck.complete && deck.naturalWidth > 0) this.bridgeDeckCanvas = deck;
    if (rail.complete && rail.naturalWidth > 0) this.bridgeRailCanvas = rail;
  }

  _ensureBaked() {
    if (this.baked) return;
    const shadows = this.props
      .filter((p) => p.shadow)
      .map((p) => [p.x, p.y - 2, p.shadow]);
    this.autotiler.bakeAndBuildGrid(this.cols, this.rows, this.tileSize, {
      detailLevel: 'v6',
      treeShadows: shadows
    });
    this.baked = true;
  }

  drawGround(ctx, world, camX, camY, time, showCollision = false) {
    this._ensureBaked();
    ctx.imageSmoothingEnabled = false;
    const cx = Math.round(camX);
    const cy = Math.round(camY);
    const vw = ctx.canvas ? ctx.canvas.width : 384;
    const vh = ctx.canvas ? ctx.canvas.height : 216;

    // 1. Baked continuous SDF terrain + live water ripples/sparkles/ocean glints
    this.autotiler.draw(ctx, cx, cy, vw, vh, time);

    // 2. Ground-level decorations (fallen petals, lilypads, stepping stones, picnic blanket, shells, starfish)
    for (const p of this.groundProps) {
      const img = this.assets.getSprite(p.id);
      if (!img) continue;
      const sx = Math.round(p.x - p.dw / 2) - cx;
      const sy = Math.round(p.y - p.dh) - cy;
      if (sx + p.dw < -16 || sy + p.dh < -16 || sx > vw + 16 || sy > vh + 16) continue;
      ctx.drawImage(img, sx, sy, p.dw, p.dh);
    }

    // 2b. Wooden bridge deck + back rail (always beneath characters walking on the bridge)
    if (this.bridgeProp) {
      this._ensureBridgeSplit();
      const b = this.bridgeProp;
      const srcImg = this.bridgeDeckCanvas || getBridgeV2Images().deck;
      if (srcImg && srcImg.complete && srcImg.naturalWidth > 0) {
        const bx = Math.round(b.x - b.dw / 2) - cx;
        const by = Math.round(b.y - b.dh) - cy;
        ctx.drawImage(srcImg, bx, by, b.dw, b.dh);
      }
    }

    // 3. Optional debug collision grid overlay
    if (showCollision) {
      const startCol = Math.max(0, Math.floor(cx / 16));
      const endCol = Math.min(world.cols - 1, Math.ceil((cx + vw) / 16));
      const startRow = Math.max(0, Math.floor(cy / 16));
      const endRow = Math.min(world.rows - 1, Math.ceil((cy + vh) / 16));
      ctx.fillStyle = 'rgba(255, 60, 80, 0.32)';
      for (let ty = startRow; ty <= endRow; ty++) {
        for (let tx = startCol; tx <= endCol; tx++) {
          if (world.isTileSolid(tx, ty)) {
            ctx.fillRect(tx * 16 - cx, ty * 16 - cy, 16, 16);
          }
        }
      }
    }
  }

  getDepthRenderables(world) {
    const list = [];
    for (const p of this.depthProps) {
      list.push({
        ySort: p.id === 'architecture.exterior.prop_05_02' ? p.y - 36 : p.y,
        draw: (ctx, camX, camY) => {
          const img = this.assets.getSprite(p.id);
          if (!img) return;
          const cx = Math.round(camX);
          const cy = Math.round(camY);
          const sx = Math.round(p.x - p.dw / 2) - cx;
          const sy = Math.round(p.y - p.dh) - cy;
          const cw = ctx.canvas ? ctx.canvas.width : 384;
          const ch = ctx.canvas ? ctx.canvas.height : 216;
          if (sx + p.dw < -24 || sy + p.dh < -24 || sx > cw + 24 || sy > ch + 24) return;
          ctx.drawImage(img, sx, sy, p.dw, p.dh);
        }
      });
    }
    if (this.bridgeProp) {
      const b = this.bridgeProp;
      list.push({
        ySort: b.y + 8,
        draw: (ctx, camX, camY) => {
          this._ensureBridgeSplit();
          if (!this.bridgeRailCanvas) return;
          const bx = Math.round(b.x - b.dw / 2) - Math.round(camX);
          const by = Math.round(b.y - b.dh) - Math.round(camY);
          ctx.drawImage(this.bridgeRailCanvas, bx, by, b.dw, b.dh);
        }
      });
    }
    return list;
  }

  drawForeground(ctx, camX, camY, time) {
    ctx.imageSmoothingEnabled = false;
    const cx = Math.round(camX);
    const cy = Math.round(camY);

    // 1. Performant warm lantern glow halos (mobile Safari friendly)
    const lanterns = [
      [214, 160], [374, 188], [544, 152], [318, 296], [116, 324]
    ];
    for (let i = 0; i < lanterns.length; i++) {
      const lx = lanterns[i][0] - cx;
      const ly = lanterns[i][1] - cy;
      const pulse = 0.16 + 0.04 * Math.sin(time * 2.4 + i * 1.3);
      const g = ctx.createRadialGradient(lx, ly, 1, lx, ly, 18);
      g.addColorStop(0, `rgba(255, 222, 138, ${pulse})`);
      g.addColorStop(1, 'rgba(255, 222, 138, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(lx - 18, ly - 18, 36, 36);
    }

    // 2. Official catalogue animated cherry petals & fireflies
    const petalFrame = this.assets.getAnimFrame('animation.nature.cherry_petals_01', time);
    if (petalFrame) {
      ctx.drawImage(petalFrame, 134 - cx, 98 - cy, 32, 32);
      ctx.drawImage(petalFrame, 212 - cx, 126 - cy, 32, 32);
    }
    const fireflyFrame = this.assets.getAnimFrame('animation.nature.fireflies_01', time);
    if (fireflyFrame) {
      ctx.save();
      ctx.globalAlpha = 0.88;
      ctx.drawImage(fireflyFrame, 466 - cx, 286 - cy, 24, 24);
      ctx.drawImage(fireflyFrame, 162 - cx, 114 - cy, 24, 24);
      ctx.restore();
    }

    // 3. Lightweight deterministic drifting petals & floating fireflies
    for (let i = 0; i < 14; i++) {
      const px = Math.round(78 + ((i * 37 + time * 9) % 190) + Math.sin(time * 1.8 + i) * 6) - cx;
      const py = Math.round(62 + ((i * 23 + time * 14) % 124)) - cy;
      ctx.fillStyle = (i % 2 === 0) ? '#ffb9d2' : '#ffe0ec';
      ctx.fillRect(px, py, 2, 1);
    }
    const fireflyZones = [
      [456, 284], [488, 304], [510, 276], [442, 316],
      [336, 310], [362, 322], [156, 122], [186, 134]
    ];
    for (let i = 0; i < fireflyZones.length; i++) {
      const fx = Math.round(fireflyZones[i][0] + Math.sin(time * 1.5 + i * 2.1) * 7) - cx;
      const fy = Math.round(fireflyZones[i][1] + Math.cos(time * 1.9 + i * 1.7) * 5) - cy;
      const alpha = 0.45 + 0.45 * Math.sin(time * 3.1 + i * 1.4);
      ctx.fillStyle = `rgba(255, 244, 158, ${alpha.toFixed(2)})`;
      ctx.fillRect(fx, fy, 2, 2);
    }
  }
}
