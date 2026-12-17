// Stage 2: The Whispering Forest — Production HQ Environment (38x28 tiles = 608x448 px)
// Handcrafted 7-region enchanted woodland reusing verified catalogue sprites + custom Nano Banana
// mossy wooden bridge, glowing teal mushroom clusters, and ancient cyan-runed monoliths.

const S2_BRIDGE_DECK_SRC = 'data:image/png;base64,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';
const S2_BRIDGE_RAIL_SRC = 'data:image/png;base64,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';
const S2_GLOW_MUSH_SRC = 'data:image/png;base64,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';
const S2_RUNESTONE_SRC = 'data:image/png;base64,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';

const _s2CustomImgs = {};
function getS2Img(key, src) {
  if (!_s2CustomImgs[key]) {
    const img = new Image();
    img.src = src;
    _s2CustomImgs[key] = img;
  }
  return _s2CustomImgs[key];
}

export const STAGE2_ASSET_IDS = [
  'forest.object.r5_01',
  'forest.object.r5_02',
  'forest.object.r5_03',
  'forest.object.r5_04',
  'forest.object.r7_01',
  'forest.object.r7_02',
  'forest.object.r7_03',
  'forest.object.r7_04',
  'forest.object.r7_05',
  'forest.object.r7_06',
  'forest.object.r7_07',
  'forest.object.r7_08',
  'forest.object.r7_09',
  'forest.object.r8_01',
  'forest.object.r8_02',
  'forest.object.r8_03',
  'forest.object.r8_04',
  'forest.object.r8_05',
  'forest.object.r8_06',
  'forest.object.r8_07',
  'forest.object.r8_08',
  'forest.object.r8_09',
  'forest.object.r8_10',
  'nature.bush.shrub_01',
  'nature.bush.shrub_04',
  'nature.bush.shrub_05',
  'nature.flower.wildflower_01',
  'nature.flower.wildflower_02',
  'nature.flower.wildflower_03',
  'nature.flower.wildflower_04',
  'nature.flower.wildflower_05',
  'nature.petal.fallen_petals_01',
  'nature.petal.fallen_petals_02',
  'nature.grass_tuft.tuft_01',
  'nature.grass_tuft.tuft_02',
  'nature.reed.cattail_01_02',
  'nature.reed.cattail_02_02',
  'nature.lilypad.lilypad_lotus_01_02',
  'nature.lilypad.lilypad_lotus_02_02',
  'nature.lilypad.lilypad_lotus_03',
  'nature.rock.stone_01',
  'nature.rock.stone_02',
  'nature.rock.stone_03',
  'nature.rock.stone_04',
  'architecture.exterior.prop_01_02',
  'architecture.exterior.prop_02_02',
  'architecture.exterior.prop_04_03'
];

export const STAGE2_COLS = 38;
export const STAGE2_ROWS = 28;
export const STAGE2_TILE = 16;
export const STAGE2_W = STAGE2_COLS * STAGE2_TILE; // 608
export const STAGE2_H = STAGE2_ROWS * STAGE2_TILE; // 448

// Smooth curving woodland stream centerline X(y) in pixels
export function getStreamCenterX(y) {
  return 298 + Math.sin(y * 0.015) * 18 + Math.cos(y * 0.0085 + 0.6) * 8;
}

// Half-width of the stream channel at pixel Y
export function getStreamHalfWidth(y) {
  // Widens slightly below the waterfall pool (y: 155..200) and stays ~22-26px elsewhere
  const pool = Math.exp(-Math.pow((y - 178) / 28, 2)) * 10;
  const southPool = Math.exp(-Math.pow((y - 350) / 40, 2)) * 9;
  return 21 + Math.sin(y * 0.022 + 1.1) * 2.5 + pool + southPool;
}

export function isStage2WaterAt(px, py) {
  const cx = getStreamCenterX(py);
  const hw = getStreamHalfWidth(py);
  return Math.abs(px - cx) < hw;
}

