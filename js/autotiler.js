// Heart Quest — Terrain System V2: 8-Neighbour Bitmask Autotiler
// Combines official Heart Quest catalogue tiles with palette-matched 16x16 nearest-neighbour
// procedural edge/corner masks for seamless open water, narrow streams, beaches, stone, paths, and cliffs.

export const DIR_N  = 1;
export const DIR_NE = 2;
export const DIR_E  = 4;
export const DIR_SE = 8;
export const DIR_S  = 16;
export const DIR_SW = 32;
export const DIR_W  = 64;
export const DIR_NW = 128;

export const AUTOTILE_ASSET_IDS = [
  'terrain.grass.light_grass_01',
  'terrain.grass.light_grass_02',
  'terrain.grass.clover_grass_01',
  'terrain.grass.daisy_grass_01',
  'terrain.grass.pink_flower_grass_01',
  'terrain.grass.tuft_grass_01',
  'terrain.path.dirt_path_01',
  'terrain.path.dirt_path_02',
  'terrain.path.dirt_path_03',
  'terrain.path.dirt_path_04',
  'terrain.path.dirt_path_05',
  'terrain.path.dirt_path_06',
  'terrain.path.dirt_path_07',
  'terrain.path.dirt_path_08',
  'terrain.water.water_tile_01',
  'terrain.water.water_tile_02',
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

export class TerrainAutotiler {
  constructor(assets) {
    this.assets = assets;
    this.tileCache = new Map();
    // Palette matched to Heart Quest Sheet 01 (bright meadow, warm brown outlines, pastel water & sand)
    this.pal = {
      grassLight: '#a6cc6b',
      grassMid: '#8fb858',
      grassEdge: '#729943',
      outline: '#6f523b',
      sandMain: '#f5dfb4',
      sandShade: '#e2c58e',
      waterFoam: '#d9f4ff',
      waterShallow: '#8ad4f0',
      dirtMain: '#e2bd85',
      dirtMid: '#d5ad73',
      dirtEdge: '#c89e66',
      dirtSpeck: '#b38652',
      stoneMain: '#c9c2b8',
      stoneLight: '#dfd9cf',
      stoneDark: '#9e968c',
      cliffTop: '#96bf5e',
      cliffFace: '#9e704c',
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

  _grassTile(tx, ty) {
    const h = hash2d(tx, ty);
    if (h % 23 === 0) return 'terrain.grass.daisy_grass_01';
    if (h % 29 === 0) return 'terrain.grass.pink_flower_grass_01';
    if (h % 13 === 0) return 'terrain.grass.clover_grass_01';
    if (h % 19 === 0) return 'terrain.grass.tuft_grass_01';
    return h % 2 === 0 ? 'terrain.grass.light_grass_01' : 'terrain.grass.light_grass_02';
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

  // Organic 16x16 bitmask rim drawer (handles straight edges, convex outer corners, and concave inner corners)
  _drawOrganicRim(ctx, landMask, outerCol, innerCol, rimWidth = 2.6, foamCol = null) {
    const n = !!(landMask & DIR_N), ne = !!(landMask & DIR_NE), e = !!(landMask & DIR_E), se = !!(landMask & DIR_SE);
    const s = !!(landMask & DIR_S), sw = !!(landMask & DIR_SW), w = !!(landMask & DIR_W), nw = !!(landMask & DIR_NW);

    const px = (x, y, col) => {
      ctx.fillStyle = col;
      ctx.fillRect(x, y, 1, 1);
    };

    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        let d = 99;
        if (n) d = Math.min(d, y);
        if (s) d = Math.min(d, 15 - y);
        if (w) d = Math.min(d, x);
        if (e) d = Math.min(d, 15 - x);

        if (nw && !n && !w) d = Math.min(d, Math.hypot(x + 0.5, y + 0.5) - 1.0);
        if (ne && !n && !e) d = Math.min(d, Math.hypot(15.5 - x, y + 0.5) - 1.0);
        if (sw && !s && !w) d = Math.min(d, Math.hypot(x + 0.5, 15.5 - y) - 1.0);
        if (se && !s && !e) d = Math.min(d, Math.hypot(15.5 - x, 15.5 - y) - 1.0);

        const jitter = ((x * 7 + y * 13) % 3 === 0) ? 0.45 : 0;
        if (d < rimWidth - 1 + jitter) {
          px(x, y, outerCol);
        } else if (d < rimWidth + jitter) {
          px(x, y, innerCol);
        } else if (foamCol && d < rimWidth + 1.2 + jitter) {
          if ((x + y) % 2 === 0) px(x, y, foamCol);
        }
      }
    }

    // Round inner corners where two adjacent cardinals are land for smooth river/pond bends
    const roundCorner = (cx, cy, sx, sy) => {
      for (let dy = 0; dy < 4; dy++) {
        for (let dx = 0; dx < 4; dx++) {
          if (dx + dy < 4) {
            px(cx + sx * dx, cy + sy * dy, outerCol);
          } else if (dx + dy === 4) {
            px(cx + sx * dx, cy + sy * dy, innerCol);
          }
        }
      }
    };
    if (n && w) roundCorner(0, 0, 1, 1);
    if (n && e) roundCorner(15, 0, -1, 1);
    if (s && w) roundCorner(0, 15, 1, -1);
    if (s && e) roundCorner(15, 15, -1, -1);
  }

  // 1. BRIGHT MEADOW OPEN-WATER TILE (supports irregular ponds, rivers, bends, narrow streams)
  _getWaterTile(grid, tx, ty, time) {
    const landMask = this.getMask8(grid, tx, ty, (v) => v === 'grass' || v === 'dirt' || v === 'stone' || v === 'cliff');
    const sandMask = this.getMask8(grid, tx, ty, (v) => v === 'sand');
    const h = hash2d(tx, ty);
    const shimmer = (Math.floor(time * 1.4 + (h % 5)) % 4 === 0) && (h % 5 === 0) ? 1 : 0;

    if (landMask === 0 && sandMask === 0 && shimmer === 0) {
      return this.assets.getSprite('terrain.water.water_tile_01');
    }

    const key = `w_${landMask}_${sandMask & 85}_${shimmer}_${h % 3}`;
    return this._makeCanvas(key, (ctx) => {
      const wImg = this.assets.getSprite('terrain.water.water_tile_01');
      if (wImg) ctx.drawImage(wImg, 0, 0, 16, 16);

      // Subtle 1px pastel water ripple sparkles (never square patch seams)
      if (shimmer) {
        ctx.fillStyle = this.pal.waterFoam;
        ctx.fillRect(5 + (h % 5), 6 + ((h >> 3) % 4), 2, 1);
        ctx.fillRect(9 + (h % 3), 10 + ((h >> 2) % 3), 1, 1);
      }

      // Gentle foam where water meets sand (sand owns the sand bank, water only adds subtle foam)
      if (sandMask & (DIR_N | DIR_E | DIR_S | DIR_W)) {
        ctx.fillStyle = this.pal.waterFoam;
        if (sandMask & DIR_N) ctx.fillRect(0, 0, 16, 1);
        if (sandMask & DIR_S) ctx.fillRect(0, 15, 16, 1);
        if (sandMask & DIR_W) ctx.fillRect(0, 0, 1, 16);
        if (sandMask & DIR_E) ctx.fillRect(15, 0, 1, 16);
      }

      // Grass-to-water organic rim (only when adjacent to grass/dirt/stone)
      if (landMask !== 0) {
        this._drawOrganicRim(ctx, landMask, this.pal.grassLight, this.pal.outline, 2.6, this.pal.waterFoam);
      }
    });
  }

  // 2. SAND TILE (owns BOTH grass-to-sand AND sand-to-water cleanly -> ZERO double shoreline bands!)
  _getSandTile(grid, tx, ty) {
    const grassMask = this.getMask8(grid, tx, ty, (v) => v === 'grass' || v === 'dirt' || v === 'stone');
    const waterMask = this.getMask8(grid, tx, ty, (v) => v === 'water');
    if (grassMask === 0 && waterMask === 0) {
      return this.assets.getSprite('terrain.shoreline.shoreline_01');
    }

    const key = `s_${grassMask}_${waterMask}`;
    return this._makeCanvas(key, (ctx) => {
      if (waterMask !== 0) {
        const wImg = this.assets.getSprite('terrain.water.water_tile_01');
        if (wImg) ctx.drawImage(wImg, 0, 0, 16, 16);
      }
      const sImg = this.assets.getSprite('terrain.shoreline.shoreline_01');
      if (sImg) ctx.drawImage(sImg, 0, 0, 16, 16);

      if (waterMask !== 0) {
        const n = !!(waterMask & DIR_N), ne = !!(waterMask & DIR_NE), e = !!(waterMask & DIR_E), se = !!(waterMask & DIR_SE);
        const s = !!(waterMask & DIR_S), sw = !!(waterMask & DIR_SW), w = !!(waterMask & DIR_W), nw = !!(waterMask & DIR_NW);
        const wImg = this.assets.getSprite('terrain.water.water_tile_01');

        for (let y = 0; y < 16; y++) {
          for (let x = 0; x < 16; x++) {
            let d = 99;
            if (n) d = Math.min(d, y);
            if (s) d = Math.min(d, 15 - y);
            if (w) d = Math.min(d, x);
            if (e) d = Math.min(d, 15 - x);
            if (nw && !n && !w) d = Math.min(d, Math.hypot(x + 0.5, y + 0.5) - 1.0);
            if (ne && !n && !e) d = Math.min(d, Math.hypot(15.5 - x, y + 0.5) - 1.0);
            if (sw && !s && !w) d = Math.min(d, Math.hypot(x + 0.5, 15.5 - y) - 1.0);
            if (se && !s && !e) d = Math.min(d, Math.hypot(15.5 - x, 15.5 - y) - 1.0);

            const j = ((x * 5 + y * 11) % 3 === 0) ? 0.35 : 0;
            if (d < 2.2 + j) {
              if (wImg) ctx.drawImage(wImg, x, y, 1, 1, x, y, 1, 1);
            } else if (d < 3.4 + j) {
              ctx.fillStyle = this.pal.waterFoam;
              ctx.fillRect(x, y, 1, 1);
            } else if (d < 4.8 + j) {
              ctx.fillStyle = this.pal.sandShade;
              ctx.fillRect(x, y, 1, 1);
            }
          }
        }
      }

      if (grassMask !== 0) {
        this._drawOrganicRim(ctx, grassMask, this.pal.grassLight, this.pal.grassEdge, 2.5, null);
      }
    });
  }

  // 3. DIRT PATH TILE (composited from official dirt_path_01/02/07 sprites for T-junctions & rounded dead-end caps)
  _getDirtTile(grid, tx, ty) {
    const dm = this.getMask8(grid, tx, ty, (v) => v === 'dirt' || v === 'cliff_stairs' || v === 'stone');
    const n = !!(dm & DIR_N), e = !!(dm & DIR_E), s = !!(dm & DIR_S), w = !!(dm & DIR_W);
    const count = (n ? 1 : 0) + (e ? 1 : 0) + (s ? 1 : 0) + (w ? 1 : 0);

    // Exact official sprites for 4-way, straight H/V, and 90-degree bends
    if (count === 4) return { img: this.assets.getSprite('terrain.path.dirt_path_07'), fx: false, fy: false };
    if (count === 2) {
      if (e && w) return { img: this.assets.getSprite('terrain.path.dirt_path_01'), fx: false, fy: false };
      if (n && s) return { img: this.assets.getSprite('terrain.path.dirt_path_02'), fx: false, fy: false };
      if (n && e) return { img: this.assets.getSprite('terrain.path.dirt_path_03'), fx: false, fy: false };
      if (n && w) return { img: this.assets.getSprite('terrain.path.dirt_path_04'), fx: false, fy: false };
      if (s && e) return { img: this.assets.getSprite('terrain.path.dirt_path_03'), fx: false, fy: true };
      if (s && w) return { img: this.assets.getSprite('terrain.path.dirt_path_04'), fx: false, fy: true };
    }

    // Seamless T-junctions (count === 3) and organic rounded dead-end caps (count <= 1)
    const key = `d_${n ? 1 : 0}${e ? 1 : 0}${s ? 1 : 0}${w ? 1 : 0}_${hash2d(tx, ty) % 3}`;
    const canvas = this._makeCanvas(key, (ctx) => {
      const gImg = this.assets.getSprite(this._grassTile(tx, ty));
      if (gImg) ctx.drawImage(gImg, 0, 0, 16, 16);

      // Draw organic distance-field dirt shape matching official 8px inner + 1px edge width (y=3..12, x=3..12)
      for (let y = 0; y < 16; y++) {
        for (let x = 0; x < 16; x++) {
          let d = Math.hypot(x - 7.5, y - 7.5);
          if (n && y <= 7) d = Math.min(d, Math.abs(x - 7.5));
          if (s && y >= 8) d = Math.min(d, Math.abs(x - 7.5));
          if (w && x <= 7) d = Math.min(d, Math.abs(y - 7.5));
          if (e && x >= 8) d = Math.min(d, Math.abs(y - 7.5));

          const jitter = ((x * 5 + y * 11) % 7 === 0) ? 0.35 : 0;
          if (d <= 3.6 + jitter) {
            const speck = ((x * 13 + y * 7 + tx * 3) % 11 === 0);
            ctx.fillStyle = speck ? this.pal.dirtMid : this.pal.dirtMain;
            ctx.fillRect(x, y, 1, 1);
          } else if (d <= 4.7 + jitter) {
            const dark = ((x * 3 + y * 9) % 5 === 0);
            ctx.fillStyle = dark ? this.pal.dirtSpeck : this.pal.dirtEdge;
            ctx.fillRect(x, y, 1, 1);
          }
        }
      }
    });
    return { img: canvas, fx: false, fy: false };
  }

  // 4. GRASS-TO-STONE TILE (organic cobblestone paving with bevelled corners & warm-brown pixel outline)
  _getStoneTile(grid, tx, ty) {
    const sm = this.getMask8(grid, tx, ty, (v) => v === 'stone');
    const n = !!(sm & DIR_N), e = !!(sm & DIR_E), s = !!(sm & DIR_S), w = !!(sm & DIR_W);
    const h = hash2d(tx, ty) % 3;
    const key = `st_${n ? 1 : 0}${e ? 1 : 0}${s ? 1 : 0}${w ? 1 : 0}_${h}`;
    return this._makeCanvas(key, (ctx) => {
      const gImg = this.assets.getSprite(this._grassTile(tx, ty));
      if (gImg) ctx.drawImage(gImg, 0, 0, 16, 16);

      const x0 = w ? 0 : 2;
      const x1 = e ? 16 : 14;
      const y0 = n ? 0 : 2;
      const y1 = s ? 16 : 14;

      // Rounded outer corner mask for cobblestone plaza
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          if (!n && !w && x + y < 5) continue;
          if (!n && !e && (15 - x) + y < 5) continue;
          if (!s && !w && x + (15 - y) < 5) continue;
          if (!s && !e && (15 - x) + (15 - y) < 5) continue;

          const isBorder =
            (!n && y === y0) || (!s && y === y1 - 1) || (!w && x === x0) || (!e && x === x1 - 1) ||
            (!n && !w && x + y === 5) || (!n && !e && (15 - x) + y === 5) ||
            (!s && !w && x + (15 - y) === 5) || (!s && !e && (15 - x) + (15 - y) === 5);

          if (isBorder) {
            ctx.fillStyle = this.pal.outline;
          } else {
            ctx.fillStyle = this.pal.stoneMain;
          }
          ctx.fillRect(x, y, 1, 1);
        }
      }

      // Varied cobblestone joints & highlights inside stone area
      const drawStone = (bx, by, bw, bh) => {
        if (bx < x0 + 1 || by < y0 + 1 || bx + bw > x1 - 1 || by + bh > y1 - 1) return;
        ctx.fillStyle = this.pal.stoneLight;
        ctx.fillRect(bx, by, bw, bh - 1);
        ctx.fillStyle = this.pal.stoneDark;
        ctx.fillRect(bx, by + bh - 1, bw, 1);
        ctx.fillRect(bx + bw - 1, by, 1, bh);
      };
      drawStone(2 + h, 2, 5, 4);
      drawStone(9, 2 + (h % 2), 5, 5);
      drawStone(2, 8, 6, 5);
      drawStone(9 + (h % 2), 9, 5, 4);
    });
  }

  // 5. CLIFF TILE (supports front face, left/right edges, stairs, inner & outer corners, back-facing top rim)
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

  // 6. PLATEAU TOP / BACK-FACING CLIFF RIM
  _getPlateauTile(grid, tx, ty) {
    const cm = this.getMask8(grid, tx, ty, (v) => v === 'cliff' || v === 'cliff_stairs' || v === 'plateau');
    const n = !!(cm & DIR_N), e = !!(cm & DIR_E), w = !!(cm & DIR_W);
    if (n && w && e) return this.assets.getSprite(this._grassTile(tx, ty));

    const key = `pl_${n ? 1 : 0}${e ? 1 : 0}${w ? 1 : 0}_${hash2d(tx, ty) % 2}`;
    return this._makeCanvas(key, (ctx) => {
      const gImg = this.assets.getSprite(this._grassTile(tx, ty));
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
      const res = this._getDirtTile(grid, tx, ty);
      if (res && res.img) {
        if (!res.fx && !res.fy) {
          ctx.drawImage(res.img, sx, sy, size, size);
        } else {
          ctx.save();
          ctx.translate(sx + (res.fx ? size : 0), sy + (res.fy ? size : 0));
          ctx.scale(res.fx ? -1 : 1, res.fy ? -1 : 1);
          ctx.drawImage(res.img, 0, 0, size, size);
          ctx.restore();
        }
      }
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
        const bg = this.assets.getSprite(this._grassTile(tx, ty));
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

    const img = this.assets.getSprite(this._grassTile(tx, ty));
    if (img) ctx.drawImage(img, sx, sy, size, size);
  }
}
