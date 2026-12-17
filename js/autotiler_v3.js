// Heart Quest — Terrain System V3: Organic Multi-Scale Pixel-Art Autotiler
// Test-only V3 module (does NOT modify V2 autotiler.js or production maps).
// Features:
//  1. Continuous world-space organic water shorelines with varied thickness, shallow-water gradient,
//     diagonal river/stream smoothing, and consistent pastel foam accents.
//  2. Continuous organic dirt paths with diagonal bends, variable width, natural intersections,
//     rounded endings, worn edges, and pebble wear.
//  3. Multi-scale grass zones (clean, textured, clover, flower, worn, tall, tree-root).
//  4. Coherent world-space flagstone/cobblestone paving with moss details and organic outer edges.

export const DIR_N  = 1;
export const DIR_NE = 2;
export const DIR_E  = 4;
export const DIR_SE = 8;
export const DIR_S  = 16;
export const DIR_SW = 32;
export const DIR_W  = 64;
export const DIR_NW = 128;

export const AUTOTILE_V3_ASSET_IDS = [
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
  'coast.object.r5_01',
  'coast.object.r5_02',
  'coast.object.r5_03',
  'coast.object.r5_04',
  'coast.object.r5_08',
  'coast.object.r5_09',
  'coast.object.r5_10'
];

function hash2d(x, y) {
  let h = ((x * 374761393) + (y * 668265263)) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
  return (h ^ (h >>> 16)) >>> 0;
}

// Smooth low-frequency 2D value noise for macro environmental zones
function smoothNoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const n00 = (hash2d(xi, yi) & 0xffff) / 65535;
  const n10 = (hash2d(xi + 1, yi) & 0xffff) / 65535;
  const n01 = (hash2d(xi, yi + 1) & 0xffff) / 65535;
  const n11 = (hash2d(xi + 1, yi + 1) & 0xffff) / 65535;
  const nx0 = n00 * (1 - u) + n10 * u;
  const nx1 = n01 * (1 - u) + n11 * u;
  return nx0 * (1 - v) + nx1 * v;
}

export class TerrainAutotilerV3 {
  constructor(assets) {
    this.assets = assets;
    this.tileCache = new Map();
    // Approved Heart Quest bright pastel meadow palette
    this.pal = {
      grassLight: '#a6cc6b',
      grassMid: '#94bd5b',
      grassWarm: '#8ab353',
      grassEdge: '#729943',
      grassDark: '#668b3b',
      outline: '#6f523b',
      sandMain: '#f5dfb4',
      sandWarm: '#edd19e',
      sandShade: '#e2c58e',
      waterDeep: '#6ec4ea',
      waterMid: '#7fd0f0',
      waterShallow: '#9ae0f7',
      waterFoam: '#d9f4ff',
      dirtMain: '#e2bd85',
      dirtMid: '#d5ad73',
      dirtEdge: '#c59960',
      dirtSpeck: '#a87d4b',
      stoneMain: '#c9c2b8',
      stoneLight: '#dfd9cf',
      stoneWarm: '#bdb5aa',
      stoneDark: '#948b80',
      stoneMoss: '#7fa84f',
      cliffDark: '#785135'
    };
  }

  getMask8(grid, tx, ty, matchFn) {
    const rows = grid.length;
    const cols = grid[0].length;
    const isMatch = (x, y) => {
      if (x < 0 || y < 0 || x >= cols || y >= rows) return false;
      return matchFn(grid[y][x]);
    };
    let m = 0;
    if (isMatch(tx, ty - 1)) m |= DIR_N;
    if (isMatch(tx + 1, ty - 1)) m |= DIR_NE;
    if (isMatch(tx + 1, ty)) m |= DIR_E;
    if (isMatch(tx + 1, ty + 1)) m |= DIR_SE;
    if (isMatch(tx, ty + 1)) m |= DIR_S;
    if (isMatch(tx - 1, ty + 1)) m |= DIR_SW;
    if (isMatch(tx - 1, ty)) m |= DIR_W;
    if (isMatch(tx - 1, ty - 1)) m |= DIR_NW;
    return m;
  }

