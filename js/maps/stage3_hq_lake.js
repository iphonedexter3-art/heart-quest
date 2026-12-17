// Stage 3: The Moonlit Lake — Production HQ Environment (40x28 tiles = 640x448 px)
// Handcrafted 7-region twilight lakeside world with organic SDF lake geometry, silver moon reflection path,
// floating golden lanterns, twin wooden piers with interactive rowboats, cherry-blossom island with
// stepping-stone causeway, Starlight Cove, Secret Memory Shore, and Crescent Moon Reflection Shrine.

const S3_MOON_SHRINE_SRC = 'data:image/png;base64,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';
const S3_ROWBOAT_SRC = 'data:image/png;base64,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';
const S3_CRYSTAL_LOTUS_SRC = 'data:image/png;base64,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';

const _s3CustomImgs = {};
function getS3Img(key, src) {
  if (!_s3CustomImgs[key]) {
    const img = new Image();
    img.src = src;
    _s3CustomImgs[key] = img;
  }
  return _s3CustomImgs[key];
}

export const STAGE3_ASSET_IDS = [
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
  'forest.object.r8_01',
  'forest.object.r8_02',
  'forest.object.r8_03',
  'forest.object.r8_06',
  'forest.object.r8_07',
  'nature.petal.fallen_petals_01',
  'nature.petal.fallen_petals_02',
  'nature.reed.cattail_01_02',
  'nature.reed.cattail_02_02'
];

export const STAGE3_COLS = 40;
export const STAGE3_ROWS = 28;
export const STAGE3_TILE = 16;
export const STAGE3_W = STAGE3_COLS * STAGE3_TILE; // 640
export const STAGE3_H = STAGE3_ROWS * STAGE3_TILE; // 448

function s3_hash2D(x, y) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function s3_vnoise(x, y) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = s3_hash2D(xi, yi);
  const b = s3_hash2D(xi + 1, yi);
  const c = s3_hash2D(xi, yi + 1);
  const d = s3_hash2D(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function s3_fbm(x, y) {
  return s3_vnoise(x, y) * 0.55 + s3_vnoise(x * 2.1, y * 2.1) * 0.30 + s3_vnoise(x * 4.3, y * 4.3) * 0.15;
}

function s3_mixRGB(a, b, t) {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t)
  ];
}