// Distance from point (px, py) to polyline segment list
function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const l2 = dx * dx + dy * dy;
  if (l2 === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * dx + (py - y1) * dy) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function distToPolyline(px, py, pts) {
  let best = 1e9;
  for (let i = 0; i < pts.length - 1; i++) {
    const d = distToSegment(px, py, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
    if (d < best) best = d;
  }
  return best;
}

// Handcrafted organic woodland pathways connecting all 7 regions
const S2_PATHS = [
  // Main East-West Forest Road (gentle organic S-curve -> Forgotten Bridge -> Exit)
  [[24, 232], [72, 226], [116, 218], [160, 224], [208, 234], [258, 226], [308, 226], [358, 222], [408, 216], [462, 228], [514, 232], [568, 224]],
  // Northwest spur to Ancient Whispering Ruins
  [[148, 222], [144, 180], [156, 138], [168, 122]],
  // Southwest spur to Hidden Memory Grove (sakura sanctuary)
  [[148, 222], [154, 268], [174, 312], [194, 344]],
  // Northeast spur from East road to Mushroom Clearing
  [[384, 225], [396, 182], [420, 146], [448, 122]],
  // Short spur to East Ancient Runestone terrace
  [[420, 146], [456, 174], [446, 198]],
  // Southeast secret fern alcove spur
  [[456, 227], [468, 268], [468, 308]]
];

// Bridge placement anchored directly across the stream on the main road
export const STAGE2_V1_META = {
  bridge: { x: 300, y: 248, dw: 88, dh: 44, deckX: 256, deckY: 210, deckW: 88, deckH: 30 },
  stoneWest: { x: 168, y: 120, w: 21, h: 42 },
  stoneEast: { x: 444, y: 190, w: 21, h: 42 },
  flower: { x: 196, y: 340, w: 18, h: 18 },
  exit: { x: 544, y: 212, w: 24, h: 28 },
  bench: { x: 230, y: 332, w: 24, h: 14 },
  sign: { x: 102, y: 204, w: 16, h: 20 },
  waterfall: { x: 302, y: 148, w: 46, h: 28 },
  fireflies: [
    { id: 's2_f1', x: 126, y: 216 },
    { id: 's2_f2', x: 438, y: 112 },
    { id: 's2_f3', x: 468, y: 308 }
  ]
};

// Verified solid walkable bridge deck + thin rail guards
export function getStage2WalkableZones() {
  const b = STAGE2_V1_META.bridge;
  return [
    { x: b.deckX - 6, y: b.deckY, w: b.deckW + 12, h: b.deckH }
  ];
}

// Handcrafted prop composition across all 7 distinct woodland regions
// colType: 'solid' (trunk/boulder/wall) | 'walkable' (ground/ferns/flowers/mushrooms) | 'none'
function buildStage2Props() {
  const p = [];
  const add = (id, x, y, dw, dh, opts = {}) => {
    p.push({
      id, x, y, dw, dh,
      layer: opts.layer || 'depth',
      colType: opts.colType || 'walkable',
      colW: opts.colW || 0,
      colH: opts.colH || 0,
      colOy: opts.colOy || 0,
      shadow: opts.shadow || 0,
      custom: opts.custom || null,
      flip: !!opts.flip,
      glow: opts.glow || null
    });
  };

  const oak = (x, y, s = 0.25) => add('forest.object.r5_01', x, y, Math.round(231 * s), Math.round(269 * s), { colType: 'solid', colW: 16, colH: 10, shadow: Math.round(24 * (s / 0.25)) });
  const pine = (x, y, s = 0.26) => add('forest.object.r5_02', x, y, Math.round(162 * s), Math.round(270 * s), { colType: 'solid', colW: 12, colH: 8, shadow: Math.round(17 * (s / 0.26)) });
  const pineM = (x, y, s = 0.26) => add('forest.object.r5_03', x, y, Math.round(121 * s), Math.round(192 * s), { colType: 'solid', colW: 10, colH: 7, shadow: Math.round(13 * (s / 0.26)) });
  const sakura = (x, y, s = 0.27) => add('forest.object.r5_04', x, y, Math.round(174 * s), Math.round(220 * s), { colType: 'solid', colW: 14, colH: 9, shadow: Math.round(19 * (s / 0.27)) });
  const shrub = (x, y, id = 'forest.object.r7_07', s = 0.32) => add(id, x, y, Math.round(66 * s), Math.round(59 * s), { colType: 'walkable', shadow: 8 });
  const fern = (x, y, id = 'forest.object.r8_02', s = 0.28) => add(id, x, y, Math.round(74 * s), Math.round(60 * s), { colType: 'walkable', layer: 'ground' });
  const rock = (x, y, id = 'forest.object.r7_03', s = 0.34, solid = true) => add(id, x, y, Math.round(86 * s), Math.round(74 * s), { colType: solid ? 'solid' : 'walkable', colW: solid ? 18 : 0, colH: solid ? 10 : 0, shadow: solid ? 12 : 0 });
  const log = (x, y, s = 0.32) => add('forest.object.r7_01', x, y, Math.round(139 * s), Math.round(89 * s), { colType: 'solid', colW: 28, colH: 10, shadow: 14 });
  const stump = (x, y, s = 0.26) => add('forest.object.r7_02', x, y, Math.round(110 * s), Math.round(76 * s), { colType: 'solid', colW: 16, colH: 9, shadow: 10 });
  const redMush = (x, y, s = 0.26) => add('forest.object.r8_04', x, y, Math.round(67 * s), Math.round(61 * s), { colType: 'walkable' });
  const brMush = (x, y, s = 0.26) => add('forest.object.r8_05', x, y, Math.round(59 * s), Math.round(55 * s), { colType: 'walkable' });
  const glowMush = (x, y, s = 0.85) => add('custom:glow_mush', x, y, Math.round(28 * s), Math.round(31 * s), { custom: 'glow_mush', colType: 'walkable', glow: 'rgba(80, 240, 225, 0.32)' });
  const flower = (x, y, id = 'forest.object.r8_06', s = 0.28) => add(id, x, y, Math.round(64 * s), Math.round(58 * s), { colType: 'walkable', layer: 'ground' });
  const petal = (x, y, id = 'nature.petal.fallen_petals_01', s = 0.45) => add(id, x, y, Math.round(48 * s), Math.round(34 * s), { colType: 'walkable', layer: 'ground' });
  const lily = (x, y, id = 'nature.lilypad.lilypad_lotus_01_02', s = 0.38) => add(id, x, y, Math.round(40 * s), Math.round(32 * s), { colType: 'walkable', layer: 'ground' });
  const reed = (x, y, id = 'nature.reed.cattail_01_02', s = 0.42) => add(id, x, y, Math.round(34 * s), Math.round(52 * s), { colType: 'walkable' });
  const sapling = (x, y, s = 0.34) => add('forest.object.r8_09', x, y, Math.round(48 * s), Math.round(59 * s), { colType: 'walkable' });

  // === OUTER CANOPY FRAME (Top, West, South, East edges — keeps forest feeling deep & enclosed) ===
  [[32, 62], [74, 52], [116, 48], [164, 46], [218, 52], [258, 58], [344, 54], [392, 48], [442, 48], [492, 54], [540, 56], [582, 66]].forEach(([x, y], i) => {
    if (i % 3 === 0) oak(x, y, 0.28);
    else if (i % 2 === 0) pine(x, y, 0.29);
    else pineM(x, y, 0.3);
  });
  // West edge framing (leaving entrance opening at y=210..240)
  pine(28, 120, 0.28); oak(36, 172, 0.25); pineM(26, 280, 0.27); oak(36, 336, 0.26); pine(30, 398, 0.28);
  // East edge framing (leaving exit opening at y=200..242)
  pine(578, 128, 0.28); oak(568, 174, 0.24); pineM(576, 282, 0.27); oak(568, 344, 0.26); pine(578, 404, 0.28);
  // South border canopy
  [[76, 428], [128, 434], [248, 428], [362, 432], [418, 428], [520, 426]].forEach(([x, y], i) => {
    if (i % 2 === 0) pine(x, y, 0.27); else oak(x, y, 0.25);
  });

  // === REGION 1: FOREST ENTRANCE (West, x: 40..135, y: 185..265) ===
  shrub(68, 198, 'forest.object.r7_08', 0.34);
  shrub(82, 260, 'forest.object.r7_07', 0.32);
  fern(54, 194, 'forest.object.r8_01', 0.30);
  fern(64, 256, 'forest.object.r8_02', 0.30);
  fern(118, 252, 'forest.object.r8_03', 0.28);
  flower(94, 252, 'forest.object.r8_06', 0.28);
  flower(58, 206, 'forest.object.r8_07', 0.26);
  stump(112, 182, 0.26);
  brMush(124, 186, 0.22);
  rock(52, 266, 'forest.object.r7_05', 0.32, true);

  // === REGION 2: WHISPERING WOODS (Mid-West & Mid-East clusters) ===
  oak(78, 152, 0.26);
  pineM(226, 114, 0.28);
  pine(244, 166, 0.26);
  oak(216, 286, 0.25);
  pineM(86, 314, 0.27);
  log(92, 356, 0.30);
  fern(74, 344, 'forest.object.r8_02', 0.30);
  shrub(240, 268, 'forest.object.r7_07', 0.32);
  shrub(204, 174, 'forest.object.r7_08', 0.30);
  sapling(190, 260, 0.35);
  sapling(254, 194, 0.32);
  flower(222, 254, 'forest.object.r8_07', 0.26);
  redMush(98, 294, 0.22);
  // East Whispering Woods
  pine(356, 118, 0.28);
  oak(366, 174, 0.24);
  pineM(358, 296, 0.27);
  oak(386, 348, 0.26);
  shrub(346, 270, 'forest.object.r7_08', 0.30);
  fern(364, 256, 'forest.object.r8_01', 0.28);
  fern(408, 270, 'forest.object.r8_02', 0.30);
  stump(378, 304, 0.25);
  flower(392, 256, 'forest.object.r8_06', 0.28);
  oak(518, 168, 0.25);
  pine(532, 286, 0.27);

  // === REGION 3: ANCIENT WHISPERING RUINS (Northwest, x: 112..216, y: 76..164) ===
  rock(114, 102, 'forest.object.r7_03', 0.42, true);
  rock(136, 86, 'forest.object.r7_04', 0.36, true);
  rock(198, 88, 'forest.object.r7_04', 0.36, true);
  rock(214, 112, 'forest.object.r7_05', 0.34, true);
  rock(118, 148, 'forest.object.r7_05', 0.32, true);
  fern(128, 128, 'forest.object.r8_02', 0.30);
  fern(196, 134, 'forest.object.r8_01', 0.28);
  fern(148, 96, 'forest.object.r8_03', 0.26);
  flower(184, 146, 'forest.object.r8_07', 0.26);
  brMush(130, 152, 0.22);
  add('forest.object.r7_06', 166, 152, 30, 20, { colType: 'walkable', layer: 'ground' });
  // West Runestone Monolith (matches interactive stone_west)
  add('custom:runestone', 168, 124, 21, 42, { custom: 'runestone', colType: 'solid', colW: 16, colH: 10, shadow: 12, glow: 'rgba(80, 225, 255, 0.28)' });

  // === REGION 4: FORGOTTEN BRIDGE, WATERFALL & STREAM (Center, x: 260..340) ===
  // Waterfall flank boulders
  rock(276, 148, 'forest.object.r7_03', 0.36, true);
  rock(326, 146, 'forest.object.r7_03', 0.36, true);
  rock(270, 168, 'forest.object.r7_05', 0.26, true);
  rock(332, 170, 'forest.object.r7_05', 0.26, true);
  // Water details: lilypads & reeds along the quiet pools
  reed(272, 196, 'nature.reed.cattail_01_02', 0.38);
  reed(328, 200, 'nature.reed.cattail_02_02', 0.38);
  reed(266, 276, 'nature.reed.cattail_01_02', 0.38);
  reed(316, 286, 'nature.reed.cattail_02_02', 0.38);
  reed(274, 342, 'nature.reed.cattail_01_02', 0.38);
  reed(324, 368, 'nature.reed.cattail_02_02', 0.38);
  // Custom Nano Banana mossy bridge (deck in ground layer, front rail in depth layer!)
  add('custom:bridge', 300, 248, 88, 44, { layer: 'bridge', custom: 'bridge', colType: 'walkable' });
  // East Ancient Runestone shrine terrace
  add('forest.object.r7_06', 444, 202, 28, 18, { colType: 'walkable', layer: 'ground' });
  add('custom:runestone', 444, 194, 21, 42, { custom: 'runestone', colType: 'solid', colW: 16, colH: 10, shadow: 12, glow: 'rgba(80, 225, 255, 0.28)' });
  fern(424, 194, 'forest.object.r8_02', 0.28);
  fern(466, 196, 'forest.object.r8_01', 0.28);

  // === REGION 5: MUSHROOM CLEARING (Northeast, x: 392..520, y: 74..152) ===
  log(458, 92, 0.34);
  glowMush(416, 108, 0.90);
  glowMush(476, 110, 0.85);
  glowMush(434, 138, 0.78);
  glowMush(468, 136, 0.80);
  redMush(406, 132, 0.30);
  redMush(492, 126, 0.28);
  brMush(438, 96, 0.26);
  brMush(482, 98, 0.24);
  fern(396, 98, 'forest.object.r8_02', 0.30);
  fern(502, 112, 'forest.object.r8_01', 0.30);
  fern(422, 152, 'forest.object.r8_03', 0.26);
  flower(452, 148, 'forest.object.r8_06', 0.26);
  pine(514, 104, 0.25);

  // === REGION 6: HIDDEN MEMORY GROVE (South-Center/West, x: 130..256, y: 294..398) ===
  sakura(148, 326, 0.27);
  sakura(196, 310, 0.28);
  sakura(246, 328, 0.27);
  sakura(144, 384, 0.26);
  sakura(246, 386, 0.26);
  sakura(196, 422, 0.26);
  // Scattered cherry blossom petals on the grove floor
  petal(178, 340, 'nature.petal.fallen_petals_01', 0.48);
  petal(212, 344, 'nature.petal.fallen_petals_02', 0.48);
  petal(196, 362, 'nature.petal.fallen_petals_01', 0.52);
  petal(168, 368, 'nature.petal.fallen_petals_02', 0.45);
  petal(224, 372, 'nature.petal.fallen_petals_01', 0.46);
  // Wildflowers & mossy stepping stones inside the grove
  add('forest.object.r7_06', 196, 334, 28, 18, { colType: 'walkable', layer: 'ground' });
  flower(166, 324, 'forest.object.r8_06', 0.28);
  flower(226, 354, 'forest.object.r8_06', 0.28);
  flower(176, 386, 'forest.object.r8_07', 0.26);
  flower(218, 384, 'forest.object.r8_07', 0.26);
  shrub(124, 348, 'forest.object.r7_07', 0.30);

  // === REGION 7: SECRET SE FERN ALCOVE & EXIT PASSAGE (x: 430..560, y: 268..356) ===
  log(496, 294, 0.30);
  glowMush(482, 326, 0.78);
  redMush(446, 316, 0.24);
  fern(440, 286, 'forest.object.r8_01', 0.32);
  fern(498, 320, 'forest.object.r8_02', 0.30);
  fern(454, 338, 'forest.object.r8_03', 0.30);
  rock(434, 348, 'forest.object.r7_04', 0.32, true);
  add('forest.object.r7_06', 468, 304, 28, 18, { colType: 'walkable', layer: 'ground' });
  flower(490, 344, 'forest.object.r8_06', 0.28);
  // Ancient exit stone bollards framing the passage to Stage 3
  rock(532, 198, 'forest.object.r7_05', 0.28, true);
  rock(532, 246, 'forest.object.r7_05', 0.28, true);
  flower(516, 242, 'forest.object.r8_07', 0.26);
  glowMush(518, 196, 0.65);

  return p;
}

export const STAGE2_PROPS = buildStage2Props();

export function buildStage2BlueprintGrid() {
  const tiles = [];
  const b = STAGE2_V1_META.bridge;
  for (let ty = 0; ty < STAGE2_ROWS; ty++) {
    const row = [];
    for (let tx = 0; tx < STAGE2_COLS; tx++) {
      const px = tx * STAGE2_TILE + 8;
      const py = ty * STAGE2_TILE + 8;
      // Outer boundary wall
      if (tx === 0 || ty === 0 || tx === STAGE2_COLS - 1 || ty === STAGE2_ROWS - 1) {
        row.push(7);
        continue;
      }
      // Bridge deck overrides stream to walkable wooden bridge tile (3)
      if (px >= b.deckX - 4 && px <= b.deckX + b.deckW + 4 && py >= b.deckY && py <= b.deckY + b.deckH) {
        row.push(3);
        continue;
      }
      // Organic winding stream water (1)
      if (isStage2WaterAt(px, py)) {
        row.push(1);
        continue;
      }
      // Dirt pathway (2)
      const dp = Math.min(...S2_PATHS.map((pts) => distToPolyline(px, py, pts)));
      if (dp < 15) {
        row.push(2);
        continue;
      }
      // Forest grass (6)
      row.push(6);
    }
    tiles.push(row);
  }
  return { cols: STAGE2_COLS, rows: STAGE2_ROWS, tiles };
}

export function getStage2BlueprintSolidBoxes() {
  const boxes = [];
  for (const prop of STAGE2_PROPS) {
    if (prop.colType === 'solid' && prop.colW > 0 && prop.colH > 0) {
      boxes.push({
        x: Math.round(prop.x - prop.colW / 2),
        y: Math.round(prop.y - prop.colH + prop.colOy),
        w: prop.colW,
        h: prop.colH
      });
    }
  }
  // Thin top & bottom rail guards on the Forgotten Bridge so players stay cleanly on the planks
  const b = STAGE2_V1_META.bridge;
  boxes.push({ x: b.deckX + 4, y: b.deckY - 4, w: b.deckW - 8, h: 4 });
  boxes.push({ x: b.deckX + 4, y: b.deckY + b.deckH, w: b.deckW - 8, h: 4 });
  return boxes;
}

// Deterministic lightweight hash for natural organic forest dithering
function hash2D(x, y) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function vnoise(x, y) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2D(xi, yi);
  const b = hash2D(xi + 1, yi);
  const c = hash2D(xi, yi + 1);
  const d = hash2D(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x, y) {
  return vnoise(x, y) * 0.55 + vnoise(x * 2.1, y * 2.1) * 0.30 + vnoise(x * 4.3, y * 4.3) * 0.15;
}

function mixRGB(a, b, t) {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t)
  ];
}