  _makeCanvas(key, drawFn) {
    if (this.tileCache.has(key)) return this.tileCache.get(key);
    const c = document.createElement('canvas');
    c.width = 16;
    c.height = 16;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    drawFn(ctx);
    this.tileCache.set(key, c);
    return c;
  }

  // Continuous world-space organic wave offset (pixel-aligned, seamless across tile boundaries)
  _shoreWave(wx, wy) {
    return (
      Math.sin(wx * 0.21 + wy * 0.13) * 1.15 +
      Math.cos(wx * 0.11 - wy * 0.23) * 0.85
    );
  }

  // Multi-scale grass zone selection (clean open grass + seamless organic patches, zero dark 16x16 blocks)
  _getGrassTile(grid, tx, ty) {
    const t = grid[ty][tx];
    if (t === 'grass_flower') return hash2d(tx, ty) % 3 === 0 ? 'terrain.grass.pink_flower_grass_01' : 'terrain.grass.daisy_grass_01';
    if (t === 'grass_clover') return 'terrain.grass.clover_grass_01';
    if (t === 'grass_worn') return 'terrain.grass.worn_grass_01';
    if (t === 'grass_root' || t === 'grass_tall') return 'terrain.grass.light_grass_01';

    const nearPath = this.getMask8(grid, tx, ty, (v) => v === 'dirt' || v === 'stone');
    const h = hash2d(tx, ty);
    if (nearPath && (h % 5 === 0)) return 'terrain.grass.worn_grass_01';

    const zone = smoothNoise(tx * 0.22, ty * 0.22);
    const detail = smoothNoise(tx * 0.55 + 17.3, ty * 0.55 + 9.1);
    if (zone > 0.72 && detail > 0.58) return 'terrain.grass.clover_grass_01';
    if (zone < 0.26 && detail > 0.65) return h % 2 === 0 ? 'terrain.grass.daisy_grass_01' : 'terrain.grass.pink_flower_grass_01';
    if (zone > 0.48 && detail > 0.52) return 'terrain.grass.light_grass_02';
    return 'terrain.grass.light_grass_01';
  }

  _getGrassOverlayTile(grid, tx, ty) {
    const t = grid[ty][tx];
    const baseId = this._getGrassTile(grid, tx, ty);
    if (t !== 'grass_root' && t !== 'grass_tall') {
      return this.assets.getSprite(baseId);
    }
    const key = `gv3_${t}_${tx}_${ty}`;
    return this._makeCanvas(key, (ctx) => {
      const gImg = this.assets.getSprite(baseId);
      if (gImg) ctx.drawImage(gImg, 0, 0, 16, 16);
      if (t === 'grass_root') {
        // Soft pixel-dithered tree-root shade
        for (let y = 2; y < 14; y++) {
          for (let x = 2; x < 14; x++) {
            const d = Math.hypot(x - 7.5, y - 7.5);
            if (d < 5.5 && ((x + y) % 2 === 0 || d < 3.2)) {
              ctx.fillStyle = d < 3.0 ? this.pal.grassEdge : this.pal.grassWarm;
              ctx.fillRect(x, y, 1, 1);
            }
          }
        }
      } else if (t === 'grass_tall') {
        // Organic tall grass blades over seamless meadow grass
        const h = hash2d(tx, ty);
        for (let i = 0; i < 4; i++) {
          const bx = 2 + ((h >> (i * 3)) % 11);
          const by = 4 + ((h >> (i * 2 + 1)) % 9);
          ctx.fillStyle = this.pal.grassEdge;
          ctx.fillRect(bx, by, 1, 3);
          ctx.fillRect(bx + 2, by + 1, 1, 2);
          ctx.fillStyle = this.pal.grassMid;
          ctx.fillRect(bx + 1, by - 1, 1, 3);
        }
      }
    });
  }

