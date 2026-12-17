// Heart Quest — Terrain System V4 (Production): Continuous World-Space Connected Water SDF Renderer
// Unified water network: Ocean <-> Northern River Mouth <-> River Channel <-> Freshwater Lake <-> SE Outflow <-> Ocean
// Zero 16x16 staircase coastlines, zero disconnected water patches, zero abrupt mouth seams.

function hash2d(x, y) {
  let h = ((x * 374761393) + (y * 668265263)) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
  return (h ^ (h >>> 16)) >>> 0;
}

function smoothNoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const n00 = (hash2d(xi, yi) & 0xffff) / 65535;
  const n10 = (hash2d(xi + 1, yi) & 0xffff) / 65535;
  const n01 = (hash2d(xi, yi + 1) & 0xffff) / 65535;
  const n11 = (hash2d(xi + 1, yi + 1) & 0xffff) / 65535;
  return (n00 * (1 - u) + n10 * u) * (1 - v) + (n01 * (1 - u) + n11 * u) * v;
}

function distSeg(px, py, ax, ay, bx, by) {
  const vx = bx - ax, vy = by - ay;
  const wx = px - ax, wy = py - ay;
  const c1 = vx * wx + vy * wy;
  if (c1 <= 0) return Math.hypot(px - ax, py - ay);
  const c2 = vx * vx + vy * vy;
  if (c2 <= c1) return Math.hypot(px - bx, py - by);
  const b = c1 / c2;
  return Math.hypot(px - (ax + b * vx), py - (ay + b * vy));
}