const s3_BAYER4 = [[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];

// Smooth organic signed distance to the Great Moonlit Lake (< 0 = water, > 0 = land)
export function lakeSDF(x, y) {
  const n = (s3_fbm(x * 0.022, y * 0.022) - 0.5) * 28;
  // Main central lake basin
  const main = Math.hypot((x - 322) / 146, (y - 236) / 138) - 1.0;
  // Upper Starlight Cove inlet (shifted south so the northern shore bank is clearly walkable)
  const north = Math.hypot((x - 320) / 84, (y - 134) / 46) - 1.0;
  // South-west cove curving past the Memory Shore
  const south = Math.hypot((x - 270) / 78, (y - 326) / 54) - 1.0;
  // Smooth min union
  const smin = (a, b, k = 0.28) => {
    const h = Math.max(k - Math.abs(a - b), 0.0) / k;
    return Math.min(a, b) - h * h * k * 0.25;
  };
  let d = smin(smin(main, north), south) * 130 + n;

  // Subtract the Little Cherry-Blossom Island inside the lake (positive = land)
  const island = Math.hypot((x - 352) / 50, (y - 300) / 42) - 1.0;
  const islandDist = island * 44 - (s3_fbm(x * 0.05 + 3, y * 0.05) - 0.5) * 10;
  if (islandDist < 0) {
    return -islandDist; // Island is dry land!
  }
  return d;
}

export function isStage3WaterAt(x, y) {
  return lakeSDF(x, y) < 0;
}

function s3_distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1; const dy = y2 - y1;
  const l2 = dx * dx + dy * dy;
  if (l2 === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * dx + (py - y1) * dy) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function s3_distToPolyline(px, py, pts) {
  let best = 1e9;
  for (let i = 0; i < pts.length - 1; i++) {
    const d = s3_distToSegment(px, py, pts[i][0], pts[i][1], pts[i+1][0], pts[i+1][1]);
    if (d < best) best = d;
  }
  return best;
}

const S3_PATHS = [
  // West entrance trail -> Wooden Pier
  [[18, 224], [76, 222], [126, 224], [176, 224]],
  // West shore north spur -> Starlight Cove lookout
  [[112, 222], [108, 174], [126, 128], [180, 90], [260, 68], [320, 60]],
  // West shore south spur -> Secret Memory Shore
  [[112, 222], [108, 274], [124, 326], [160, 356]],
  // East dock -> Reflection Shrine plaza -> East Exit
  [[448, 224], [492, 224], [528, 198], [528, 168]],
  [[492, 224], [548, 228], [608, 224]],
  // East shore south spur -> stepping-stone causeway to Little Island
  [[492, 224], [486, 274], [456, 304], [412, 302]]
];

export const STAGE3_V1_META = {
  westPier: { x: 162, y: 206, w: 78, h: 36 },
  eastPier: { x: 408, y: 206, w: 72, h: 36 },
  causeway: { x: 382, y: 286, w: 76, h: 24 },
  westBoat: { x: 214, y: 260, dw: 48, dh: 19 },
  eastBoat: { x: 428, y: 260, dw: 48, dh: 19 },
  shrine: { x: 528, y: 168, dw: 47, dh: 62 },
  mapFrag: { x: 528, y: 186, w: 18, h: 18 },
  exit: { x: 590, y: 214, w: 22, h: 28 },
  westLanterns: [
    { id: 's3_lan_1', x: 170, y: 198 },
    { id: 's3_lan_2', x: 136, y: 334 }
  ],
  eastLantern: { id: 's3_lan_3', x: 496, y: 168 },
  benches: [
    { x: 340, y: 294, w: 22, h: 12 },
    { x: 164, y: 188, w: 22, h: 12 }
  ]
};

// Dedicated walkable zones for both Wooden Piers + stepping-stone causeway to Little Island
export function getStage3WalkableZones() {
  const m = STAGE3_V1_META;
  return [
    { x: m.westPier.x - 4, y: m.westPier.y, w: m.westPier.w + 8, h: m.westPier.h },
    { x: m.eastPier.x - 4, y: m.eastPier.y, w: m.eastPier.w + 8, h: m.eastPier.h },
    { x: m.causeway.x - 4, y: m.causeway.y - 2, w: m.causeway.w + 8, h: m.causeway.h + 4 }
  ];
}

function buildStage3Props() {
  const p = [];
  const add = (id, x, y, dw, dh, opts = {}) => {
    p.push({
      id, x, y, dw, dh,
      layer: opts.layer || 'depth',
      colType: opts.colType || 'walkable',
      colW: opts.colW || 0,
      colH: opts.colH || 0,
      shadow: opts.shadow || 0,
      custom: opts.custom || null,
      glow: opts.glow || null
    });
  };

  const pine = (x, y, s = 0.25) => add('forest.object.r5_02', x, y, Math.round(162 * s), Math.round(270 * s), { colType: 'solid', colW: 12, colH: 8, shadow: 15 });
  const pineM = (x, y, s = 0.25) => add('forest.object.r5_03', x, y, Math.round(121 * s), Math.round(192 * s), { colType: 'solid', colW: 10, colH: 7, shadow: 12 });
  const oak = (x, y, s = 0.23) => add('forest.object.r5_01', x, y, Math.round(231 * s), Math.round(269 * s), { colType: 'solid', colW: 15, colH: 9, shadow: 20 });
  const sakura = (x, y, s = 0.24) => add('forest.object.r5_04', x, y, Math.round(174 * s), Math.round(220 * s), { colType: 'solid', colW: 13, colH: 8, shadow: 16 });
  const shrub = (x, y, id = 'forest.object.r7_07', s = 0.30) => add(id, x, y, Math.round(66 * s), Math.round(59 * s), { colType: 'walkable', shadow: 7 });
  const fern = (x, y, id = 'forest.object.r8_02', s = 0.26) => add(id, x, y, Math.round(74 * s), Math.round(60 * s), { colType: 'walkable', layer: 'ground' });
  const rock = (x, y, id = 'forest.object.r7_03', s = 0.32, solid = true) => add(id, x, y, Math.round(86 * s), Math.round(74 * s), { colType: solid ? 'solid' : 'walkable', colW: solid ? 16 : 0, colH: solid ? 9 : 0, shadow: solid ? 10 : 0 });
  const flower = (x, y, id = 'forest.object.r8_06', s = 0.26) => add(id, x, y, Math.round(64 * s), Math.round(58 * s), { colType: 'walkable', layer: 'ground' });
  const lotus = (x, y, s = 0.72) => add('custom:crystal_lotus', x, y, Math.round(32 * s), Math.round(28 * s), { custom: 'crystal_lotus', colType: 'walkable', glow: 'rgba(160, 235, 255, 0.34)' });
  const petal = (x, y, id = 'nature.petal.fallen_petals_01', s = 0.42) => add(id, x, y, Math.round(48 * s), Math.round(34 * s), { colType: 'walkable', layer: 'ground' });
  const reed = (x, y, id = 'nature.reed.cattail_01_02', s = 0.40) => add(id, x, y, Math.round(34 * s), Math.round(52 * s), { colType: 'walkable' });

  // === OUTER MIDNIGHT FOREST FRAME ===
  [[32, 58], [76, 52], [128, 52], [186, 48], [244, 46], [398, 46], [456, 50], [516, 52], [574, 58], [612, 64]].forEach(([x, y], i) => {
    if (i % 3 === 0) oak(x, y, 0.24); else if (i % 2 === 0) pine(x, y, 0.26); else pineM(x, y, 0.27);
  });
  // West edge framing (leaving Stage 2 entrance clear at y=205..244)
  pine(28, 118, 0.26); oak(36, 174, 0.23); pineM(28, 282, 0.25); oak(38, 342, 0.24); pine(30, 404, 0.26);
  // East edge framing (leaving Stage 4 exit clear at y=205..246)
  pine(612, 116, 0.26); oak(602, 168, 0.22); pineM(610, 284, 0.25); oak(602, 344, 0.24); pine(612, 404, 0.26);
  // South border
  [[78, 430], [142, 432], [208, 430], [344, 432], [434, 432], [510, 428], [568, 426]].forEach(([x, y], i) => {
    if (i % 2 === 0) pine(x, y, 0.25); else oak(x, y, 0.22);
  });

  // === REGION A: LAKESIDE ENTRANCE (West) ===
  shrub(68, 194, 'forest.object.r7_08', 0.30);
  shrub(74, 256, 'forest.object.r7_07', 0.28);
  fern(56, 252, 'forest.object.r8_02', 0.28);
  flower(94, 248, 'forest.object.r8_06', 0.26);
  flower(64, 198, 'forest.object.r8_07', 0.25);
  rock(126, 182, 'forest.object.r7_05', 0.28, true);

  // === REGION B: REEDS ALONG CALM SHORELINES ===
  reed(186, 152, 'nature.reed.cattail_01_02', 0.38);
  reed(198, 134, 'nature.reed.cattail_02_02', 0.36);
  reed(190, 276, 'nature.reed.cattail_01_02', 0.38);
  reed(210, 316, 'nature.reed.cattail_02_02', 0.36);
  reed(424, 146, 'nature.reed.cattail_01_02', 0.36);
  reed(448, 336, 'nature.reed.cattail_02_02', 0.36);
  reed(316, 336, 'nature.reed.cattail_01_02', 0.34);

  // === REGION C: WOODEN PIERS & DOCKED LANTERN ROWBOATS ===
  add('custom:rowboat', STAGE3_V1_META.westBoat.x, STAGE3_V1_META.westBoat.y, STAGE3_V1_META.westBoat.dw, STAGE3_V1_META.westBoat.dh, { custom: 'rowboat', layer: 'boat', colType: 'walkable' });
  add('custom:rowboat', STAGE3_V1_META.eastBoat.x, STAGE3_V1_META.eastBoat.y, STAGE3_V1_META.eastBoat.dw, STAGE3_V1_META.eastBoat.dh, { custom: 'rowboat', layer: 'boat', colType: 'walkable' });

  // === REGION D: THE LITTLE CHERRY-BLOSSOM ISLAND (Open Crescent Courtyard) ===
  sakura(322, 278, 0.21);
  sakura(380, 278, 0.21);
  sakura(324, 326, 0.19);
  shrub(378, 322, 'forest.object.r7_08', 0.28);
  petal(344, 296, 'nature.petal.fallen_petals_01', 0.44);
  petal(360, 300, 'nature.petal.fallen_petals_02', 0.42);
  lotus(352, 284, 0.68);
  flower(356, 322, 'forest.object.r8_06', 0.22);
  flower(336, 314, 'forest.object.r8_07', 0.21);

  // === REGION E: THE STARLIGHT COVE (North Shore) ===
  rock(246, 78, 'forest.object.r7_03', 0.34, true);
  rock(394, 80, 'forest.object.r7_03', 0.34, true);
  rock(294, 64, 'forest.object.r7_05', 0.28, true);
  rock(348, 64, 'forest.object.r7_05', 0.28, true);
  lotus(264, 72, 0.78);
  lotus(374, 74, 0.76);
  lotus(172, 102, 0.70);
  fern(228, 92, 'forest.object.r8_01', 0.26);
  fern(410, 96, 'forest.object.r8_02', 0.26);
  flower(252, 86, 'forest.object.r8_07', 0.24);
  flower(384, 92, 'forest.object.r8_06', 0.24);
  pineM(154, 102, 0.24);

  // === REGION F: THE REFLECTION SHRINE (East Shore Plaza) ===
  rock(488, 128, 'forest.object.r7_04', 0.32, true);
  rock(568, 128, 'forest.object.r7_04', 0.32, true);
  rock(486, 174, 'forest.object.r7_05', 0.26, true);
  rock(572, 174, 'forest.object.r7_05', 0.26, true);
  lotus(504, 176, 0.72);
  lotus(552, 176, 0.72);
  fern(498, 142, 'forest.object.r8_02', 0.26);
  fern(560, 144, 'forest.object.r8_01', 0.26);
  // Custom Nano Banana Crescent Moon Reflection Shrine!
  add('custom:moon_shrine', STAGE3_V1_META.shrine.x, STAGE3_V1_META.shrine.y, STAGE3_V1_META.shrine.dw, STAGE3_V1_META.shrine.dh, { custom: 'moon_shrine', colType: 'solid', colW: 26, colH: 14, shadow: 18, glow: 'rgba(110, 232, 255, 0.36)' });

  // East exit framing rocks & glowing lotus
  rock(578, 198, 'forest.object.r7_05', 0.26, true);
  rock(578, 248, 'forest.object.r7_05', 0.26, true);
  lotus(564, 248, 0.65);

  // === REGION G: THE SECRET MEMORY SHORE (South-West Cove) ===
  sakura(126, 368, 0.25);
  sakura(186, 378, 0.24);
  petal(152, 356, 'nature.petal.fallen_petals_01', 0.45);
  petal(168, 366, 'nature.petal.fallen_petals_02', 0.42);
  lotus(178, 336, 0.74);
  rock(98, 338, 'forest.object.r7_04', 0.30, true);
  fern(116, 326, 'forest.object.r8_02', 0.28);
  flower(144, 372, 'forest.object.r8_06', 0.26);
  shrub(82, 314, 'forest.object.r7_08', 0.28);

  return p;
}

export const STAGE3_PROPS = buildStage3Props();

export function buildStage3BlueprintGrid() {
  const tiles = [];
  const zones = getStage3WalkableZones();
  for (let ty = 0; ty < STAGE3_ROWS; ty++) {
    const row = [];
    for (let tx = 0; tx < STAGE3_COLS; tx++) {
      const px = tx * STAGE3_TILE + 8;
      const py = ty * STAGE3_TILE + 8;
      if (tx === 0 || ty === 0 || tx === STAGE3_COLS - 1 || ty === STAGE3_ROWS - 1) {
        row.push(7);
        continue;
      }
      const onZone = zones.some((z) => px >= z.x && px <= z.x + z.w && py >= z.y && py <= z.y + z.h);
      if (onZone) {
        row.push(3);
        continue;
      }
      if (isStage3WaterAt(px, py)) {
        row.push(1);
        continue;
      }
      const dp = Math.min(...S3_PATHS.map((pts) => s3_distToPolyline(px, py, pts)));
      if (dp < 14) {
        row.push(2);
        continue;
      }
      row.push(6);
    }
    tiles.push(row);
  }
  return { cols: STAGE3_COLS, rows: STAGE3_ROWS, tiles };
}

export function getStage3BlueprintSolidBoxes() {
  const boxes = [];
  for (const prop of STAGE3_PROPS) {
    if (prop.colType === 'solid' && prop.colW > 0 && prop.colH > 0) {
      boxes.push({
        x: Math.round(prop.x - prop.colW / 2),
        y: Math.round(prop.y - prop.colH),
        w: prop.colW,
        h: prop.colH
      });
    }
  }
  return boxes;
}

export class Stage3HQLake {
  constructor(assets) {
    this.assets = assets;
    this.cols = STAGE3_COLS;
    this.rows = STAGE3_ROWS;
    this.tileSize = STAGE3_TILE;
    this.props = STAGE3_PROPS;
    this.groundProps = this.props.filter((p) => p.layer === 'ground');
    this.boatProps = this.props.filter((p) => p.layer === 'boat');
    this.depthProps = this.props.filter((p) => p.layer !== 'ground' && p.layer !== 'boat');
    this.terrainCanvas = null;
    this.baked = false;
    getS3Img('moon_shrine', S3_MOON_SHRINE_SRC);
    getS3Img('rowboat', S3_ROWBOAT_SRC);
    getS3Img('crystal_lotus', S3_CRYSTAL_LOTUS_SRC);
    // Romantic boat journey state machine
    this.journey = null;
  }

  isBoatJourneyActive() {
    return Boolean(this.journey && this.journey.state !== 'IDLE');
  }

  startBoatJourney(direction, app) {
    if (this.isBoatJourneyActive()) return false;
    const east = (direction === 'east');
    const startBoatX = east ? STAGE3_V1_META.westBoat.x : STAGE3_V1_META.eastBoat.x;
    const endBoatX = east ? STAGE3_V1_META.eastBoat.x : STAGE3_V1_META.westBoat.x;
    const boatY = STAGE3_V1_META.westBoat.y;
    this.journey = {
      dir: direction,
      state: 'APPROACH_BOAT',
      t: 0,
      startBoatX,
      endBoatX,
      boatX: startBoatX,
      boatY,
      pierStartX: east ? 214 : 432,
      pierEndX: east ? 432 : 214,
      pierY: 224,
      soufX: app.soufiane.x,
      soufY: app.soufiane.y,
      marwaX: app.marwa.x,
      marwaY: app.marwa.y,
      gestureGlow: 0,
      offerHand: false,
      inBoat: false
    };
    return true;
  }

  updateBoatJourney(dt, app) {
    const j = this.journey;
    if (!j || j.state === 'IDLE') return;
    j.t += dt;
    const t = j.t;
    const east = (j.dir === 'east');
    const lerp = (a, b, k) => a + (b - a) * Math.max(0, Math.min(1, k));
    const smooth = (k) => { const c = Math.max(0, Math.min(1, k)); return c * c * (3 - 2 * c); };

    j.offerHand = false;
    j.gestureGlow = 0;
    j.inBoat = false;

    if (t < 0.8) {
      j.state = 'APPROACH_BOAT';
      const k = smooth(t / 0.8);
      app.soufiane.x = lerp(j.soufX, j.pierStartX + (east ? 8 : -8), k);
      app.soufiane.y = lerp(j.soufY, j.pierY, k);
      app.marwa.x = lerp(j.marwaX, j.pierStartX + (east ? -10 : 10), k);
      app.marwa.y = lerp(j.marwaY, j.pierY, k);
      app.soufiane.dir = east ? 'left' : 'right';
      app.marwa.dir = east ? 'right' : 'left';
    } else if (t < 1.6) {
      j.state = 'OFFER_HAND';
      j.offerHand = true;
      app.soufiane.dir = east ? 'left' : 'right';
      app.marwa.dir = east ? 'right' : 'left';
    } else if (t < 2.3) {
      j.state = 'ACCEPT_HAND';
      j.offerHand = true;
      const k = smooth((t - 1.6) / 0.7);
      app.marwa.x = lerp(j.pierStartX + (east ? -10 : 10), j.pierStartX + (east ? -2 : 2), k);
    } else if (t < 3.3) {
      j.state = 'BOARD_BOAT';
      const k = smooth((t - 2.3) / 1.0);
      // Marwa steps into boat first, then Soufiane
      const km = smooth((t - 2.3) / 0.55);
      const ks = smooth((t - 2.7) / 0.55);
      app.marwa.x = lerp(j.pierStartX + (east ? -2 : 2), j.startBoatX - 10, km);
      app.marwa.y = lerp(j.pierY, j.boatY - 24, km);
      app.soufiane.x = lerp(j.pierStartX + (east ? 8 : -8), j.startBoatX + 4, ks);
      app.soufiane.y = lerp(j.pierY, j.boatY - 24, ks);
      j.inBoat = k > 0.85;
    } else if (t < 4.5) {
      j.state = 'ROMANTIC_GESTURE';
      j.inBoat = true;
      const k = Math.sin(((t - 3.3) / 1.2) * Math.PI);
      j.gestureGlow = k;
      app.marwa.x = j.startBoatX - 10 + k * 3;
      app.marwa.y = j.boatY - 24;
      app.soufiane.x = j.startBoatX + 4 - k * 3;
      app.soufiane.y = j.boatY - 24;
      app.marwa.dir = 'right';
      app.soufiane.dir = 'left';
    } else if (t < 5.0) {
      j.state = 'SIT_BOAT';
      j.inBoat = true;
      app.marwa.x = j.startBoatX - 9;
      app.marwa.y = j.boatY - 23;
      app.soufiane.x = j.startBoatX + 3;
      app.soufiane.y = j.boatY - 23;
      app.soufiane.dir = east ? 'right' : 'left';
      app.marwa.dir = east ? 'right' : 'left';
    } else if (t < 9.5) {
      j.state = 'BOAT_TRAVEL';
      j.inBoat = true;
      const k = smooth((t - 5.0) / 4.5);
      const arc = Math.sin(k * Math.PI) * -46; // graceful curve through open moonlit water north of island
      j.boatX = lerp(j.startBoatX, j.endBoatX, k);
      j.boatY = STAGE3_V1_META.westBoat.y + arc;
      const bob = Math.sin(t * 2.8) * 1.1;
      app.marwa.x = j.boatX - 9;
      app.marwa.y = j.boatY - 23 + bob;
      app.soufiane.x = j.boatX + 3;
      app.soufiane.y = j.boatY - 23 + bob;
      app.soufiane.dir = east ? 'right' : 'left';
      app.marwa.dir = east ? 'right' : 'left';
    } else if (t < 10.2) {
      j.state = 'BOAT_ARRIVAL';
      j.inBoat = true;
      j.boatX = j.endBoatX;
      j.boatY = STAGE3_V1_META.westBoat.y;
      app.marwa.x = j.endBoatX - 9;
      app.marwa.y = j.boatY - 23;
      app.soufiane.x = j.endBoatX + 3;
      app.soufiane.y = j.boatY - 23;
    } else if (t < 11.4) {
      j.state = 'DISEMBARK';
      j.boatX = j.endBoatX;
      j.boatY = STAGE3_V1_META.westBoat.y;
      const km = smooth((t - 10.2) / 0.65);
      const ks = smooth((t - 10.55) / 0.65);
      app.marwa.x = lerp(j.endBoatX - 9, j.pierEndX + (east ? 8 : -8), km);
      app.marwa.y = lerp(j.boatY - 23, j.pierY, km);
      app.soufiane.x = lerp(j.endBoatX + 3, j.pierEndX + (east ? -8 : 8), ks);
      app.soufiane.y = lerp(j.boatY - 23, j.pierY, ks);
    } else {
      // Complete journey!
      j.state = 'IDLE';
      this.journey = null;
      app.ui.toast(east ? 'Arrived at the East Moonlit Shore! 🌙' : 'Returned to the West Dock.');
      app.saveCurrentGame();
      return;
    }
    if (app.camera && typeof app.camera.follow === 'function') {
      const targetX = j.inBoat ? j.boatX : (app.soufiane.x + 8);
      const targetY = j.inBoat ? j.boatY - 12 : (app.soufiane.y + 8);
      app.camera.follow(targetX, targetY, app.world.widthPx, app.world.heightPx, dt);
    }
  }

  _ensureBaked() {
    if (this.baked) return;
    const c = document.createElement('canvas');
    c.width = STAGE3_W;
    c.height = STAGE3_H;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(STAGE3_W, STAGE3_H);
    const data = img.data;

    // Twilight Moonlit Lake palette (midnight indigo, soft moon-blue, turquoise shallows, lavender shore shadows)
    const gDeep = [24, 48, 62];
    const gMid = [34, 68, 78];
    const gSoft = [52, 92, 94];
    const shoreSand = [116, 122, 134];
    const shoreLight = [152, 158, 174];
    const pathDark = [88, 86, 102];
    const pathMid = [126, 122, 138];
    const pathHi = [158, 154, 172];
    const wEdge = [72, 158, 186];
    const wShallow = [42, 112, 152];
    const wMid = [26, 72, 118];
    const wDeep = [18, 44, 88];
    const moonStoneD = [96, 104, 128];
    const moonStoneL = [156, 166, 192];

    const shadows = this.props.filter((p) => p.shadow > 0).map((p) => [p.x, p.y - 2, p.shadow]);

    for (let y = 0; y < STAGE3_H; y++) {
      for (let x = 0; x < STAGE3_W; x++) {
        const idx = (y * STAGE3_W + x) * 4;
        const n = s3_fbm(x * 0.03, y * 0.03);
        const micro = s3_hash2D(x, y);
        const bayer = s3_BAYER4[y & 3][x & 3] / 16.0;
        const ld = lakeSDF(x, y);

        let col = s3_mixRGB(gDeep, gMid, Math.min(1, n * 1.4));
        if (n + (bayer - 0.5) * 0.14 > 0.6) col = gSoft;
        if (micro > 0.91) col = [col[0] + 10, col[1] + 14, col[2] + 16];
        else if (micro < 0.08) col = [col[0] - 6, col[1] - 8, col[2] - 8];

        // Edge midnight forest vignette
        const ed = Math.min(x, y, STAGE3_W - x, STAGE3_H - y);
        if (ed < 46) {
          col = s3_mixRGB(col, [12, 20, 38], ((46 - ed) / 46) * 0.62);
        }

        // Moonlit sandy shoreline rim
        if (ld >= 0 && ld < 11) {
          const st = 1 - ld / 11;
          col = s3_mixRGB(col, bayer > 0.5 ? shoreLight : shoreSand, st * 0.78);
        }

        // Organic twilight stone/dirt paths
        if (ld >= 2) {
          const dp = Math.min(...S3_PATHS.map((pts) => s3_distToPolyline(x, y, pts)));
          const pd = dp + (s3_fbm(x * 0.09, y * 0.09) - 0.5) * 8;
          if (pd < 15) {
            if (pd > 11.8) col = s3_mixRGB(col, pathDark, 0.75);
            else {
              col = s3_mixRGB(pathMid, pathHi, s3_fbm(x * 0.14 + 5, y * 0.14));
              if (micro > 0.93) col = [col[0] + 14, col[1] + 14, col[2] + 18];
            }
          }
        }

        // Reflection Shrine crescent moonstone plaza (528, 162)
        const sd = Math.hypot(x - 528, (y - 164) * 1.12);
        if (sd < 46) {
          const ring = Math.abs(sd - 34) < 2.2 || Math.abs(sd - 20) < 1.8;
          const seam = (x % 12 === 0 || y % 10 === 0);
          if (sd > 40 && bayer > 0.4) col = s3_mixRGB(col, moonStoneL, 0.55);
          else if (sd <= 40) col = ring ? [116, 224, 245] : (seam ? moonStoneD : moonStoneL);
        }

        // Cherry-blossom island soft petal ground tint (352, 294)
        const id = Math.hypot((x - 352) * 0.9, y - 294);
        if (ld >= 0 && id < 36) {
          col = s3_mixRGB(col, [72, 108, 104], (1 - id / 36) * 0.55);
          if (micro > 0.93) col = [238, 184, 208];
        }

        // Organic Great Moonlit Lake water bathymetry
        if (ld < 0) {
          const depth = Math.min(1, -ld / 52);
          if (depth < 0.12) col = wEdge;
          else if (depth < 0.34) col = s3_mixRGB(wEdge, wShallow, (depth - 0.12) / 0.22);
          else if (depth < 0.65) col = s3_mixRGB(wShallow, wMid, (depth - 0.34) / 0.31);
          else col = s3_mixRGB(wMid, wDeep, (depth - 0.65) / 0.35);

          // Soft static moonlight glow band down the lake center (smooth vertical fade, zero seam)
          const moonDx = Math.abs(x - 322) / (22 + Math.max(0, y - 84) * 0.11);
          if (moonDx < 1.65 && y > 76 && y < 356) {
            const vyTop = Math.min(1, (y - 76) / 34);
            const vyBot = Math.min(1, (356 - y) / 96);
            const vy = vyTop * vyTop * (3 - 2 * vyTop) * vyBot * vyBot * (3 - 2 * vyBot);
            const hx = Math.max(0, 1 - moonDx / 1.65);
            const mt = hx * hx * vy * 0.26;
            col = s3_mixRGB(col, [182, 224, 248], mt);
          }
        }

        // Grounded shadows on dry land
        if (ld >= 1) {
          for (let s = 0; s < shadows.length; s++) {
            const [sx, sy, sr] = shadows[s];
            const dx = (x - sx) / sr;
            const dy = (y - sy) / (sr * 0.48);
            const dd = dx * dx + dy * dy;
            if (dd < 1.0) {
              const st = (1 - dd) * 0.28;
              col = [Math.round(col[0]*(1-st)), Math.round(col[1]*(1-st)), Math.round(col[2]*(1-st))];
            }
          }
        }

        data[idx] = Math.max(0, Math.min(255, col[0]));
        data[idx+1] = Math.max(0, Math.min(255, col[1]));
        data[idx+2] = Math.max(0, Math.min(255, col[2]));
        data[idx+3] = 255;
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
    const t = time || 0;

    // 1. Baked seamless twilight lake & shore
    ctx.drawImage(this.terrainCanvas, cx, cy, vw, vh, 0, 0, vw, vh);

    // 2. Soft moon halo + organic broken silver moonlight shimmer glints across lake center
    const mhx = Math.round(322 - cx), mhy = Math.round(138 - cy);
    if (mhx > -60 && mhx < vw + 60 && mhy > -60 && mhy < vh + 60) {
      const mh = ctx.createRadialGradient(mhx, mhy, 4, mhx, mhy, 54);
      mh.addColorStop(0, 'rgba(216, 242, 255, 0.22)');
      mh.addColorStop(0.55, 'rgba(156, 214, 248, 0.09)');
      mh.addColorStop(1, 'rgba(120, 180, 230, 0)');
      ctx.fillStyle = mh;
      ctx.beginPath(); ctx.arc(mhx, mhy, 54, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = 0; i < 46; i++) {
      const y = 92 + i * 5 + Math.round(Math.sin(i * 2.1) * 1.5);
      if (!isStage3WaterAt(322, y)) continue;
      const vyFade = Math.min(1, (y - 90) / 36) * Math.min(1, (340 - y) / 90);
      if (vyFade <= 0.04) continue;
      const spread = 8 + (y - 92) * 0.085;
      const segs = (i % 3 === 0) ? 2 : 1;
      for (let s = 0; s < segs; s++) {
        const seed = i * 17.3 + s * 31.7;
        const off = Math.sin(seed + t * (0.7 + (i % 4) * 0.14)) * spread;
        const w = Math.max(2, Math.round(3 + (s3_hash2D(i, s + 3) * 9) * (0.65 + 0.35 * Math.sin(t * 2.1 + seed))));
        const gx = Math.round(322 + off - w / 2) - cx;
        const gy = y - cy;
        if (gx + w < -6 || gx > vw + 6 || gy < -4 || gy > vh + 4) continue;
        if (!isStage3WaterAt(322 + off, y)) continue;
        const pulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.4 + seed));
        const a = vyFade * pulse * 0.38;
        ctx.fillStyle = (s === 0 && i % 4 === 0)
          ? `rgba(236, 248, 255, ${(a * 1.15).toFixed(2)})`
          : `rgba(186, 232, 255, ${a.toFixed(2)})`;
        ctx.fillRect(gx, gy, w, 1);
      }
    }

    // 3. Soft animated horizontal ripples across lake
    for (let i = 0; i < 24; i++) {
      const wx = 190 + ((i * 37) % 250) + Math.sin(t * 0.8 + i) * 6;
      const wy = 98 + ((i * 43) % 250);
      if (!isStage3WaterAt(wx, wy)) continue;
      const rx = Math.round(wx - cx), ry = Math.round(wy - cy);
      if (rx < -12 || rx > vw + 12 || ry < -4 || ry > vh + 4) continue;
      ctx.fillStyle = 'rgba(182, 232, 252, 0.34)';
      ctx.fillRect(rx, ry, 5 + (i % 3) * 2, 1);
    }

    // 4. Starlight Cove layered rocky brook waterfall (flows cleanly into north inlet)
    const wfx = Math.round(302 - cx), wfy = Math.round(86 - cy);
    if (wfx + 40 > 0 && wfx < vw && wfy + 32 > 0 && wfy < vh) {
      // Rocky cliff ledge & side boulders
      ctx.fillStyle = '#253142';
      ctx.fillRect(wfx - 4, wfy - 4, 44, 10);
      ctx.fillStyle = '#3d4d63';
      ctx.fillRect(wfx - 2, wfy - 3, 40, 6);
      ctx.fillStyle = '#5a6d86';
      ctx.fillRect(wfx, wfy - 3, 8, 4);
      ctx.fillRect(wfx + 28, wfy - 3, 8, 4);
      // Cascade core
      ctx.fillStyle = '#2b7ba8';
      ctx.fillRect(wfx + 6, wfy + 1, 24, 16);
      ctx.fillStyle = '#4cb3d4';
      ctx.fillRect(wfx + 8, wfy + 1, 20, 15);
      // Animated white foam ribbons
      for (let s = 0; s < 6; s++) {
        const sy = Math.round((t * 24 + s * 3.7) % 13);
        const rx = wfx + 8 + s * 3;
        ctx.fillStyle = (s % 2 === 0) ? 'rgba(232, 250, 255, 0.90)' : 'rgba(182, 236, 252, 0.78)';
        ctx.fillRect(rx, wfy + 1 + sy, 2, 4);
      }
      // Crest lip & splash pool foam
      ctx.fillStyle = 'rgba(232, 250, 255, 0.85)';
      ctx.fillRect(wfx + 6, wfy, 24, 2);
      const pw = Math.round(28 + Math.sin(t * 3.1) * 2);
      ctx.fillStyle = 'rgba(220, 246, 255, 0.56)';
      ctx.fillRect(wfx + 18 - Math.round(pw / 2), wfy + 15, pw, 3);
      ctx.fillStyle = 'rgba(240, 252, 255, 0.75)';
      ctx.fillRect(wfx + 9, wfy + 14, 18, 2);
      // Mist sparkles
      for (let m = 0; m < 4; m++) {
        const mx = wfx + 8 + ((m * 7 + Math.round(Math.sin(t * 2 + m) * 2)) % 22);
        const my = wfy + 13 - Math.round((t * 8 + m * 2.5) % 5);
        ctx.fillStyle = 'rgba(224, 248, 255, 0.58)';
        ctx.fillRect(mx, my, 1, 1);
      }
    }

    // 5. Handcrafted green lilypads with pink lotus blossoms
    const drawLilypad = (wx, wy, hasLotus) => {
      const lx = Math.round(wx - cx), ly = Math.round(wy - cy);
      if (lx < -12 || lx > vw + 12 || ly < -12 || ly > vh + 12) return;
      ctx.fillStyle = '#215447';
      ctx.fillRect(lx - 4, ly - 2, 8, 5);
      ctx.fillStyle = '#3c856b';
      ctx.fillRect(lx - 3, ly - 3, 6, 4);
      if (hasLotus) {
        ctx.fillStyle = '#ff9fc8';
        ctx.fillRect(lx - 2, ly - 4, 4, 3);
        ctx.fillStyle = '#fff0f7';
        ctx.fillRect(lx - 1, ly - 4, 2, 2);
      }
    };
    drawLilypad(248, 168, true);
    drawLilypad(262, 178, false);
    drawLilypad(238, 294, true);
    drawLilypad(268, 316, false);
    drawLilypad(396, 178, true);
    drawLilypad(402, 192, false);
    drawLilypad(398, 336, true);

    // 6. Floating golden paper lanterns gently bobbing on the Moonlit Lake!
    const lanterns = [
      [274, 152], [358, 144], [292, 196], [372, 188],
      [266, 258], [312, 242], [294, 326], [386, 256], [420, 272], [238, 146]
    ];
    for (let i = 0; i < lanterns.length; i++) {
      const [bx, by] = lanterns[i];
      const lx = Math.round(bx + Math.sin(t * 0.7 + i * 1.9) * 3) - cx;
      const ly = Math.round(by + Math.cos(t * 1.1 + i * 1.3) * 1.5) - cy;
      if (lx < -24 || lx > vw + 24 || ly < -24 || ly > vh + 24) continue;
      const g = ctx.createRadialGradient(lx, ly, 1, lx, ly, 16);
      g.addColorStop(0, 'rgba(255, 212, 110, 0.42)');
      g.addColorStop(1, 'rgba(255, 190, 80, 0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(lx, ly, 16, 0, Math.PI * 2); ctx.fill();
      // Tiny golden reflection line below lantern
      ctx.fillStyle = 'rgba(255, 210, 112, 0.35)';
      ctx.fillRect(lx - 2, ly + 4, 4, 1);
      ctx.fillRect(lx - 1, ly + 6, 2, 1);
      // Paper lantern body
      ctx.fillStyle = '#a65e24';
      ctx.fillRect(lx - 2, ly - 1, 5, 4);
      ctx.fillStyle = '#ffd978';
      ctx.fillRect(lx - 1, ly - 2, 3, 4);
      ctx.fillStyle = '#fff6cc';
      ctx.fillRect(lx, ly - 1, 1, 2);
    }

    // 7. Twin weathered timber Wooden Piers + Stepping-Stone Causeway to Little Island
    const drawPier = (pr, waterSide) => {
      const px = Math.round(pr.x - cx), py = Math.round(pr.y - cy);
      if (px + pr.w < -24 || px > vw + 24 || py + pr.h < -24 || py > vh + 24) return;
      // Subtle warm lantern water reflections below outer pier posts
      const outerX = (waterSide === 'right') ? px + pr.w - 4 : px + 4;
      const pulse = 0.24 + 0.10 * Math.sin(t * 2.6 + outerX * 0.05);
      ctx.fillStyle = `rgba(255, 206, 112, ${pulse.toFixed(2)})`;
      ctx.fillRect(outerX - 3, py + pr.h + 4, 6, 2);
      ctx.fillRect(outerX - 2, py + pr.h + 8, 4, 2);
      ctx.fillRect(outerX - 1, py + pr.h + 12, 2, 1);

      // Dark water pilings beneath pier + water foam ring
      ctx.fillStyle = 'rgba(130, 210, 232, 0.26)';
      for (let x = 6; x < pr.w - 4; x += 16) {
        ctx.fillRect(px + x - 1, py + pr.h + 5, 6, 1);
      }
      ctx.fillStyle = '#261812';
      for (let x = 6; x < pr.w - 4; x += 16) {
        ctx.fillRect(px + x, py + pr.h - 2, 4, 8);
      }
      // Warm weathered plank deck with varied grain
      ctx.fillStyle = '#4e3120';
      ctx.fillRect(px, py, pr.w, pr.h);
      for (let x = 2; x < pr.w - 2; x += 5) {
        const shade = ((x * 7) % 3);
        ctx.fillStyle = shade === 0 ? '#84593a' : (shade === 1 ? '#916443' : '#7a5134');
        ctx.fillRect(px + x, py + 2, 4, pr.h - 5);
        ctx.fillStyle = '#5a3a26';
        ctx.fillRect(px + x + 4, py + 2, 1, pr.h - 5);
      }
      // Top & bottom trim rails
      ctx.fillStyle = '#432919';
      ctx.fillRect(px, py, pr.w, 3);
      ctx.fillRect(px, py + pr.h - 4, pr.w, 4);
      ctx.fillStyle = '#9c6e4b';
      ctx.fillRect(px + 1, py + 1, pr.w - 2, 1);
      // Posts
      for (let x = 2; x < pr.w; x += 22) {
        ctx.fillStyle = '#593722';
        ctx.fillRect(px + x, py - 2, 4, 5);
        ctx.fillRect(px + x, py + pr.h - 5, 4, 5);
        ctx.fillStyle = '#8b6040';
        ctx.fillRect(px + x + 1, py - 2, 2, 2);
      }
      // Cozy lantern posts on outer corners of each pier
      const lpx = (waterSide === 'right') ? px + pr.w - 5 : px + 1;
      for (const lpy of [py - 4, py + pr.h - 7]) {
        const lg = ctx.createRadialGradient(lpx + 2, lpy + 1, 1, lpx + 2, lpy + 1, 18);
        lg.addColorStop(0, 'rgba(255, 214, 118, 0.42)');
        lg.addColorStop(1, 'rgba(255, 180, 72, 0)');
        ctx.fillStyle = lg;
        ctx.beginPath(); ctx.arc(lpx + 2, lpy + 1, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#3c2516';
        ctx.fillRect(lpx, lpy, 4, 5);
        ctx.fillStyle = '#ffd978';
        ctx.fillRect(lpx + 1, lpy + 1, 2, 2);
        ctx.fillStyle = '#fff8d4';
        ctx.fillRect(lpx + 1, lpy + 1, 1, 1);
      }
    };
    drawPier(STAGE3_V1_META.westPier, 'right');
    drawPier(STAGE3_V1_META.eastPier, 'left');

    // 7b. Collapsed old wooden bridge stubs (story cue explaining why the boat is needed!)
    const drawBrokenBridgeStub = (wx, wy, side) => {
      const bx = Math.round(wx - cx), by = Math.round(wy - cy);
      if (bx + 42 < 0 || bx > vw + 12 || by + 24 < 0 || by > vh + 12) return;
      ctx.fillStyle = '#241712';
      ctx.fillRect(bx, by + 10, 4, 8);
      ctx.fillRect(bx + 20, by + 10, 4, 8);
      ctx.fillStyle = '#4c3222';
      ctx.fillRect(bx - 2, by, 28, 12);
      ctx.fillStyle = '#734e34';
      ctx.fillRect(bx - 1, by + 1, side === 'left' ? 24 : 26, 9);
      // Jagged snapped timber ends
      ctx.fillStyle = '#5a3b27';
      if (side === 'left') {
        ctx.fillRect(bx + 24, by + 1, 5, 3);
        ctx.fillRect(bx + 22, by + 6, 4, 3);
        ctx.fillRect(bx + 26, by + 8, 2, 2);
      } else {
        ctx.fillRect(bx - 5, by + 1, 5, 3);
        ctx.fillRect(bx - 3, by + 6, 4, 3);
      }
      // Subtle warning ripple around floating splinter plank
      ctx.fillStyle = 'rgba(130, 210, 232, 0.28)';
      ctx.fillRect(bx + (side === 'left' ? 38 : -16), by + 6, 9, 1);
      ctx.fillStyle = '#62402b';
      ctx.fillRect(bx + (side === 'left' ? 39 : -15), by + 4, 7, 2);
    };
    drawBrokenBridgeStub(220, 178, 'left');
    drawBrokenBridgeStub(404, 178, 'right');

    // Subtle golden shimmer dashes showing the safe boat route from West Pier to East Pier
    for (let d = 0; d < 7; d++) {
      const dx = Math.round(256 + d * 24 - cx);
      const dy = Math.round(252 - Math.sin((d / 6) * Math.PI) * 44 - cy);
      if (dx < -8 || dx > vw + 8 || dy < -8 || dy > vh + 8) continue;
      const a = 0.20 + 0.22 * (0.5 + 0.5 * Math.sin(t * 2.2 - d * 0.7));
      ctx.fillStyle = `rgba(255, 224, 138, ${a.toFixed(2)})`;
      ctx.fillRect(dx, dy, 6, 1);
    }

    // Organic rounded mossy stepping-stone causeway connecting East Shore to Little Island
    const stones = [[392, 296], [404, 294], [416, 298], [428, 296], [440, 294], [452, 298]];
    for (let i = 0; i < stones.length; i++) {
      const [sxw, syw] = stones[i];
      const sx = Math.round(sxw - cx), sy = Math.round(syw - cy);
      // Thin animated aqua water ripple ring
      const rp = (i % 2 === 0 ? 1 : 0) + Math.round(Math.sin(t * 1.8 + i) * 0.5);
      ctx.fillStyle = 'rgba(138, 218, 238, 0.34)';
      ctx.fillRect(sx - 6 - rp, sy - 3, 12 + rp * 2, 1);
      ctx.fillRect(sx - 5, sy + 4, 10, 1);
      // Rounded submerged base shadow
      ctx.fillStyle = '#263e54';
      ctx.fillRect(sx - 5, sy - 1, 10, 5);
      ctx.fillRect(sx - 4, sy - 2, 8, 7);
      // Rounded stone face
      ctx.fillStyle = '#7e8fa3';
      ctx.fillRect(sx - 5, sy - 3, 10, 5);
      ctx.fillRect(sx - 4, sy - 4, 8, 7);
      // Top bevel highlight + moss speck
      ctx.fillStyle = '#bccbe0';
      ctx.fillRect(sx - 3, sy - 3, 6, 3);
      if (i % 2 === 0) {
        ctx.fillStyle = '#4e7e68';
        ctx.fillRect(sx + 2, sy - 2, 2, 2);
      }
    }

    // 8. Ground decorations (ferns, wildflowers, fallen petals)
    for (const p of this.groundProps) {
      const img = this.assets.getSprite(p.id);
      if (!img) continue;
      const sx = Math.round(p.x - p.dw / 2) - cx;
      const sy = Math.round(p.y - p.dh) - cy;
      if (sx + p.dw < -16 || sy + p.dh < -16 || sx > vw + 16 || sy > vh + 16) continue;
      ctx.drawImage(img, sx, sy, p.dw, p.dh);
    }

    // 9. Docked & sailing lantern-lit wooden rowboats!
    for (let bi = 0; bi < this.boatProps.length; bi++) {
      const b = this.boatProps[bi];
      const img = getS3Img('rowboat', S3_ROWBOAT_SRC);
      if (!img.complete || img.naturalWidth === 0) continue;
      const isMovingBoat = this.journey && ((this.journey.dir === 'east' && bi === 0) || (this.journey.dir === 'west' && bi === 1));
      const isHiddenDestBoat = this.journey && ((this.journey.dir === 'east' && bi === 1) || (this.journey.dir === 'west' && bi === 0));
      if (isHiddenDestBoat) continue;
      const worldX = isMovingBoat ? this.journey.boatX : b.x;
      const worldY = isMovingBoat ? this.journey.boatY : b.y;
      const bob = Math.round(Math.sin(t * (isMovingBoat ? 2.8 : 2.0) + bi * 2.4) * (isMovingBoat ? 1.5 : 1.1));
      const bx = Math.round(worldX - b.dw / 2) - cx;
      const by = Math.round(worldY - b.dh) - cy + bob;
      // Moving wake ripples behind the boat during crossing
      if (isMovingBoat && this.journey.state === 'BOAT_TRAVEL') {
        const behind = this.journey.dir === 'east' ? -1 : 1;
        for (let r = 1; r <= 4; r++) {
          const rx = bx + (this.journey.dir === 'east' ? 0 : b.dw) + behind * (r * 9);
          const ra = (0.45 - r * 0.09).toFixed(2);
          ctx.fillStyle = `rgba(196, 240, 255, ${ra})`;
          ctx.fillRect(rx, by + b.dh - 5 - r, 7, 1);
          ctx.fillRect(rx, by + b.dh + r - 1, 7, 1);
        }
      }
      // Soft water shadow & golden bow lantern halo
      ctx.fillStyle = 'rgba(10, 22, 42, 0.36)';
      ctx.fillRect(bx + 2, by + b.dh - 2, b.dw - 4, 3);
      const lg = ctx.createRadialGradient(bx + b.dw - 3, by + b.dh - 4, 1, bx + b.dw - 3, by + b.dh - 4, 16);
      lg.addColorStop(0, 'rgba(255, 220, 128, 0.50)');
      lg.addColorStop(1, 'rgba(255, 190, 90, 0)');
      ctx.fillStyle = lg;
      ctx.beginPath(); ctx.arc(bx + b.dw - 3, by + b.dh - 4, 16, 0, Math.PI * 2); ctx.fill();
      ctx.drawImage(img, bx, by, b.dw, b.dh);

      // Soft warm blush heart glow during OFFER_HAND or ROMANTIC_GESTURE
      if (isMovingBoat && (this.journey.gestureGlow > 0.05 || this.journey.offerHand)) {
        const gx = bx + Math.round(b.dw / 2);
        const gy = by - 12;
        const intensity = this.journey.offerHand ? 0.45 : this.journey.gestureGlow;
        const rg = ctx.createRadialGradient(gx, gy, 2, gx, gy, 22);
        rg.addColorStop(0, `rgba(255, 174, 212, ${(0.42 * intensity).toFixed(2)})`);
        rg.addColorStop(1, 'rgba(255, 140, 190, 0)');
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.arc(gx, gy, 22, 0, Math.PI * 2); ctx.fill();
        // Tiny rising pixel heart between Soufiane & Marwa
        const hy = gy - Math.round(Math.sin(t * 4) * 2) - 4;
        ctx.fillStyle = `rgba(255, 118, 168, ${Math.min(1, intensity * 1.1).toFixed(2)})`;
        ctx.fillRect(gx - 2, hy, 2, 2);
        ctx.fillRect(gx + 1, hy, 2, 2);
        ctx.fillRect(gx - 1, hy + 1, 3, 2);
        ctx.fillRect(gx, hy + 3, 1, 1);
      }
    }

    // 9b. Subtle twinkling twilight star reflections in the deep lake water
    const starPts = [
      [256, 134], [286, 118], [358, 122], [386, 146],
      [232, 212], [274, 224], [362, 216], [248, 328], [292, 344], [398, 228]
    ];
    for (let s = 0; s < starPts.length; s++) {
      const [sxw, syw] = starPts[s];
      if (!isStage3WaterAt(sxw, syw)) continue;
      const sx = Math.round(sxw - cx), sy = Math.round(syw - cy);
      if (sx < -4 || sx > vw + 4 || sy < -4 || sy > vh + 4) continue;
      const tw = 0.25 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.9 + s * 2.1), 2);
      ctx.fillStyle = `rgba(226, 244, 255, ${tw.toFixed(2)})`;
      ctx.fillRect(sx, sy, 1, 1);
      if (tw > 0.72) {
        ctx.fillStyle = `rgba(200, 232, 255, ${(tw * 0.45).toFixed(2)})`;
        ctx.fillRect(sx - 1, sy, 3, 1);
      }
    }

    // 9c. Gentle drifting pink cherry-blossom petals around Little Island & Memory Shore
    for (let pt = 0; pt < 10; pt++) {
      const isIsland = pt < 6;
      const bx = isIsland ? 352 : 156;
      const by = isIsland ? 292 : 352;
      const px = Math.round(bx + Math.sin(t * 0.55 + pt * 1.7) * (isIsland ? 36 : 28) + ((pt * 19) % 24) - 12) - cx;
      const py = Math.round(by + ((t * 5.5 + pt * 9) % 34) - 16) - cy;
      if (px < -4 || px > vw + 4 || py < -4 || py > vh + 4) continue;
      ctx.fillStyle = (pt % 2 === 0) ? 'rgba(255, 198, 222, 0.76)' : 'rgba(246, 168, 200, 0.64)';
      ctx.fillRect(px, py, 2, 1);
    }

    // 10. Drifting silver & lavender moonlit fireflies
    for (let f = 0; f < 16; f++) {
      const fx = Math.round(((f * 47 + 28) % (STAGE3_W - 40)) + 20 + Math.sin(t * 0.8 + f * 2.3) * 16) - cx;
      const fy = Math.round(((f * 39 + 24) % (STAGE3_H - 40)) + 20 + Math.cos(t * 0.65 + f * 1.5) * 11) - cy;
      if (fx < -4 || fx > vw + 4 || fy < -4 || fy > vh + 4) continue;
      const alpha = 0.32 + 0.58 * (0.5 + 0.5 * Math.sin(t * 2.7 + f * 1.7));
      ctx.fillStyle = (f % 2 === 0) ? `rgba(170, 240, 255, ${alpha.toFixed(2)})` : `rgba(255, 234, 152, ${alpha.toFixed(2)})`;
      ctx.fillRect(fx, fy, 2, 2);
    }

    // 11. Subtle pier lantern warm glow pools
    for (const lp of [...STAGE3_V1_META.westLanterns, STAGE3_V1_META.eastLantern]) {
      const lx = Math.round(lp.x - cx), ly = Math.round(lp.y - cy);
      const gl = ctx.createRadialGradient(lx, ly, 2, lx, ly, 24);
      gl.addColorStop(0, 'rgba(255, 214, 128, 0.34)');
      gl.addColorStop(1, 'rgba(255, 190, 90, 0)');
      ctx.fillStyle = gl;
      ctx.beginPath(); ctx.arc(lx, ly, 24, 0, Math.PI * 2); ctx.fill();
    }

    if (showCollision) {
      ctx.fillStyle = 'rgba(255, 60, 80, 0.32)';
      for (let ty = 0; ty < world.rows; ty++) {
        for (let tx = 0; tx < world.cols; tx++) {
          if (world.isTileSolid(tx, ty)) ctx.fillRect(tx * 16 - cx, ty * 16 - cy, 16, 16);
        }
      }
    }
  }

  getDepthRenderables() {
    const list = [];
    for (const p of this.depthProps) {
      list.push({
        ySort: p.y,
        draw: (ctx, camX, camY) => {
          let img = null;
          if (p.custom === 'moon_shrine') img = getS3Img('moon_shrine', S3_MOON_SHRINE_SRC);
          else if (p.custom === 'crystal_lotus') img = getS3Img('crystal_lotus', S3_CRYSTAL_LOTUS_SRC);
          else img = this.assets.getSprite(p.id);
          if (!img || !img.complete || img.naturalWidth === 0) return;
          const sx = Math.round(p.x - p.dw / 2) - Math.round(camX);
          const sy = Math.round(p.y - p.dh) - Math.round(camY);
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
    return list;
  }
}