  // 1. ORGANIC WATER SYSTEM (continuous world-space contour, shallow-water gradient, diagonal smoothing)
  _getWaterTile(grid, tx, ty, time) {
    const isLand = (v) => v !== 'water' && v !== 'sand';
    const landMask = this.getMask8(grid, tx, ty, isLand);
    const sandMask = this.getMask8(grid, tx, ty, (v) => v === 'sand');
    const h = hash2d(tx, ty);
    const shimmer = (Math.floor(time * 1.4 + (h % 7)) % 5 === 0) && (h % 4 === 0) ? 1 : 0;

    if (landMask === 0 && sandMask === 0 && shimmer === 0) {
      return this.assets.getSprite('terrain.water.water_tile_01');
    }

    const key = `wv3_${tx}_${ty}_${landMask}_${sandMask}_${shimmer}`;
    return this._makeCanvas(key, (ctx) => {
      const wImg = this.assets.getSprite('terrain.water.water_tile_01');
      if (wImg) ctx.drawImage(wImg, 0, 0, 16, 16);

      if (shimmer) {
        ctx.fillStyle = this.pal.waterFoam;
        ctx.fillRect(4 + (h % 6), 5 + ((h >> 3) % 5), 2, 1);
      }

      const n = !!(landMask & DIR_N), ne = !!(landMask & DIR_NE), e = !!(landMask & DIR_E), se = !!(landMask & DIR_SE);
      const s = !!(landMask & DIR_S), sw = !!(landMask & DIR_SW), w = !!(landMask & DIR_W), nw = !!(landMask & DIR_NW);

      // Smooth sand-to-water foam accent (sand owns the bank)
      if (sandMask & (DIR_N | DIR_E | DIR_S | DIR_W)) {
        for (let y = 0; y < 16; y++) {
          for (let x = 0; x < 16; x++) {
            const wx = tx * 16 + x, wy = ty * 16 + y;
            const wave = this._shoreWave(wx, wy) * 0.45;
            let d = 99;
            if (sandMask & DIR_N) d = Math.min(d, y);
            if (sandMask & DIR_S) d = Math.min(d, 15 - y);
            if (sandMask & DIR_W) d = Math.min(d, x);
            if (sandMask & DIR_E) d = Math.min(d, 15 - x);
            if (d < 1.2 + wave) {
              ctx.fillStyle = this.pal.waterFoam;
              ctx.fillRect(x, y, 1, 1);
            } else if (d < 2.8 + wave) {
              ctx.fillStyle = this.pal.waterShallow;
              ctx.fillRect(x, y, 1, 1);
            }
          }
        }
      }

      if (landMask === 0) return;

      const gImg = this.assets.getSprite('terrain.grass.light_grass_01');
      for (let y = 0; y < 16; y++) {
        for (let x = 0; x < 16; x++) {
          const wx = tx * 16 + x;
          const wy = ty * 16 + y;
          const wave = this._shoreWave(wx, wy);

          let d = 99;
          if (n) d = Math.min(d, y);
          if (s) d = Math.min(d, 15 - y);
          if (w) d = Math.min(d, x);
          if (e) d = Math.min(d, 15 - x);

          // Smooth rounded inner corners strictly within each corner quadrant (zero edge leakage!)
          if (n && w && x < 7 && y < 7) d = Math.min(d, 7 - Math.hypot(7 - x, 7 - y));
          if (n && e && x >= 9 && y < 7) d = Math.min(d, 7 - Math.hypot(x - 8, 7 - y));
          if (s && w && x < 7 && y >= 9) d = Math.min(d, 7 - Math.hypot(7 - x, y - 8));
          if (s && e && x >= 9 && y >= 9) d = Math.min(d, 7 - Math.hypot(x - 8, y - 8));

          // Concave outer corners (diagonal land only)
          if (nw && !n && !w) d = Math.min(d, Math.hypot(x + 0.5, y + 0.5) - 1.5);
          if (ne && !n && !e) d = Math.min(d, Math.hypot(15.5 - x, y + 0.5) - 1.5);
          if (sw && !s && !w) d = Math.min(d, Math.hypot(x + 0.5, 15.5 - y) - 1.5);
          if (se && !s && !e) d = Math.min(d, Math.hypot(15.5 - x, 15.5 - y) - 1.5);

          const eff = d - wave * 0.55;
          if (eff < 1.8) {
            if (gImg) ctx.drawImage(gImg, x, y, 1, 1, x, y, 1, 1);
          } else if (eff < 2.8) {
            ctx.fillStyle = this.pal.outline;
            ctx.fillRect(x, y, 1, 1);
          } else if (eff < 4.1) {
            ctx.fillStyle = this.pal.waterFoam;
            ctx.fillRect(x, y, 1, 1);
          } else if (eff < 6.0) {
            ctx.fillStyle = this.pal.waterShallow;
            ctx.fillRect(x, y, 1, 1);
          }
        }
      }
    });
  }