const BAYER4 = [
  [0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]
];

export class Stage2HQForest {
  constructor(assets) {
    this.assets = assets;
    this.cols = STAGE2_COLS;
    this.rows = STAGE2_ROWS;
    this.tileSize = STAGE2_TILE;
    this.props = STAGE2_PROPS;
    this.groundProps = this.props.filter((p) => p.layer === 'ground');
    this.bridgeProp = this.props.find((p) => p.layer === 'bridge') || null;
    this.depthProps = this.props.filter((p) => p.layer !== 'ground' && p.layer !== 'bridge');
    this.terrainCanvas = null;
    this.baked = false;
    // Warm up custom Nano Banana images
    getS2Img('bridge_deck', S2_BRIDGE_DECK_SRC);
    getS2Img('bridge_rail', S2_BRIDGE_RAIL_SRC);
    getS2Img('glow_mush', S2_GLOW_MUSH_SRC);
    getS2Img('runestone', S2_RUNESTONE_SRC);
  }

  _ensureBaked() {
    if (this.baked) return;
    const c = document.createElement('canvas');
    c.width = STAGE2_W;
    c.height = STAGE2_H;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(STAGE2_W, STAGE2_H);
    const data = img.data;

    // Enchanted Whispering Forest palette
    const gDeep = [46, 86, 56];
    const gMid = [66, 118, 68];
    const gWarm = [94, 142, 76];
    const gMoss = [108, 152, 84];
    const gSakura = [122, 158, 92];
    const dirtDark = [118, 92, 62];
    const dirtMid = [154, 122, 82];
    const dirtHi = [178, 148, 102];
    const stoneDark = [104, 112, 106];
    const stoneMid = [138, 146, 136];
    const bankCol = [86, 108, 72];
    const pebbleCol = [124, 122, 104];
    const wEdge = [86, 168, 178];
    const wShallow = [64, 138, 158];
    const wDeep = [44, 98, 126];

    const shadows = this.props
      .filter((p) => p.shadow > 0)
      .map((p) => [p.x, p.y - 2, p.shadow]);

    for (let y = 0; y < STAGE2_H; y++) {
      const scx = getStreamCenterX(y);
      const shw = getStreamHalfWidth(y);
      for (let x = 0; x < STAGE2_W; x++) {
        const idx = (y * STAGE2_W + x) * 4;
        const n = fbm(x * 0.032, y * 0.032);
        const micro = hash2D(x, y);
        const bayer = BAYER4[y & 3][x & 3] / 16.0;

        // 1. Base woodland grass
        let col = mixRGB(gDeep, gMid, Math.min(1, n * 1.4));
        if (n + (bayer - 0.5) * 0.14 > 0.58) col = gWarm;
        if (n + (bayer - 0.5) * 0.12 > 0.72) col = gMoss;

        // Micro grass blades texture
        if (micro > 0.90) col = [col[0] + 10, col[1] + 14, col[2] + 6];
        else if (micro < 0.08) col = [col[0] - 8, col[1] - 10, col[2] - 6];

        // Edge forest vignette (deeper shade along outer border)
        const ed = Math.min(x, y, STAGE2_W - x, STAGE2_H - y);
        if (ed < 48) {
          const t = (48 - ed) / 48;
          col = mixRGB(col, [24, 46, 36], t * 0.55);
        }

        // 2. Hidden Memory Grove sunlit warm sakura floor (196, 352)
        const gd = Math.hypot((x - 196) * 0.9, y - 352);
        if (gd < 68) {
          const gt = Math.max(0, 1 - gd / 68);
          col = mixRGB(col, gSakura, gt * 0.65);
          if (gd < 42 && micro > 0.94) col = [238, 178, 196]; // scattered micro petals
        }

        // 3. Mushroom Clearing soft glowing moss tone (448, 122)
        const md = Math.hypot(x - 448, y - 122);
        if (md < 62) {
          const mt = Math.max(0, 1 - md / 62);
          col = mixRGB(col, [52, 118, 108], mt * 0.55);
        }

        // 4. Organic mossy dirt pathways
        const dp = Math.min(...S2_PATHS.map((pts) => distToPolyline(x, y, pts)));
        const pNoise = (fbm(x * 0.09, y * 0.09) - 0.5) * 9;
        const pDist = dp + pNoise;
        if (pDist < 17) {
          const edge = pDist > 13.5;
          if (edge) {
            col = mixRGB(col, dirtDark, 0.78);
          } else {
            col = mixRGB(dirtMid, dirtHi, fbm(x * 0.14 + 9, y * 0.14));
            if (micro > 0.92) col = [col[0] + 12, col[1] + 10, col[2] + 6];
            else if (micro < 0.09) col = dirtDark;
          }
        }

        // 5. Ancient Whispering Ruins circular mossy flagstone floor (168, 122)
        const rd = Math.hypot(x - 168, (y - 124) * 1.15);
        if (rd < 42) {
          const ring = Math.abs(rd - 28) < 2.2 || Math.abs(rd - 16) < 1.8;
          const seam = ((Math.floor(x / 10) + Math.floor(y / 8)) % 2 === 0 && (x % 10 === 0 || y % 8 === 0));
          if (rd > 37 && bayer > 0.45) {
            // broken mossy outer ring
            col = mixRGB(col, stoneMid, 0.55);
          } else if (rd <= 37) {
            col = ring ? [96, 178, 188] : (seam ? stoneDark : stoneMid);
            if (micro > 0.86) col = mixRGB(col, [78, 118, 74], 0.45); // creeping moss
          }
        }

        // 6. Smooth SDF woodland stream & pebble banks
        const wDist = Math.abs(x - scx) - shw + (fbm(x * 0.08, y * 0.08) - 0.5) * 4;
        if (wDist < 5.5) {
          if (wDist > 2.0) {
            col = mixRGB(bankCol, pebbleCol, bayer > 0.55 ? 0.5 : 0.15);
          } else if (wDist > 0) {
            col = [72, 96, 72];
          } else {
            const depth = -wDist / shw;
            if (depth < 0.22) col = wEdge;
            else if (depth < 0.55) col = wShallow;
            else col = wDeep;
            // Subtle submerged stream pebbles near banks
            if (depth < 0.28 && micro > 0.93) col = [110, 168, 164];
          }
        }

        // 7. Grounded elliptical canopy shadow pools
        for (let s = 0; s < shadows.length; s++) {
          const [sx, sy, sr] = shadows[s];
          const dx = (x - sx) / sr;
          const dy = (y - sy) / (sr * 0.48);
          const dd = dx * dx + dy * dy;
          if (dd < 1.0 && wDist > 1.5) {
            const st = (1.0 - dd) * 0.24;
            col = [Math.round(col[0] * (1 - st)), Math.round(col[1] * (1 - st)), Math.round(col[2] * (1 - st))];
          }
        }

        data[idx] = Math.max(0, Math.min(255, col[0]));
        data[idx + 1] = Math.max(0, Math.min(255, col[1]));
        data[idx + 2] = Math.max(0, Math.min(255, col[2]));
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    this.terrainCanvas = c;
    this.baked = true;
  }

  drawGround(ctx, world, camX, camY, time, showCollision = false) {
    this._ensureBaked();
    ctx.imageSmoothingEnabled = false;
    const cx = Math.round(camX);
    const cy = Math.round(camY);
    const vw = ctx.canvas ? ctx.canvas.width : 384;
    const vh = ctx.canvas ? ctx.canvas.height : 216;

    // 1. Baked seamless forest terrain
    ctx.drawImage(this.terrainCanvas, cx, cy, vw, vh, 0, 0, vw, vh);

    // 2. Live animated stream ripples & sparkling highlights
    const t = time || 0;
    for (let y = Math.max(4, Math.floor(cy / 8) * 8); y < Math.min(STAGE2_H - 4, cy + vh + 8); y += 10) {
      const scx = getStreamCenterX(y);
      const shw = getStreamHalfWidth(y);
      const phase = (y * 0.17 + t * 2.4);
      const rx = Math.round(scx + Math.sin(phase) * (shw * 0.42)) - cx;
      const ry = Math.round(y + ((t * 14) % 10)) - cy;
      if (rx < -12 || rx > vw + 12 || ry < -4 || ry > vh + 4) continue;
      ctx.fillStyle = (Math.sin(phase * 1.7) > 0.25) ? 'rgba(218, 250, 255, 0.55)' : 'rgba(130, 224, 232, 0.35)';
      ctx.fillRect(rx, ry, 5, 1);
    }

    // 2b. Stepped rocky pixel-art waterfall cascade north of the Forgotten Bridge
    const wf = STAGE2_V1_META.waterfall;
    const wfx = Math.round(wf.x - wf.w / 2) - cx;
    const wfy = Math.round(wf.y) - cy;
    if (wfx + wf.w > -12 && wfx < vw + 12 && wfy + wf.h > -12 && wfy < vh + 12) {
      // Dark mossy rock ledge lip
      ctx.fillStyle = '#3b4a44';
      ctx.fillRect(wfx - 2, wfy - 4, wf.w + 4, 6);
      ctx.fillStyle = '#5c7260';
      ctx.fillRect(wfx, wfy - 5, 10, 3);
      ctx.fillRect(wfx + wf.w - 10, wfy - 5, 10, 3);
      // Layered water curtain (deep slate -> vibrant cyan -> bright aqua)
      ctx.fillStyle = '#2d7596';
      ctx.fillRect(wfx + 4, wfy, wf.w - 8, 17);
      ctx.fillStyle = '#4bb2ca';
      ctx.fillRect(wfx + 7, wfy, 10, 17);
      ctx.fillRect(wfx + 22, wfy, 15, 17);
      // Divider mossy stone jutting mid-fall
      ctx.fillStyle = '#54645e';
      ctx.fillRect(wfx + 17, wfy + 2, 5, 11);
      ctx.fillStyle = '#7d937e';
      ctx.fillRect(wfx + 18, wfy + 1, 3, 3);
      // Animated tumbling whitewater streaks
      for (let i = 0; i < 7; i++) {
        const sx = wfx + 8 + (i < 3 ? i * 3 : (i - 3) * 4 + 15);
        const sy1 = Math.round(((t * 36 + i * 7) % 15));
        const sy2 = Math.round(((t * 36 + i * 7 + 8) % 15));
        ctx.fillStyle = 'rgba(228, 252, 255, 0.90)';
        ctx.fillRect(sx, wfy + sy1, 2, 4);
        ctx.fillStyle = 'rgba(190, 245, 252, 0.65)';
        ctx.fillRect(sx, wfy + sy2, 1, 3);
      }
      // Lip white crest
      ctx.fillStyle = '#e8fbff';
      ctx.fillRect(wfx + 6, wfy, 11, 2);
      ctx.fillRect(wfx + 22, wfy, 16, 2);
      // Organic rounded splash foam rings at plunge pool
      const p1 = Math.round(Math.sin(t * 4.5) * 1.4);
      ctx.fillStyle = 'rgba(235, 253, 255, 0.85)';
      ctx.fillRect(wfx + 4, wfy + 15, wf.w - 8, 3);
      ctx.fillRect(wfx + 7 - p1, wfy + 18, 12 + p1 * 2, 2);
      ctx.fillRect(wfx + 23 + p1, wfy + 18, 14 - p1, 2);
      ctx.fillStyle = 'rgba(182, 242, 250, 0.50)';
      ctx.fillRect(wfx + 2, wfy + 20, wf.w - 4, 2);
      // Drifting mist sparkles
      for (let m = 0; m < 4; m++) {
        const mx = wfx + 8 + m * 9 + Math.round(Math.sin(t * 2 + m * 1.7) * 3);
        const my = wfy + 14 - Math.round((t * 8 + m * 4) % 7);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.fillRect(mx, my, 1, 1);
      }
    }

    // 2b-ii. Handcrafted pixel-art green lilypads & tiny pink lotus blossoms in calm pools
    const drawLilypad = (wx, wy, hasLotus) => {
      const lx = Math.round(wx - cx);
      const ly = Math.round(wy - cy);
      if (lx < -12 || lx > vw + 12 || ly < -12 || ly > vh + 12) return;
      ctx.fillStyle = '#2d6e43';
      ctx.fillRect(lx - 4, ly - 2, 8, 5);
      ctx.fillStyle = '#4ea35c';
      ctx.fillRect(lx - 3, ly - 3, 6, 4);
      ctx.fillStyle = '#2b5e7a';
      ctx.fillRect(lx + 1, ly - 1, 2, 1); // classic lilypad notch
      if (hasLotus) {
        ctx.fillStyle = '#ff98ba';
        ctx.fillRect(lx - 2, ly - 4, 4, 3);
        ctx.fillStyle = '#ffe5ee';
        ctx.fillRect(lx - 1, ly - 4, 2, 2);
        ctx.fillStyle = '#ffe082';
        ctx.fillRect(lx - 1, ly - 3, 1, 1);
      }
    };
    drawLilypad(292, 186, true);
    drawLilypad(314, 192, false);
    drawLilypad(284, 304, false);
    drawLilypad(304, 344, true);
    drawLilypad(288, 376, false);

    // 2b-iii. Cozy warm-glowing wooden lantern posts flanking the Forgotten Bridge
    const drawLanternPost = (wx, wy) => {
      const lx = Math.round(wx - cx);
      const ly = Math.round(wy - cy);
      if (lx < -28 || lx > vw + 28 || ly < -28 || ly > vh + 28) return;
      const flicker = 0.88 + Math.sin(t * 4.2 + wx) * 0.12;
      const gr = ctx.createRadialGradient(lx + 3, ly - 11, 1, lx + 3, ly - 11, 22 * flicker);
      gr.addColorStop(0, 'rgba(255, 214, 118, 0.36)');
      gr.addColorStop(1, 'rgba(255, 190, 90, 0)');
      ctx.fillStyle = gr;
      ctx.beginPath();
      ctx.arc(lx + 3, ly - 11, 22 * flicker, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#4a2e1a';
      ctx.fillRect(lx - 1, ly - 14, 3, 15);
      ctx.fillRect(lx - 1, ly - 15, 6, 2);
      ctx.fillStyle = '#332014';
      ctx.fillRect(lx + 3, ly - 13, 3, 4);
      ctx.fillStyle = '#ffe38a';
      ctx.fillRect(lx + 3, ly - 12, 2, 2);
    };
    drawLanternPost(252, 212);
    drawLanternPost(346, 212);

    // 2b-iv. Soft golden sunbeam shafts piercing the Hidden Memory Grove
    const gbx = Math.round(196 - cx);
    const gby = Math.round(330 - cy);
    if (gbx > -120 && gbx < vw + 120 && gby > -120 && gby < vh + 120) {
      ctx.save();
      ctx.fillStyle = 'rgba(255, 236, 178, 0.08)';
      ctx.beginPath();
      ctx.moveTo(gbx - 28, gby - 62);
      ctx.lineTo(gbx - 8, gby - 62);
      ctx.lineTo(gbx + 26, gby + 36);
      ctx.lineTo(gbx - 6, gby + 36);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(gbx + 12, gby - 58);
      ctx.lineTo(gbx + 28, gby - 58);
      ctx.lineTo(gbx + 58, gby + 28);
      ctx.lineTo(gbx + 30, gby + 28);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 2b-v. Gentle drifting golden & cyan woodland fireflies
    for (let f = 0; f < 14; f++) {
      const fx = Math.round(((f * 53 + 22) % (STAGE2_W - 40)) + 20 + Math.sin(t * 0.9 + f * 2.1) * 14) - cx;
      const fy = Math.round(((f * 41 + 30) % (STAGE2_H - 40)) + 20 + Math.cos(t * 0.7 + f * 1.4) * 10) - cy;
      if (fx < -4 || fx > vw + 4 || fy < -4 || fy > vh + 4) continue;
      const alpha = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 3.0 + f * 1.9));
      ctx.fillStyle = (f % 3 === 0) ? `rgba(110, 250, 235, ${alpha.toFixed(2)})` : `rgba(255, 236, 140, ${alpha.toFixed(2)})`;
      ctx.fillRect(fx, fy, 2, 2);
    }

    // 2c. Soft bioluminescent ground aura in Mushroom Clearing & Hidden Memory Grove
    const pulse = 0.88 + Math.sin(t * 2.1) * 0.12;
    const drawAura = (wx, wy, r, inner, outer) => {
      const ax = Math.round(wx - cx);
      const ay = Math.round(wy - cy);
      if (ax + r < 0 || ax - r > vw || ay + r < 0 || ay - r > vh) return;
      const g = ctx.createRadialGradient(ax, ay, 2, ax, ay, r);
      g.addColorStop(0, inner);
      g.addColorStop(1, outer);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(ax, ay, r, 0, Math.PI * 2);
      ctx.fill();
    };
    drawAura(448, 122, 58 * pulse, 'rgba(64, 240, 220, 0.16)', 'rgba(64, 240, 220, 0)');
    drawAura(196, 352, 54 * pulse, 'rgba(255, 212, 168, 0.18)', 'rgba(255, 212, 168, 0)');
    drawAura(168, 124, 40 * pulse, 'rgba(90, 225, 255, 0.14)', 'rgba(90, 225, 255, 0)');

    // 3. Ground-level decorations (ferns, wildflowers, fallen petals, lilypads, stepping stones)
    for (const p of this.groundProps) {
      const img = this.assets.getSprite(p.id);
      if (!img) continue;
      const sx = Math.round(p.x - p.dw / 2) - cx;
      const sy = Math.round(p.y - p.dh) - cy;
      if (sx + p.dw < -16 || sy + p.dh < -16 || sx > vw + 16 || sy > vh + 16) continue;
      ctx.drawImage(img, sx, sy, p.dw, p.dh);
    }

    // 4. Forgotten Bridge deck + back rail (always beneath walking characters)
    if (this.bridgeProp) {
      const b = this.bridgeProp;
      const deckImg = getS2Img('bridge_deck', S2_BRIDGE_DECK_SRC);
      if (deckImg.complete && deckImg.naturalWidth > 0) {
        ctx.drawImage(deckImg, Math.round(b.x - b.dw / 2) - cx, Math.round(b.y - b.dh) - cy, b.dw, b.dh);
      }
    }

    // 5. Optional debug collision grid overlay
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
        ySort: p.y,
        draw: (ctx, camX, camY) => {
          let img = null;
          if (p.custom === 'glow_mush') img = getS2Img('glow_mush', S2_GLOW_MUSH_SRC);
          else if (p.custom === 'runestone') img = getS2Img('runestone', S2_RUNESTONE_SRC);
          else img = this.assets.getSprite(p.id);
          if (!img || !img.complete || (img.naturalWidth === 0)) return;
          const sx = Math.round(p.x - p.dw / 2) - Math.round(camX);
          const sy = Math.round(p.y - p.dh) - Math.round(camY);
          // Optional subtle bioluminescent glow halo
          if (p.glow) {
            const g = ctx.createRadialGradient(
              Math.round(p.x - camX), Math.round(p.y - p.dh * 0.45 - camY), 2,
              Math.round(p.x - camX), Math.round(p.y - p.dh * 0.45 - camY), p.dw * 0.95
            );
            g.addColorStop(0, p.glow);
            g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(Math.round(p.x - camX), Math.round(p.y - p.dh * 0.45 - camY), p.dw * 0.95, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.drawImage(img, sx, sy, p.dw, p.dh);
        }
      });
    }

    // Bridge front rail Y-sorted right at the bottom edge of the bridge so players stand ON planks, BEHIND rail
    if (this.bridgeProp) {
      const b = this.bridgeProp;
      list.push({
        ySort: b.y + 4,
        draw: (ctx, camX, camY) => {
          const railImg = getS2Img('bridge_rail', S2_BRIDGE_RAIL_SRC);
          if (railImg.complete && railImg.naturalWidth > 0) {
            ctx.drawImage(railImg, Math.round(b.x - b.dw / 2) - Math.round(camX), Math.round(b.y - b.dh) - Math.round(camY), b.dw, b.dh);
          }
        }
      });
    }
    return list;
  }
}