function distPolyline(px, py, pts) {
  let best = 1e9;
  for (let i = 0; i < pts.length - 1; i++) {
    const d = distSeg(px, py, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
    if (d < best) best = d;
  }
  return best;
}

// Polynomial smooth minimum for organic river/lake junctions (zero 90-degree corners)
function smin(a, b, k = 8.0) {
  const h = Math.max(k - Math.abs(a - b), 0.0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

function clamp01(v) {
  return v < 0 ? 0 : (v > 1 ? 1 : v);
}

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function lerpColor(rgbA, rgbB, t) {
  const r = Math.round(rgbA[0] + (rgbB[0] - rgbA[0]) * t);
  const g = Math.round(rgbA[1] + (rgbB[1] - rgbA[1]) * t);
  const b = Math.round(rgbA[2] + (rgbB[2] - rgbA[2]) * t);
  return `rgb(${r},${g},${b})`;
}

export class TerrainAutotilerV4 {
  constructor(width = 704, height = 416) {
    this.width = width;
    this.height = height;
    this.canvas = null;
    this.pal = {
      oceanDeep: '#6ec4df',
      oceanMid: '#7bcde6',
      oceanShallow: '#95ddf2',
      waterFoam: '#d9f4ff',
      pondDeep: '#65b8de',
      pondMid: '#7bc9eb',
      pondShallow: '#99def6',
      sandLight: '#f6e2b8',
      sandMain: '#f2d9a6',
      sandWet: '#e0c088',
      grassLight: '#a6cc6b',
      grassMid: '#98c15e',
      grassWarm: '#8ab453',
      grassEdge: '#729943',
      grassDark: '#618537',
      outline: '#6f523b',
      dirtLight: '#e7c48c',
      dirtMain: '#dfb97e',
      dirtEdge: '#c59960',
      dirtSpeck: '#a87d4b',
      stoneLight: '#ded8ce',
      stoneMain: '#c8c1b7',
      stoneWarm: '#bcb4a9',
      stoneDark: '#92897e',
      stoneMoss: '#7ea64e'
    };
    this._rgb = {
      oceanDeep: hexToRgb(this.pal.oceanDeep),
      oceanMid: hexToRgb(this.pal.oceanMid),
      oceanShallow: hexToRgb(this.pal.oceanShallow),
      pondDeep: hexToRgb(this.pal.pondDeep),
      pondMid: hexToRgb(this.pal.pondMid),
      pondShallow: hexToRgb(this.pal.pondShallow)
    };

    // Broad, sweeping organic path splines (in world pixels)
    this.pathSplines = [
      // Main West-to-East sweeping spine: Spawn -> Crossroads -> Wooden Bridge -> East Stone Bridge
      [[104, 224], [156, 222], [202, 188], [248, 186], [298, 210], [348, 214], [404, 222], [446, 214], [492, 200], [538, 184], [588, 178], [628, 176]],
      // Sanctuary branch: Spine -> Rune Circle
      [[202, 188], [190, 152], [174, 128]],
      // Enchanted Flower Garden branch: Crossroads -> Archway
      [[348, 214], [376, 178], [410, 148], [424, 112], [424, 92]],
      // Resting Bench spur
      [[556, 182], [566, 208], [564, 226]]
    ];

    // Connected River Channel: Northern Ocean Mouth -> Under Wooden Bridge -> Freshwater Lake
    this.streamSpline = [
      [530, 26], [526, 52], [516, 82], [494, 116], [472, 156], [468, 204], [476, 240], [482, 268]
    ];

    // Connected SE Outflow Channel: Freshwater Lake -> Organic River Mouth -> Southern/Eastern Ocean
    this.outflowSpline = [
      [488, 304], [512, 318], [536, 334], [562, 350], [590, 368]
    ];
  }

  // Organic island grass & sand SDF (zero 16x16 staircase blocks)
  _islandMetrics(wx, wy) {
    const nx = (wx - 344) / 292;
    const ny = (wy - 202) / 154;
    const angle = Math.atan2(ny, nx);
    const lobe =
      Math.sin(angle * 3 + 0.6) * 0.045 +
      Math.cos(angle * 5 - 1.1) * 0.025 +
      Math.sin(wx * 0.024 + wy * 0.019) * 0.022;
    // Northern bay indent around northern river mouth (wx ~ 526, wy < 80)
    const northInlet = Math.exp(-Math.pow((wx - 526) / 40, 2)) * Math.max(0, (100 - wy) / 100) * 0.24;
    // Subtle SE cove indent around lake outflow mouth (wx ~ 552, wy ~ 344)
    const seInlet = Math.exp(-Math.pow((wx - 548) / 42, 2) - Math.pow((wy - 342) / 36, 2)) * 0.14;
    // SW cove curve for rowboat (wx < 150, wy > 290)
    const swCove = Math.exp(-Math.pow((wx - 82) / 55, 2) - Math.pow((wy - 332) / 42, 2)) * 0.09;
    // NW sanctuary fullness
    const nwBulge = Math.exp(-Math.pow((wx - 155) / 110, 2) - Math.pow((wy - 105) / 80, 2)) * -0.09;

    const d = Math.hypot(nx, ny) + lobe + northInlet + seInlet + swCove + nwBulge;
    const grassLimit = 0.89;
    const beachCove = Math.sin(angle * 4 - 0.5) * 0.018 + Math.cos(wx * 0.032 - wy * 0.025) * 0.014;
    const sandWidth =
      0.115 +
      beachCove +
      0.045 * Math.sin(angle * 2 + 1.8) +
      0.065 * Math.exp(-Math.pow((wx - 106) / 72, 2) - Math.pow((wy - 322) / 62, 2));
    return { d, grassLimit, sandLimit: grassLimit + sandWidth };
  }

  _pondDist(wx, wy) {
    // Organic kidney-shaped freshwater lake centered near (476, 294)
    const dx = (wx - 476) / 62;
    const dy = (wy - 294) / 42;
    const a = Math.atan2(dy, dx);
    const kidney =
      Math.sin(a * 2 + 0.7) * 0.08 +
      Math.cos(a * 3 - 0.4) * 0.055 +
      Math.exp(-Math.pow((wx - 494) / 28, 2) - Math.pow((wy - 258) / 24, 2)) * -0.16;
    return (Math.hypot(dx, dy) + kidney - 1.0) * 48;
  }

  _streamDist(wx, wy) {
    const d = distPolyline(wx, wy, this.streamSpline);
    // Natural river width variation + smooth flare near the northern ocean mouth
    const northFlare = Math.max(0, (96 - wy) / 96) * 14.5;
    const width = 11.2 + Math.sin(wy * 0.055) * 1.9 + northFlare;
    return d - width;
  }

  _outflowDist(wx, wy) {
    const d = distPolyline(wx, wy, this.outflowSpline);
    // Smooth flare as the lake outflow opens into the southern/eastern ocean
    const mouthFlare = Math.max(0, (wx - 506) / 84) * 14.0;
    const width = 10.5 + Math.sin(wx * 0.08) * 1.5 + mouthFlare;
    return d - width;
  }

  // Unified connected water signed distance: < 0 means continuous water (river, lake, or outflow)
  _waterDist(wx, wy) {
    const pD = this._pondDist(wx, wy);
    const sD = this._streamDist(wx, wy);
    const oD = this._outflowDist(wx, wy);
    return smin(smin(pD, sD, 11.0), oD, 12.0);
  }

  _pathDist(wx, wy) {
    let best = 1e9;
    for (const sp of this.pathSplines) {
      const d = distPolyline(wx, wy, sp);
      if (d < best) best = d;
    }
    const wob = Math.sin(wx * 0.13 + wy * 0.09) * 1.4 + Math.cos(wx * 0.07 - wy * 0.15) * 1.0;
    return best - (11.5 + wob);
  }

  _isStoneBridge(wx, wy) {
    return wx >= 624 && wx <= 704 && wy >= 156 && wy <= 198;
  }

  _runeCircleDist(wx, wy) {
    return Math.hypot(wx - 168, wy - 118) - 34;
  }

  // Unified water test used by BOTH rendering and tile collision
  isWaterAt(wx, wy) {
    if (this._isStoneBridge(wx, wy)) return false;
    const { d, sandLimit } = this._islandMetrics(wx, wy);
    if (d > sandLimit) return true;
    return this._waterDist(wx, wy) <= 0;
  }

  bakeAndBuildGrid(cols = 44, rows = 26, tileSize = 16, config = {}) {
    const c = document.createElement('canvas');
    c.width = this.width;
    c.height = this.height;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const showDetails = config.detailLevel !== 'base';
    const treeShadows = config.treeShadows || [];
    const grid = Array.from({ length: rows }, () => new Array(cols).fill('water'));

    for (let wy = 0; wy < this.height; wy++) {
      for (let wx = 0; wx < this.width; wx++) {
        const h = hash2d(wx, wy);
        const { d, grassLimit, sandLimit } = this._islandMetrics(wx, wy);
        const inBridge = this._isStoneBridge(wx, wy);

        // 1. Stone Bridge Exit (East)
        if (inBridge) {
          const edge = (wy <= 158 || wy >= 196 || wx === 624);
          if (edge) {
            ctx.fillStyle = this.pal.outline;
          } else {
            const row = Math.floor(wy / 7), col = Math.floor((wx + (row % 2) * 5) / 10);
            const mortar = (wy % 7 === 0) || ((wx + (row % 2) * 5) % 10 === 0);
            ctx.fillStyle = mortar ? this.pal.stoneDark : (hash2d(col, row) % 3 === 0 ? this.pal.stoneWarm : this.pal.stoneMain);
          }
          ctx.fillRect(wx, wy, 1, 1);
          continue;
        }

        const pondD = this._pondDist(wx, wy);
        const waterD = this._waterDist(wx, wy);
        const isInlandWater = waterD <= 0;
        const isOcean = d > sandLimit;

        // 2. Unified Continuous Water (Ocean, River Mouths, River Channel, Freshwater Lake, SE Outflow)
        if (isOcean || isInlandWater) {
          const fNoise = smoothNoise(wx * 0.045, wy * 0.045);
          // Smooth blend factor between freshwater (0) and ocean (1) — zero abrupt color seam!
          const oceanBlend = clamp01((d - (grassLimit - 0.03)) / ((sandLimit + 0.08) - (grassLimit - 0.03)));
          const inMouth = isInlandWater && d > grassLimit - 0.04;

          // Distance to dry land shoreline:
          // - In ocean outside river mouths: distance from outer beach sandLimit
          // - In inland water: -waterD (distance inward from banks)
          const shoreDistOcean = (d - sandLimit) * 200;
          const shoreDistInland = -waterD;
          const effShoreDist = isOcean
            ? (inlandChannelNear(this, wx, wy) ? Math.max(shoreDistOcean, 10) : shoreDistOcean)
            : (d > sandLimit - 0.04 ? Math.max(shoreDistInland, 8) : shoreDistInland);

          // Outer island beach shoreline foam (suppressed inside open river mouths!)
          if (isOcean && !inMouth && shoreDistOcean < 26) {
            const waveWob = Math.sin(wx * 0.07 + wy * 0.05) * 2.2 + (fNoise - 0.5) * 4.5;
            const shoreFoamThick = 1.4 + fNoise * 2.4;
            const outerCrest = Math.abs(shoreDistOcean - (15.5 + waveWob)) < (0.45 + fNoise * 0.65) && (fNoise > 0.34);
            if (shoreDistOcean < shoreFoamThick && (fNoise > 0.22 || shoreDistOcean < 1.1)) {
              ctx.fillStyle = this.pal.waterFoam;
              ctx.fillRect(wx, wy, 1, 1);
              continue;
            }
            if (shoreDistOcean < 11 + waveWob * 1.1) {
              ctx.fillStyle = this.pal.oceanShallow;
              ctx.fillRect(wx, wy, 1, 1);
              continue;
            }
            if (outerCrest) {
              ctx.fillStyle = this.pal.waterFoam;
              ctx.fillRect(wx, wy, 1, 1);
              continue;
            }
          }

          // Dry-land bank outline strictly along land edges (never across river mouths!)
          if (!isOcean && effShoreDist < 1.25 && d <= grassLimit + 0.01) {
            ctx.fillStyle = this.pal.outline;
          } else if (!isOcean && effShoreDist < 2.9 && !inMouth) {
            ctx.fillStyle = this.pal.waterFoam;
          } else if (inMouth && fNoise > 0.64 && ((wx + wy) % 11 === 0) && effShoreDist < 8) {
            // Subtle mouth current foam flecks (no blocking wall)
            ctx.fillStyle = this.pal.waterFoam;
          } else if (effShoreDist < 7.5 && !isOcean) {
            ctx.fillStyle = lerpColor(this._rgb.pondShallow, this._rgb.oceanShallow, oceanBlend);
          } else if (pondD < -16 && !isOcean) {
            ctx.fillStyle = lerpColor(this._rgb.pondDeep, this._rgb.oceanDeep, oceanBlend);
          } else {
            const ripple = ((wx + wy * 2) % 27 === 0 && h % 6 === 0);
            const deep = ((wx + wy) % 37 === 0 && h % 5 === 0);
            if (ripple) {
              ctx.fillStyle = lerpColor(this._rgb.pondShallow, this._rgb.oceanShallow, oceanBlend);
            } else if (deep) {
              ctx.fillStyle = lerpColor(this._rgb.pondDeep, this._rgb.oceanDeep, oceanBlend);
            } else {
              ctx.fillStyle = lerpColor(this._rgb.pondMid, this._rgb.oceanMid, oceanBlend);
            }
          }
          ctx.fillRect(wx, wy, 1, 1);
          continue;
        }

        // 3. Sandy Beach Perimeter
        const grassEdgeWob = Math.sin(wx * 0.19 + wy * 0.14) * 0.012 + Math.cos(wx * 0.11 - wy * 0.21) * 0.010;
        if (d > grassLimit + grassEdgeWob) {
          if (d < grassLimit + grassEdgeWob + 0.008) {
            ctx.fillStyle = this.pal.grassEdge;
          } else if (d > sandLimit - 0.018) {
            ctx.fillStyle = this.pal.sandWet;
          } else {
            const speck = (h % 37 === 0);
            ctx.fillStyle = speck ? this.pal.sandWet : (h % 11 === 0 ? this.pal.sandLight : this.pal.sandMain);
          }
          ctx.fillRect(wx, wy, 1, 1);
          continue;
        }

        // 4. Rune Circle Stone Paving
        const runeD = this._runeCircleDist(wx, wy);
        if (runeD <= 0) {
          if (runeD > -1.2) {
            ctx.fillStyle = this.pal.outline;
          } else {
            const ang = Math.atan2(wy - 118, wx - 168);
            const ring = Math.floor(Math.hypot(wx - 168, wy - 118) / 9);
            const seg = Math.floor((ang + Math.PI) / (Math.PI / (3 + ring * 2)));
            const mortar = (Math.hypot(wx - 168, wy - 118) % 9 < 1.1) || (((ang + Math.PI) % (Math.PI / (3 + ring * 2))) < 0.08);
            ctx.fillStyle = mortar ? (hash2d(seg, ring) % 3 === 0 ? this.pal.stoneMoss : this.pal.stoneDark) : (hash2d(seg, ring) % 2 === 0 ? this.pal.stoneMain : this.pal.stoneWarm);
          }
          ctx.fillRect(wx, wy, 1, 1);
          continue;
        }

        // 5. Broad Winding Dirt Paths
        const pathD = this._pathDist(wx, wy);
        if (pathD <= 0) {
          if (pathD > -1.4) {
            ctx.fillStyle = (h % 4 === 0) ? this.pal.grassWarm : this.pal.dirtEdge;
          } else {
            const speck = (h % 29 === 0);
            ctx.fillStyle = speck ? this.pal.dirtSpeck : (h % 9 === 0 ? this.pal.dirtLight : this.pal.dirtMain);
          }
          ctx.fillRect(wx, wy, 1, 1);
          continue;
        }

        // 6. Cohesive Dithered Meadow Grass + Grounded Tree Shadows + Organic Micro-Blades
        let col = this.pal.grassLight;
        const zone = smoothNoise(wx * 0.014, wy * 0.014);
        const sub = smoothNoise(wx * 0.038 + 11.4, wy * 0.038 + 5.7);
        const meadowBlend = zone * 0.62 + sub * 0.38;
        const checker = ((wx + wy) & 1) === 0;

        if (config.detailLevel === 'v6') {
          if (meadowBlend > 0.61 || (meadowBlend > 0.55 && checker)) {
            col = this.pal.grassMid;
          } else if (meadowBlend < 0.33 && checker && (h % 3 === 0)) {
            col = this.pal.grassWarm;
          }
          if (pathD < 5.0 && (h % 5 === 0)) col = this.pal.grassWarm;
          if (waterD < 8.5 && (h % 7 === 0) && checker) col = this.pal.grassEdge;
        } else {
          if (zone > 0.56 && sub > 0.42) col = this.pal.grassMid;
          else if (zone < 0.36 && sub > 0.52) col = this.pal.grassWarm;
          if (pathD < 5.5 && (h % 4 === 0)) col = this.pal.grassWarm;
          if (waterD < 8.0 && (wx % 4 === 0) && (wy % 3 === 0)) col = this.pal.grassEdge;
        }

        // Soft dithered canopy shadows + root ambient occlusion so trees sit naturally on ground
        for (const ts of treeShadows) {
          const sd = Math.hypot((wx - ts[0]) / ts[2], (wy - ts[1]) / (ts[2] * 0.62));
          const rootD = Math.hypot((wx - ts[0]) / (ts[2] * 0.44), (wy - (ts[1] + 1)) / (ts[2] * 0.24));
          if (rootD < 1.0) {
            col = rootD < 0.58 ? this.pal.grassDark : this.pal.grassEdge;
          } else if (sd < 1.0 && (sd < 0.66 || checker)) {
            col = sd < 0.62 ? this.pal.grassEdge : this.pal.grassWarm;
          }
        }

        if (showDetails) {
          if (config.detailLevel === 'v6') {
            if (h % 137 === 0) col = this.pal.grassEdge;
          } else if ((wx % 11 === 0) && (wy % 9 === 0) && (h % 3 === 0)) {
            col = this.pal.grassEdge;
          }
        }
        ctx.fillStyle = col;
        ctx.fillRect(wx, wy, 1, 1);
      }
    }

    // Populate 44x26 terrain classification grid from exact same SDF
    for (let ty = 0; ty < rows; ty++) {
      for (let tx = 0; tx < cols; tx++) {
        const wx = tx * tileSize + 8;
        const wy = ty * tileSize + 8;
        if (this._isStoneBridge(wx, wy)) {
          grid[ty][tx] = 'stone';
          continue;
        }
        if (this.isWaterAt(wx, wy)) {
          grid[ty][tx] = 'water';
          continue;
        }
        const { d, grassLimit } = this._islandMetrics(wx, wy);
        if (d > grassLimit) {
          grid[ty][tx] = 'sand';
        } else if (this._pathDist(wx, wy) <= 0) {
          grid[ty][tx] = 'dirt';
        } else {
          grid[ty][tx] = 'grass';
        }
      }
    }

    this.canvas = c;
    return { canvas: c, grid };
  }

  draw(ctx, cx = 0, cy = 0, viewW = 704, viewH = 416, time = 0) {
    if (!this.canvas) return;
    ctx.drawImage(this.canvas, cx, cy, viewW, viewH, 0, 0, viewW, viewH);

    // Animated pond sparkles, river current ripples, outflow glints, and ocean sparkles
    const frame = Math.floor(time * 2.5);
    const drift = Math.sin(time * 1.6) * 2;
    ctx.fillStyle = this.pal.waterFoam;
    const pondSparkles = [[456, 286], [492, 304], [472, 318], [506, 280], [476, 266]];
    for (let i = 0; i < pondSparkles.length; i++) {
      if ((frame + i) % 3 === 0) {
        const [sx, sy] = pondSparkles[i];
        ctx.fillRect(sx - cx, sy - cy, 2, 1);
        ctx.fillRect(sx - cx + 1, sy - cy - 1, 1, 3);
      }
    }
    // Gentle directional ripples in river, lake, and SE outflow
    ctx.fillStyle = 'rgba(217, 244, 255, 0.58)';
    const ripples = [
      [466, 294], [486, 276], [498, 308],
      [468, 174], [492, 118], [520, 62],
      [518, 322], [540, 336], [560, 348]
    ];
    for (let i = 0; i < ripples.length; i++) {
      const rx = Math.round(ripples[i][0] + ((i % 2 === 0 ? 1 : -1) * drift)) - cx;
      const ry = ripples[i][1] - cy;
      ctx.fillRect(rx, ry, 5, 1);
    }
    // Subtle ocean glints
    const oceanGlints = [[48, 160], [180, 386], [610, 340], [570, 48], [320, 34]];
    for (let i = 0; i < oceanGlints.length; i++) {
      if ((frame + i * 2) % 4 < 2) {
        ctx.fillRect(oceanGlints[i][0] - cx, oceanGlints[i][1] - cy, 4, 1);
      }
    }
  }
}

function inlandChannelNear(tiler, wx, wy) {
  return tiler._waterDist(wx, wy) < 8;
}