  // 2. ORGANIC SAND BEACH (single-owner seaward & landward transitions with curved contours)
  _getSandTile(grid, tx, ty) {
    const grassMask = this.getMask8(grid, tx, ty, (v) => v !== 'sand' && v !== 'water');
    const waterMask = this.getMask8(grid, tx, ty, (v) => v === 'water');
    if (grassMask === 0 && waterMask === 0) {
      return this.assets.getSprite('terrain.shoreline.shoreline_01');
    }

    const key = `sv3_${tx}_${ty}_${grassMask}_${waterMask}`;
    return this._makeCanvas(key, (ctx) => {
      const wImg = this.assets.getSprite('terrain.water.water_tile_01');
      const sImg = this.assets.getSprite('terrain.shoreline.shoreline_01');
      const gImg = this.assets.getSprite('terrain.grass.light_grass_01');
      if (sImg) ctx.drawImage(sImg, 0, 0, 16, 16);

      // Seaward sand-to-water organic curve
      if (waterMask !== 0) {
        const n = !!(waterMask & DIR_N), ne = !!(waterMask & DIR_NE), e = !!(waterMask & DIR_E), se = !!(waterMask & DIR_SE);
        const s = !!(waterMask & DIR_S), sw = !!(waterMask & DIR_SW), w = !!(waterMask & DIR_W), nw = !!(waterMask & DIR_NW);

        for (let y = 0; y < 16; y++) {
          for (let x = 0; x < 16; x++) {
            const wave = this._shoreWave(tx * 16 + x, ty * 16 + y) * 0.65;
            let d = 99;
            if (n) d = Math.min(d, y);
            if (s) d = Math.min(d, 15 - y);
            if (w) d = Math.min(d, x);
            if (e) d = Math.min(d, 15 - x);
            if (nw && !n && !w) d = Math.min(d, Math.hypot(x + 0.5, y + 0.5) - 1.2);
            if (ne && !n && !e) d = Math.min(d, Math.hypot(15.5 - x, y + 0.5) - 1.2);
            if (sw && !s && !w) d = Math.min(d, Math.hypot(x + 0.5, 15.5 - y) - 1.2);
            if (se && !s && !e) d = Math.min(d, Math.hypot(15.5 - x, 15.5 - y) - 1.2);

            const eff = d - wave;
            if (eff < 2.1) {
              if (wImg) ctx.drawImage(wImg, x, y, 1, 1, x, y, 1, 1);
            } else if (eff < 3.3) {
              ctx.fillStyle = this.pal.waterFoam;
              ctx.fillRect(x, y, 1, 1);
            } else if (eff < 4.9) {
              ctx.fillStyle = this.pal.sandShade;
              ctx.fillRect(x, y, 1, 1);
            }
          }
        }
      }

      // Landward grass-to-sand organic overlap
      if (grassMask !== 0) {
        const n = !!(grassMask & DIR_N), ne = !!(grassMask & DIR_NE), e = !!(grassMask & DIR_E), se = !!(grassMask & DIR_SE);
        const s = !!(grassMask & DIR_S), sw = !!(grassMask & DIR_SW), w = !!(grassMask & DIR_W), nw = !!(grassMask & DIR_NW);

        for (let y = 0; y < 16; y++) {
          for (let x = 0; x < 16; x++) {
            const wave = this._shoreWave(tx * 16 + x + 11, ty * 16 + y + 7) * 0.55;
            let d = 99;
            if (n) d = Math.min(d, y);
            if (s) d = Math.min(d, 15 - y);
            if (w) d = Math.min(d, x);
            if (e) d = Math.min(d, 15 - x);
            if (nw && !n && !w) d = Math.min(d, Math.hypot(x + 0.5, y + 0.5) - 1.0);
            if (ne && !n && !e) d = Math.min(d, Math.hypot(15.5 - x, y + 0.5) - 1.0);
            if (sw && !s && !w) d = Math.min(d, Math.hypot(x + 0.5, 15.5 - y) - 1.0);
            if (se && !s && !e) d = Math.min(d, Math.hypot(15.5 - x, 15.5 - y) - 1.0);

            const eff = d - wave;
            if (eff < 2.0) {
              if (gImg) ctx.drawImage(gImg, x, y, 1, 1, x, y, 1, 1);
            } else if (eff < 3.0) {
              ctx.fillStyle = this.pal.grassEdge;
              ctx.fillRect(x, y, 1, 1);
            }
          }
        }
      }
    });
  }

  // 3. ORGANIC WINDING DIRT PATHS (continuous distance-field with diagonal bends, variable width, worn edges)
  _getDirtTile(grid, tx, ty) {
    const dm = this.getMask8(grid, tx, ty, (v) => v === 'dirt' || v === 'cliff_stairs' || v === 'stone');
    const key = `dv3_${tx}_${ty}_${dm}`;
    return this._makeCanvas(key, (ctx) => {
      const gImg = this.assets.getSprite(this._getGrassTile(grid, tx, ty));
      if (gImg) ctx.drawImage(gImg, 0, 0, 16, 16);

      const n = !!(dm & DIR_N), ne = !!(dm & DIR_NE), e = !!(dm & DIR_E), se = !!(dm & DIR_SE);
      const s = !!(dm & DIR_S), sw = !!(dm & DIR_SW), w = !!(dm & DIR_W), nw = !!(dm & DIR_NW);

      // Segment distance helper for smooth curved/diagonal path connections
      const distSeg = (px, py, ax, ay, bx, by) => {
        const vx = bx - ax, vy = by - ay;
        const wx = px - ax, wy = py - ay;
        const c1 = vx * wx + vy * wy;
        if (c1 <= 0) return Math.hypot(px - ax, py - ay);
        const c2 = vx * vx + vy * vy;
        if (c2 <= c1) return Math.hypot(px - bx, py - by);
        const b = c1 / c2;
        return Math.hypot(px - (ax + b * vx), py - (ay + b * vy));
      };

      // Slight organic center offset per tile for natural hand-trodden feel
      const cx = 7.5 + Math.sin(tx * 1.3 + ty * 0.7) * 0.8;
      const cy = 7.5 + Math.cos(tx * 0.9 - ty * 1.4) * 0.8;

      for (let y = 0; y < 16; y++) {
        for (let x = 0; x < 16; x++) {
          const wx = tx * 16 + x, wy = ty * 16 + y;
          const widthVar = Math.sin(wx * 0.14 + wy * 0.09) * 0.65 + Math.cos(wx * 0.08 - wy * 0.17) * 0.45;
          let d = Math.hypot(x - cx, y - cy);

          if (n) d = Math.min(d, distSeg(x, y, cx, cy, 7.5, -1));
          if (s) d = Math.min(d, distSeg(x, y, cx, cy, 7.5, 16));
          if (w) d = Math.min(d, distSeg(x, y, cx, cy, -1, 7.5));
          if (e) d = Math.min(d, distSeg(x, y, cx, cy, 16, 7.5));

          // Diagonal smoothing across corners & diagonal path links (zero pinching at corners)
          if (ne) d = Math.min(d, distSeg(x, y, cx, cy, 15.5, -0.5));
          if (nw) d = Math.min(d, distSeg(x, y, cx, cy, -0.5, -0.5));
          if (se) d = Math.min(d, distSeg(x, y, cx, cy, 15.5, 15.5));
          if (sw) d = Math.min(d, distSeg(x, y, cx, cy, -0.5, 15.5));

          const eff = d - Math.max(-0.25, widthVar * 0.75);
          if (eff <= 4.1) {
            const h = hash2d(wx, wy);
            ctx.fillStyle = (h % 19 === 0) ? this.pal.dirtSpeck : (h % 7 === 0) ? this.pal.dirtMid : this.pal.dirtMain;
            ctx.fillRect(x, y, 1, 1);
          } else if (eff <= 4.9) {
            const h = hash2d(wx, wy);
            ctx.fillStyle = (h % 5 === 0) ? this.pal.dirtSpeck : this.pal.dirtEdge;
            ctx.fillRect(x, y, 1, 1);
          } else if (eff <= 5.7) {
            // Grass blending around path edges (subtle worn-grass rim)
            if ((wx + wy) % 3 === 0) {
              ctx.fillStyle = this.pal.grassWarm;
              ctx.fillRect(x, y, 1, 1);
            }
          }
        }
      }
    });
  }

  // 4. COHERENT FLAGSTONE / STONE PAVING (world-space irregular stones, moss crevices, organic edges)
  _getStoneTile(grid, tx, ty) {
    const sm = this.getMask8(grid, tx, ty, (v) => v === 'stone');
    const n = !!(sm & DIR_N), e = !!(sm & DIR_E), s = !!(sm & DIR_S), w = !!(sm & DIR_W);
    const key = `stv3_${tx}_${ty}_${n ? 1 : 0}${e ? 1 : 0}${s ? 1 : 0}${w ? 1 : 0}`;
    return this._makeCanvas(key, (ctx) => {
      const gImg = this.assets.getSprite(this._getGrassTile(grid, tx, ty));
      if (gImg) ctx.drawImage(gImg, 0, 0, 16, 16);

      const x0 = w ? 0 : 2;
      const x1 = e ? 16 : 14;
      const y0 = n ? 0 : 2;
      const y1 = s ? 16 : 14;

      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const wx = tx * 16 + x;
          const wy = ty * 16 + y;

          // Organic rounded outer corners
          if (!n && !w && x + y < 5) continue;
          if (!n && !e && (15 - x) + y < 5) continue;
          if (!s && !w && x + (15 - y) < 5) continue;
          if (!s && !e && (15 - x) + (15 - y) < 5) continue;

          const isOuterEdge =
            (!n && y === y0) || (!s && y === y1 - 1) || (!w && x === x0) || (!e && x === x1 - 1) ||
            (!n && !w && x + y === 5) || (!n && !e && (15 - x) + y === 5) ||
            (!s && !w && x + (15 - y) === 5) || (!s && !e && (15 - x) + (15 - y) === 5);

          if (isOuterEdge) {
            ctx.fillStyle = ((wx + wy) % 7 === 0) ? this.pal.stoneMoss : this.pal.outline;
            ctx.fillRect(x, y, 1, 1);
            continue;
          }

          // World-space staggered flagstone pattern (non-uniform across tile boundaries!)
          const row = Math.floor(wy / 6);
          const rowY = wy % 6;
          const offset = (row % 2) * 5 + ((row * 3) % 4);
          const col = Math.floor((wx + offset) / 8);
          const colX = (wx + offset) % 8;
          const stoneHash = hash2d(col, row);

          if (rowY === 0 || colX === 0) {
            // Mortar crevice with occasional moss
            ctx.fillStyle = (stoneHash % 5 === 0 && (wx + wy) % 3 === 0) ? this.pal.stoneMoss : this.pal.stoneDark;
          } else if (rowY === 1 || colX === 1) {
            ctx.fillStyle = this.pal.stoneLight;
          } else {
            ctx.fillStyle = (stoneHash % 3 === 0) ? this.pal.stoneWarm : this.pal.stoneMain;
          }
          ctx.fillRect(x, y, 1, 1);
        }
      }
    });
  }

  // 5. CLIFF & PLATEAU (official cliff walls + back-facing plateau rim)
  _getCliffTile(grid, tx, ty) {
    const t = grid[ty][tx];
    if (t === 'cliff_stairs') return { img: this.assets.getSprite('coast.object.r5_08'), underlay: true };

    const cm = this.getMask8(grid, tx, ty, (v) => v === 'cliff' || v === 'cliff_stairs' || v === 'plateau');
    const n = !!(cm & DIR_N), e = !!(cm & DIR_E), s = !!(cm & DIR_S), w = !!(cm & DIR_W);

    if (!w && e && !s) return { img: this.assets.getSprite('coast.object.r5_03'), underlay: true };
    if (!e && w && !s) return { img: this.assets.getSprite('coast.object.r5_04'), underlay: true };
    if (!w && s) return { img: this.assets.getSprite('coast.object.r5_09'), underlay: true };
    if (!e && s) return { img: this.assets.getSprite('coast.object.r5_10'), underlay: true };

    return { img: this.assets.getSprite(hash2d(tx, ty) % 2 === 0 ? 'coast.object.r5_01' : 'coast.object.r5_02'), underlay: true };
  }

  _getPlateauTile(grid, tx, ty) {
    const cm = this.getMask8(grid, tx, ty, (v) => v === 'cliff' || v === 'cliff_stairs' || v === 'plateau');
    const n = !!(cm & DIR_N), e = !!(cm & DIR_E), w = !!(cm & DIR_W);
    if (n && w && e) return this.assets.getSprite(this._getGrassTile(grid, tx, ty));

    const key = `plv3_${tx}_${ty}_${n ? 1 : 0}${e ? 1 : 0}${w ? 1 : 0}`;
    return this._makeCanvas(key, (ctx) => {
      const gImg = this.assets.getSprite(this._getGrassTile(grid, tx, ty));
      if (gImg) ctx.drawImage(gImg, 0, 0, 16, 16);
      if (!n) {
        ctx.fillStyle = this.pal.grassEdge;
        ctx.fillRect(0, 1, 16, 2);
        ctx.fillStyle = this.pal.outline;
        ctx.fillRect(0, 0, 16, 1);
      }
      if (!w) {
        ctx.fillStyle = this.pal.grassEdge;
        ctx.fillRect(1, 0, 1, 16);
        ctx.fillStyle = this.pal.outline;
        ctx.fillRect(0, 0, 1, 16);
      }
      if (!e) {
        ctx.fillStyle = this.pal.grassEdge;
        ctx.fillRect(14, 0, 1, 16);
        ctx.fillStyle = this.pal.outline;
        ctx.fillRect(15, 0, 1, 16);
      }
    });
  }

  drawTile(ctx, grid, tx, ty, sx, sy, size, time = 0) {
    const t = grid[ty][tx];
    if (t === 'water') {
      const img = this._getWaterTile(grid, tx, ty, time);
      if (img) ctx.drawImage(img, sx, sy, size, size);
      return;
    }
    if (t === 'sand') {
      const img = this._getSandTile(grid, tx, ty);
      if (img) ctx.drawImage(img, sx, sy, size, size);
      return;
    }
    if (t === 'dirt') {
      const img = this._getDirtTile(grid, tx, ty);
      if (img) ctx.drawImage(img, sx, sy, size, size);
      return;
    }
    if (t === 'stone') {
      const img = this._getStoneTile(grid, tx, ty);
      if (img) ctx.drawImage(img, sx, sy, size, size);
      return;
    }
    if (t === 'cliff' || t === 'cliff_stairs') {
      const res = this._getCliffTile(grid, tx, ty);
      if (res.underlay) {
        const bg = this.assets.getSprite(this._getGrassTile(grid, tx, ty));
        if (bg) ctx.drawImage(bg, sx, sy, size, size);
      }
      if (res.img) ctx.drawImage(res.img, sx, sy, size, size);
      return;
    }
    if (t === 'plateau') {
      const img = this._getPlateauTile(grid, tx, ty);
      if (img) ctx.drawImage(img, sx, sy, size, size);
      return;
    }

    const img = this._getGrassOverlayTile(grid, tx, ty);
    if (img) ctx.drawImage(img, sx, sy, size, size);
  }
}
