import { buildRegionMap } from './regions.js';
import { RegionsHQ } from './maps/regions_hq.js';
import { KenneyTileset } from './tileset.js';
import { buildStageTiledMap, buildCottageExteriorMap, buildCottageInteriorMap } from './maps/index.js';
import { HQAssetLibrary } from './asset_library.js';
import { Stage1HQMeadow, STAGE1_ASSET_IDS, STAGE1_ANIM_IDS, STAGE1_V5_META, buildStage1BlueprintGrid, getStage1BlueprintSolidBoxes, getStage1WalkableZones } from './maps/stage1_hq_meadow.js';
import { Stage2HQForest, STAGE2_ASSET_IDS, STAGE2_V1_META, buildStage2BlueprintGrid, getStage2BlueprintSolidBoxes, getStage2WalkableZones } from './maps/stage2_hq_forest.js';
import { Stage3HQLake, STAGE3_ASSET_IDS, STAGE3_V1_META, buildStage3BlueprintGrid, getStage3BlueprintSolidBoxes, getStage3WalkableZones } from './maps/stage3_hq_lake.js';
import { Stage4HQGarden, STAGE4_ASSET_IDS, STAGE4_V1_META, buildStage4BlueprintGrid, getStage4BlueprintSolidBoxes } from './maps/stage4_hq_garden.js';

export const TILE_SIZE = 16;

// Tile types:
// 0 = grass, 1 = water, 2 = path, 3 = bridge/dock, 4 = sand/shore,
// 5 = flower_grass, 6 = forest_grass, 7 = stone_wall,
// 8 = stone_plaza, 9 = glowing_path, 10 = garden_tile

export class World {
  constructor() {
    this.tileSize = TILE_SIZE;
    this.currentStage = 1;
    this.currentRegion = null;
    this.currentMap = 'stage1';
    this.magicUnlocked = false;
    this.stageFlags = {};
    this.kenney = new KenneyTileset('assets/kenney/roguelikeSheet_transparent.png');
    this.hqAssets = new HQAssetLibrary('assets/heartquest/');
    this.stage1HQ = new Stage1HQMeadow(this.hqAssets);
    this.stage2HQ = new Stage2HQForest(this.hqAssets);
    this.stage3HQ = new Stage3HQLake(this.hqAssets);
    this.stage4HQ = new Stage4HQGarden(this.hqAssets);
    this.stage5HQ = new Stage5HQShrine(this.hqAssets);
    this.cottageHQ = new CottageHQHome();
    this.regionsHQ = new RegionsHQ();
    this.hqAssets.loadForIds([...new Set([...STAGE1_ASSET_IDS, ...STAGE2_ASSET_IDS, ...STAGE3_ASSET_IDS, ...STAGE4_ASSET_IDS, ...STAGE5_ASSET_IDS])], STAGE1_ANIM_IDS);
    this.maps = {
      stage1: this.buildStage1(),
      stage2: this.buildStage2(),
      stage3: this.buildStage3(),
      stage4: this.buildStage4(),
      stage5: this.buildStage5()
    };
    this.syncMapRefs();
  }

  setStage(stageNum, flags = {}) {
    this.currentStage = stageNum;
    this.currentRegion = null;
    this.currentMap = `stage${stageNum}`;
    this.stageFlags = flags;
    this.syncMapRefs();
  }

  setRegion(regionId, flags = {}) {
    this.currentRegion = regionId;
    this.currentMap = regionId;
    this.stageFlags = flags;
    if (!this.maps[regionId]) {
      this.maps[regionId] = buildRegionMap(regionId);
    }
    this.syncMapRefs();
  }

  syncMapRefs() {
    const m = this.maps[this.currentMap];
    this.cols = m.cols;
    this.rows = m.rows;
    this.widthPx = m.cols * TILE_SIZE;
    this.heightPx = m.rows * TILE_SIZE;
    this.tiles = m.tiles;
    this.solidBoxes = m.solidBoxes;
    this.walkableZones = m.walkableZones || [];
    this.objects = m.objects;
    this.benches = m.benches || [];
    this.theme = m.theme;
    this.tiledMap = m.tiledMap || null;
    this.collisionLayer = this.tiledMap && this.tiledMap.layers
      ? this.tiledMap.layers.find((l) => l.name.toLowerCase() === 'collision')
      : null;
  }

  setCottageMap(mode = 'cottage_interior') {
    if (!this.maps[mode]) {
      const built = mode === 'cottage_exterior' ? buildCottageExteriorMap() : buildCottageInteriorMap();
      this.maps[mode] = {
        cols: built.cols,
        rows: built.rows,
        tiles: Array.from({ length: built.rows }, () => new Array(built.cols).fill(0)),
        solidBoxes: built.solidBoxes || [],
        objects: [],
        benches: [],
        theme: 'morning',
        tiledMap: built.tiledMap,
        doors: built.doors || [],
        interactives: built.interactives || [],
        spawn: built.spawn
      };
    }
    this.currentRegion = null;
    this.currentMap = mode;
    this.syncMapRefs();
    return this.maps[mode];
  }

  isTileSolid(tx, ty) {
    if (tx < 0 || ty < 0 || tx >= this.cols || ty >= this.rows) return true;
    if (this.collisionLayer && this.collisionLayer.data) {
      if (this.collisionLayer.data[ty * this.cols + tx] > 0) return true;
    }
    const t = this.tiles[ty][tx];
    if (t === 1 || t === 7 || t === 14 || t === 16) return true;
    return false;
  }

  isNearBench(x, y) {
    for (const b of this.benches) {
      if (Math.hypot(x + 8 - (b.x + 12), y + 8 - (b.y + 8)) < 32) return b;
    }
    return null;
  }

  // Stage 1: The Quiet Meadow (44x26 V5/V6 Production Integration)
  buildStage1() {
    const { cols, rows, tiles } = buildStage1BlueprintGrid();
    const solidBoxes = getStage1BlueprintSolidBoxes();
    const m = STAGE1_V5_META;
    const objects = [
      {
        type: 'sign',
        id: 's1_sign',
        x: m.sign.x,
        y: m.sign.y,
        w: m.sign.w,
        h: m.sign.h,
        title: 'Mysterious Wooden Sign',
        text: '“Follow the golden path across the wooden bridge... when two hearts walk together, the island awakens.”'
      },
      {
        type: 'creature',
        id: 's1_creature',
        x: m.creature.x,
        y: m.creature.y,
        w: m.creature.w,
        h: m.creature.h
      },
      {
        type: 'portal',
        id: 's1_exit',
        x: m.exit.x,
        y: m.exit.y,
        w: m.exit.w,
        h: m.exit.h,
        targetStage: 2
      },
      {
        type: 'flower_archway',
        id: 's1_archway',
        x: m.archway.x,
        y: m.archway.y,
        w: m.archway.w,
        h: m.archway.h
      },
      {
        type: 'picnic_blanket',
        id: 's1_picnic',
        x: m.picnic.x,
        y: m.picnic.y,
        w: m.picnic.w,
        h: m.picnic.h
      },
      {
        type: 'rowboat_cove',
        id: 's1_rowboat',
        x: m.rowboat.x,
        y: m.rowboat.y,
        w: m.rowboat.w,
        h: m.rowboat.h
      },
      {
        type: 'pond_spot',
        id: 's1_pond',
        x: m.pond.x,
        y: m.pond.y,
        w: m.pond.w,
        h: m.pond.h
      },
      {
        type: 'wooden_bridge',
        id: 's1_bridge',
        x: m.bridge.x,
        y: m.bridge.y,
        w: m.bridge.w,
        h: m.bridge.h
      },
      {
        type: 'lantern_post',
        id: 's1_lantern',
        x: m.lantern.x,
        y: m.lantern.y,
        w: m.lantern.w,
        h: m.lantern.h
      }
    ];

    const benches = [{ x: m.bench.x, y: m.bench.y, w: m.bench.w, h: m.bench.h }];

    return { cols, rows, tiles, solidBoxes, walkableZones: getStage1WalkableZones(), objects, benches, theme: 'morning', tiledMap: buildStageTiledMap(1) };
  }

  // Stage 2: The Whispering Forest (38x28 HQ Production Integration)
  buildStage2() {
    const { cols, rows, tiles } = buildStage2BlueprintGrid();
    const solidBoxes = getStage2BlueprintSolidBoxes();
    const m = STAGE2_V1_META;
    const objects = [
      {
        type: 'sign',
        id: 's2_sign',
        x: m.sign.x, y: m.sign.y, w: m.sign.w, h: m.sign.h,
        title: 'Mossy Forest Signpost',
        text: '“North to the Whispering Ruins · East across the Forgotten Bridge to the Mushroom Clearing · South lies the Hidden Memory Grove.”'
      },
      {
        type: 'stone',
        id: 'stone_west',
        order: 1,
        x: m.stoneWest.x - Math.round(m.stoneWest.w / 2),
        y: m.stoneWest.y - m.stoneWest.h + 6,
        w: m.stoneWest.w,
        h: m.stoneWest.h,
        hqCustom: true
      },
      {
        type: 'stone',
        id: 'stone_east',
        order: 2,
        x: m.stoneEast.x - Math.round(m.stoneEast.w / 2),
        y: m.stoneEast.y - m.stoneEast.h + 6,
        w: m.stoneEast.w,
        h: m.stoneEast.h,
        hqCustom: true
      },
      {
        type: 'special_flower',
        id: 's2_flower',
        x: m.flower.x - 9,
        y: m.flower.y - 9,
        w: 18,
        h: 18
      },
      {
        type: 'wooden_bridge',
        id: 's2_bridge',
        x: m.bridge.deckX,
        y: m.bridge.deckY,
        w: m.bridge.deckW,
        h: m.bridge.deckH
      },
      {
        type: 'portal',
        id: 's2_exit',
        x: m.exit.x,
        y: m.exit.y,
        w: m.exit.w,
        h: m.exit.h,
        targetStage: 3
      }
    ];
    const benches = [{ x: m.bench.x, y: m.bench.y, w: m.bench.w, h: m.bench.h }];
    return { cols, rows, tiles, solidBoxes, walkableZones: getStage2WalkableZones(), objects, benches, theme: 'forest', tiledMap: buildStageTiledMap(2) };
  }

  // Stage 3: The Moonlit Lake (40x28 HQ Production Integration)
  buildStage3() {
    const { cols, rows, tiles } = buildStage3BlueprintGrid();
    const solidBoxes = getStage3BlueprintSolidBoxes();
    const m = STAGE3_V1_META;
    const objects = [
      { type: 'lantern', id: 's3_lan_1', x: m.westLanterns[0].x - 7, y: m.westLanterns[0].y - 14, w: 14, h: 18 },
      { type: 'lantern', id: 's3_lan_2', x: m.westLanterns[1].x - 7, y: m.westLanterns[1].y - 14, w: 14, h: 18 },
      { type: 'lantern', id: 's3_lan_3', x: m.eastLantern.x - 7, y: m.eastLantern.y - 14, w: 14, h: 18 },
      { type: 'boat', id: 's3_boat', x: m.westBoat.x - 24, y: m.westBoat.y - 20, w: 48, h: 22, hqCustom: true },
      { type: 'boat_east', id: 's3_boat_east', x: m.eastBoat.x - 24, y: m.eastBoat.y - 20, w: 48, h: 22, hqCustom: true },
      { type: 'map_frag', id: 's3_map_frag', x: m.mapFrag.x - 9, y: m.mapFrag.y - 9, w: 18, h: 18 },
      { type: 'portal', id: 's3_exit', x: m.exit.x, y: m.exit.y, w: m.exit.w, h: m.exit.h, targetStage: 4 }
    ];
    return { cols, rows, tiles, solidBoxes, walkableZones: getStage3WalkableZones(), objects, benches: m.benches, theme: 'twilight', tiledMap: buildStageTiledMap(3) };
  }

  // Stage 4: The Garden of Wishes (HQ Environment)
  buildStage4() {
    const bp = buildStage4BlueprintGrid();
    const { cols, rows, tiles } = bp;
    const solidBoxes = getStage4BlueprintSolidBoxes();
    const m = STAGE4_V1_META;
    const objects = [
      { type: 'fountain', id: 's4_fountain', x: m.fountain.x - 24, y: m.fountain.y - 42, w: 48, h: 44, hqCustom: true },
      ...m.statues.map((st) => ({ type: 'statue', id: st.id, x: st.x - 8, y: st.y - 16, w: 16, h: 22, hqCustom: true })),
      { type: 'portal', id: 's4_exit', x: m.exitPortal.x, y: m.exitPortal.y, w: m.exitPortal.w, h: m.exitPortal.h, targetStage: 5 }
    ];
    for (const st of m.statues) {
      solidBoxes.push({ x: st.x - 6, y: st.y - 10, w: 12, h: 12 });
    }
    return { cols, rows, tiles, solidBoxes, objects, benches: m.benches, theme: 'garden', tiledMap: buildStageTiledMap(4) };
  }

  // Stage 5: The Heartlight Shrine (HQ 40x30)
  buildStage5() {
    const cols = STAGE5_COLS, rows = STAGE5_ROWS;
    const tiles = Array.from({ length: rows }, (_, y) =>
      Array.from({ length: cols }, (_, x) => {
        if (x === 0 || y === 0 || x === cols - 1 || y === rows - 1) return 7;
        return 0;
      })
    );
    const m = this.stage5HQ;
    const solidBoxes = m.solidBoxes.map((b) => ({ ...b }));
    const objects = [];

    // 4 Memory Pedestals (drawn by Stage5HQShrine depth renderables)
    m.pedestals.forEach((p) => {
      objects.push({ type: 'pedestal', id: p.id, mem: p.mem, label: p.label, x: p.x - 8, y: p.y - 20, w: 16, h: 22, hqCustom: true });
      solidBoxes.push({ x: p.x - 7, y: p.y - 8, w: 14, h: 10 });
    });

    // Giant Heartlight Crystal centerpiece on dais
    objects.push({ type: 'heartlight', id: 's5_heartlight', x: 320 - 34, y: 132 - 36, w: 68, h: 68, hqCustom: true });
    solidBoxes.push({ x: 320 - 30, y: 132 - 14, w: 60, h: 30, tag: 'heartlight' });

    // Island Guardian
    objects.push({ type: 'guardian', id: 's5_guardian', x: 320 - 11, y: 186 - 38, w: 22, h: 40, hqCustom: true });
    solidBoxes.push({ x: 320 - 8, y: 186 - 10, w: 16, h: 10, tag: 'guardian' });

    return { cols, rows, tiles, solidBoxes, objects, benches: m.benches, theme: 'sunset', tiledMap: buildStageTiledMap(5) };
  }

  isStage1HQActive() {
    return this.currentMap === 'stage1' && this.hqAssets && this.hqAssets.ready;
  }

  isStage2HQActive() {
    return this.currentMap === 'stage2' && this.hqAssets && this.hqAssets.ready;
  }

  isStage3HQActive() {
    return this.currentMap === 'stage3' && this.hqAssets && this.hqAssets.ready;
  }

  isStage4HQActive() {
    return this.currentMap === 'stage4' && this.hqAssets && this.hqAssets.ready;
  }

  isStage5HQActive() {
    return this.currentMap === 'stage5' && this.hqAssets && this.hqAssets.ready;
  }

  getDepthRenderables() {
    if (this.isStage1HQActive()) {
      return this.stage1HQ.getDepthRenderables(this);
    }
    if (this.isStage2HQActive()) {
      return this.stage2HQ.getDepthRenderables(this);
    }
    if (this.isStage3HQActive()) {
      return this.stage3HQ.getDepthRenderables(this);
    }
    if (this.isStage4HQActive()) {
      return this.stage4HQ.getDepthRenderables(this);
    }
    if (this.isStage5HQActive()) {
      return this.stage5HQ.getDepthRenderables(this);
    }
    return [];
  }

  draw(ctx, camX, camY, time, showCollision = false) {
    const startCol = Math.max(0, Math.floor(camX / 16));
    const endCol = Math.min(this.cols - 1, Math.ceil((camX + 384) / 16));
    const startRow = Math.max(0, Math.floor(camY / 16));
    const endRow = Math.min(this.rows - 1, Math.ceil((camY + 216) / 16));
    const waterFrame = Math.floor(time * 2.5) % 2;
    const s1hq = this.isStage1HQActive();
    const s2hq = this.isStage2HQActive();
    const s3hq = this.isStage3HQActive();
    const s4hq = this.isStage4HQActive();
    const s5hq = this.isStage5HQActive();
    const isCottageExt = this.currentMap === 'cottage_exterior';
    const isCottageInt = this.currentMap === 'cottage_interior';

    if (s1hq) {
      this.stage1HQ.drawGround(ctx, this, camX, camY, time, showCollision);
    } else if (s2hq) {
      this.stage2HQ.drawGround(ctx, this, camX, camY, time, showCollision);
    } else if (s3hq) {
      this.stage3HQ.drawGround(ctx, this, camX, camY, time, showCollision);
    } else if (s4hq) {
      this.stage4HQ.drawGround(ctx, this, camX, camY, time, showCollision);
    } else if (s5hq) {
      this.stage5HQ.drawGround(ctx, this, camX, camY, time, showCollision);
    } else if (isCottageExt && this.cottageHQ) {
      this.cottageHQ.drawExterior(ctx, window.heartQuest || {}, camX, camY, time);
    } else if (isCottageInt && this.cottageHQ) {
      this.cottageHQ.drawInterior(ctx, window.heartQuest || {}, camX, camY, time);
    } else if (this.currentRegion && this.regionsHQ) {
      this.regionsHQ.drawRegion(ctx, this.currentRegion, this, camX, camY, time);
      if (showCollision) {
        for (let ty = startRow; ty <= endRow; ty++) {
          for (let tx = startCol; tx <= endCol; tx++) {
            if (this.isTileSolid(tx, ty)) {
              ctx.fillStyle = 'rgba(255, 60, 80, 0.35)';
              ctx.fillRect(tx * 16 - Math.round(camX), ty * 16 - Math.round(camY), 16, 16);
            }
          }
        }
      }
    } else if (this.kenney.ready && this.tiledMap) {
      this.kenney.drawMapLayers(ctx, this.tiledMap, camX, camY, 384, 216, (layer) => {
        const n = layer.name.toLowerCase();
        return n !== 'foreground' && n !== 'roof object' && n !== 'collision';
      });
      if (showCollision) {
        for (let ty = startRow; ty <= endRow; ty++) {
          for (let tx = startCol; tx <= endCol; tx++) {
            if (this.isTileSolid(tx, ty)) {
              ctx.fillStyle = 'rgba(255, 60, 80, 0.35)';
              ctx.fillRect(tx * 16 - Math.round(camX), ty * 16 - Math.round(camY), 16, 16);
            }
          }
        }
      }
    } else {
      for (let ty = startRow; ty <= endRow; ty++) {
        for (let tx = startCol; tx <= endCol; tx++) {
          const t = this.tiles[ty][tx];
          const sx = tx * 16 - Math.round(camX);
          const sy = ty * 16 - Math.round(camY);
          this.drawTile(ctx, t, sx, sy, tx, ty, waterFrame, time);
          if (showCollision && this.isTileSolid(tx, ty)) {
            ctx.fillStyle = 'rgba(255, 60, 80, 0.35)';
            ctx.fillRect(sx, sy, 16, 16);
          }
        }
      }
    }

    if (!s1hq) {
      for (const b of this.benches) {
        const bx = Math.round(b.x - camX);
        const by = Math.round(b.y - camY);
        ctx.fillStyle = '#8d5b4c';
        ctx.fillRect(bx, by + 2, b.w, 8);
        ctx.fillStyle = '#b5835a';
        ctx.fillRect(bx + 1, by + 3, b.w - 2, 4);
      }
    }

    for (const obj of this.objects) {
      if (this.currentRegion && this.regionsHQ && (obj.type === 'palm_tree' || obj.type === 'snow_house' || obj.type === 'snow_pine' || obj.type === 'observatory' || obj.type === 'umbrella' || obj.type === 'beach_mat' || obj.type === 'telescope')) continue;
      if ((s2hq || s3hq) && obj.hqCustom) {
        // Draw gentle awakened glow pulse on custom Nano Banana runestones
        if (this.stageFlags[obj.id]) {
          const sx = Math.round(obj.x + obj.w / 2 - camX);
          const sy = Math.round(obj.y + obj.h * 0.45 - camY);
          const g = ctx.createRadialGradient(sx, sy, 2, sx, sy, 24);
          g.addColorStop(0, 'rgba(255, 232, 130, 0.52)');
          g.addColorStop(1, 'rgba(120, 235, 255, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(sx, sy, 24, 0, Math.PI * 2);
          ctx.fill();
        }
        continue;
      }
      const sx = Math.round(obj.x - camX);
      const sy = Math.round(obj.y - camY);
      if (sx + obj.w < -16 || sy + obj.h < -16 || sx > 400 || sy > 232) continue;
      this.drawObject(ctx, obj, sx, sy, time);
    }

    if (showCollision) {
      ctx.strokeStyle = 'rgba(255, 70, 90, 0.85)';
      ctx.lineWidth = 1;
      for (const b of this.solidBoxes) {
        ctx.strokeRect(Math.round(b.x - camX) + 0.5, Math.round(b.y - camY) + 0.5, b.w, b.h);
      }
    }
  }

  drawForeground(ctx, camX, camY, time = 0) {
    if (this.isStage1HQActive()) {
      this.stage1HQ.drawForeground(ctx, camX, camY, time);
      return;
    }
    if (this.isStage2HQActive()) {
      return;
    }
    if (this.isStage3HQActive()) {
      return;
    }
    if (this.isStage4HQActive()) {
      return;
    }
    if (this.isStage5HQActive() || this.currentMap === 'cottage_exterior' || this.currentMap === 'cottage_interior') {
      return;
    }
    if (!this.kenney.ready || !this.tiledMap) return;
    this.kenney.drawMapLayers(ctx, this.tiledMap, camX, camY, 384, 216, (layer) => {
      const n = layer.name.toLowerCase();
      return n === 'foreground' || n === 'roof object';
    });
  }

  drawTile(ctx, t, sx, sy, tx, ty, waterFrame, time) {
    const isNight = this.theme === 'twilight';
    const isForest = this.theme === 'forest';
    if (t === 0 || t === 10) {
      const c1 = isForest ? '#3b7a57' : isNight ? '#355c63' : '#6ab04c';
      const c2 = isForest ? '#346e4e' : isNight ? '#2e5157' : '#63a646';
      ctx.fillStyle = (tx + ty) % 2 === 0 ? c1 : c2;
      ctx.fillRect(sx, sy, 16, 16);
      if ((tx * 7 + ty * 13) % 5 === 0) {
        const sway = Math.sin(time * 2.5 + tx) > 0 ? 1 : 0;
        ctx.fillStyle = '#7bed9f';
        ctx.fillRect(sx + 4 + sway, sy + 6, 1, 3);
      }
    } else if (t === 1) {
      ctx.fillStyle = isNight ? '#1b3b6f' : '#48a9e6';
      ctx.fillRect(sx, sy, 16, 16);
      ctx.fillStyle = isNight ? '#70a1ff' : '#70c5ff';
      const off = waterFrame * 3;
      ctx.fillRect(sx + ((tx * 5 + off) % 11), sy + 4, 4, 1);
      ctx.fillRect(sx + ((ty * 7 + 6 - off) % 10), sy + 11, 5, 1);
    } else if (t === 2) {
      ctx.fillStyle = '#d9b382';
      ctx.fillRect(sx, sy, 16, 16);
      ctx.fillStyle = '#c49b66';
      ctx.fillRect(sx + ((tx * 3) % 12), sy + ((ty * 5) % 12), 2, 2);
    } else if (t === 3) {
      ctx.fillStyle = '#8d5b4c';
      ctx.fillRect(sx, sy, 16, 16);
      ctx.fillStyle = '#b5835a';
      ctx.fillRect(sx, sy + 2, 15, 4);
      ctx.fillRect(sx, sy + 9, 15, 4);
    } else if (t === 4) {
      ctx.fillStyle = '#f5e6cc';
      ctx.fillRect(sx, sy, 16, 16);
    } else if (t === 5) {
      ctx.fillStyle = isNight ? '#355c63' : '#6ab04c';
      ctx.fillRect(sx, sy, 16, 16);
      const sway = Math.sin(time * 3 + tx + ty) > 0 ? 1 : 0;
      ctx.fillStyle = (tx + ty) % 2 === 0 ? '#ff9ebb' : '#ffd166';
      ctx.fillRect(sx + 4 + sway, sy + 4, 3, 3);
      ctx.fillRect(sx + 10 - sway, sy + 10, 3, 3);
    } else if (t === 6) {
      ctx.fillStyle = (tx + ty) % 2 === 0 ? '#326647' : '#2c5b3f';
      ctx.fillRect(sx, sy, 16, 16);
    } else if (t === 7) {
      ctx.fillStyle = '#3b2d4a';
      ctx.fillRect(sx, sy, 16, 16);
      ctx.fillStyle = '#251b30';
      ctx.fillRect(sx, sy + 13, 16, 3);
    } else if (t === 8) {
      ctx.fillStyle = this.magicUnlocked ? '#cdb4db' : '#cfc7dc';
      ctx.fillRect(sx, sy, 16, 16);
      ctx.fillStyle = '#a99fb8';
      ctx.fillRect(sx, sy, 15, 1);
      ctx.fillRect(sx, sy, 1, 15);
    } else if (t === 9) {
      ctx.fillStyle = '#d9b382';
      ctx.fillRect(sx, sy, 16, 16);
      ctx.fillStyle = 'rgba(255, 209, 102, 0.5)';
      ctx.fillRect(sx + 4, sy + 4, 8, 8);
    } else if (t === 11) {
      ctx.fillStyle = (tx + ty) % 2 === 0 ? '#eef6ff' : '#e2effc';
      ctx.fillRect(sx, sy, 16, 16);
    } else if (t === 12) {
      ctx.fillStyle = '#a5d8ff';
      ctx.fillRect(sx, sy, 16, 16);
      ctx.fillStyle = '#e7f5ff';
      ctx.fillRect(sx + 3, sy + 4, 5, 1);
    } else if (t === 13) {
      ctx.fillStyle = (tx + ty) % 2 === 0 ? '#2b2440' : '#241e36';
      ctx.fillRect(sx, sy, 16, 16);
    } else if (t === 14) {
      ctx.fillStyle = '#181226';
      ctx.fillRect(sx, sy, 16, 16);
      ctx.fillStyle = '#3b2d54';
      ctx.fillRect(sx + 2, sy + 2, 12, 10);
    } else if (t === 15) {
      ctx.fillStyle = (tx + ty) % 2 === 0 ? '#2a3d66' : '#243559';
      ctx.fillRect(sx, sy, 16, 16);
      if ((tx * 5 + ty * 11) % 7 === 0) {
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(sx + 7, sy + 7, 2, 2);
      }
    } else if (t === 16) {
      ctx.fillStyle = '#a2d2ff';
      ctx.fillRect(sx, sy, 16, 16);
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.fillRect(sx + ((tx * 4 + Math.floor(time * 4)) % 12), sy + 6, 8, 4);
    } else if (t === 17) {
      ctx.fillStyle = (tx + ty) % 2 === 0 ? '#95d5b2' : '#74c69d';
      ctx.fillRect(sx, sy, 16, 16);
    }
  }

  drawObject(ctx, obj, sx, sy, time) {
    if (this.isStage1HQActive() &&
        (obj.type === 'tree' || obj.type === 'cherry_tree' || obj.type === 'sign' || obj.type === 'lily' || obj.type === 'flower_archway' || obj.type === 'picnic_blanket' || obj.type === 'rowboat_cove' || obj.type === 'pond_spot' || obj.type === 'wooden_bridge' || obj.type === 'lantern_post')) {
      return;
    }
    if (this.kenney && this.kenney.ready && this.tiledMap &&
        (obj.type === 'tree' || obj.type === 'cherry_tree' || obj.type === 'sign' || obj.type === 'mushroom' || obj.type === 'lily')) {
      return;
    }
    if (obj.type === 'tree' || obj.type === 'cherry_tree') {
      ctx.fillStyle = 'rgba(20, 14, 30, 0.25)';
      ctx.fillRect(sx + 4, sy + 26, 24, 5);
      ctx.fillStyle = '#6b4235';
      ctx.fillRect(sx + 12, sy + 18, 8, 12);
      const c1 = obj.type === 'cherry_tree' ? '#ff9ebb' : this.theme === 'forest' ? '#2d6a4f' : '#3a8c4a';
      const c2 = obj.type === 'cherry_tree' ? '#ffc8dd' : this.theme === 'forest' ? '#40916c' : '#58b368';
      ctx.fillStyle = c1;
      ctx.fillRect(sx + 3, sy + 4, 26, 16);
      ctx.fillRect(sx + 6, sy + 1, 20, 20);
      ctx.fillStyle = c2;
      ctx.fillRect(sx + 6, sy + 3, 14, 10);
    } else if (obj.type === 'sign') {
      ctx.fillStyle = '#6b4235';
      ctx.fillRect(sx + 7, sy + 9, 2, 6);
      ctx.fillStyle = '#b5835a';
      ctx.fillRect(sx + 2, sy + 2, 12, 8);
      ctx.fillStyle = '#fff6e5';
      ctx.fillRect(sx + 4, sy + 4, 8, 1);
      ctx.fillRect(sx + 4, sy + 6, 6, 1);
    } else if (obj.type === 'creature') {
      const bob = Math.round(Math.sin(time * 4) * 2);
      ctx.fillStyle = '#a88beb';
      ctx.fillRect(sx + 3, sy + 4 + bob, 10, 9);
      ctx.fillStyle = '#fff';
      ctx.fillRect(sx + 5, sy + 7 + bob, 2, 2);
      ctx.fillRect(sx + 9, sy + 7 + bob, 2, 2);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(sx + 7, sy + 1 + bob, 2, 3);
    } else if (obj.type === 'mushroom') {
      ctx.fillStyle = '#fff6e5';
      ctx.fillRect(sx + 6, sy + 9, 4, 5);
      ctx.fillStyle = Math.sin(time * 3 + sx) > 0 ? '#a88beb' : '#ff7eb3';
      ctx.fillRect(sx + 3, sy + 4, 10, 6);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(sx + 5, sy + 5, 2, 2);
      ctx.fillRect(sx + 9, sy + 6, 2, 2);
    } else if (obj.type === 'stone') {
      const active = this.stageFlags[obj.id];
      ctx.fillStyle = '#6d6875';
      ctx.fillRect(sx + 2, sy + 4, 12, 14);
      ctx.fillStyle = active ? '#7bed9f' : '#b5838d';
      ctx.fillRect(sx + 5, sy + 8, 6, 6);
    } else if (obj.type === 'special_flower') {
      if (this.stageFlags.flowerPicked) return;
      const bob = Math.round(Math.sin(time * 3) * 1);
      ctx.fillStyle = '#58b368';
      ctx.fillRect(sx + 7, sy + 9, 2, 5);
      ctx.fillStyle = '#ff9ebb';
      ctx.fillRect(sx + 4, sy + 4 + bob, 8, 6);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(sx + 7, sy + 6 + bob, 2, 2);
    } else if (obj.type === 'lily') {
      ctx.fillStyle = '#40916c';
      ctx.fillRect(sx + 3, sy + 6, 10, 6);
      ctx.fillStyle = '#ff9ebb';
      ctx.fillRect(sx + 6, sy + 5, 4, 3);
    } else if (obj.type === 'lantern') {
      const lit = this.stageFlags[obj.id];
      const bob = Math.round(Math.sin(time * 2.5 + sx) * 2);
      ctx.fillStyle = lit ? '#ffd166' : '#8d809c';
      ctx.fillRect(sx + 4, sy + 4 + bob, 8, 8);
      ctx.fillStyle = lit ? '#fff6e5' : '#5a4a6a';
      ctx.fillRect(sx + 6, sy + 6 + bob, 4, 4);
    } else if (obj.type === 'boat' || obj.type === 'boat_east') {
      ctx.fillStyle = '#8d5b4c';
      ctx.fillRect(sx, sy + 4, 22, 10);
      ctx.fillStyle = '#b5835a';
      ctx.fillRect(sx + 3, sy + 6, 16, 6);
      if (this.stageFlags.boatRepaired) {
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(sx + 9, sy + 2, 4, 4);
      }
    } else if (obj.type === 'map_frag') {
      if (this.stageFlags.mapFrag2) return;
      const bob = Math.round(Math.sin(time * 4) * 2);
      ctx.fillStyle = '#fff6e5';
      ctx.fillRect(sx + 3, sy + 4 + bob, 10, 8);
      ctx.fillStyle = '#ff5c8d';
      ctx.fillRect(sx + 6, sy + 6 + bob, 4, 4);
    } else if (obj.type === 'fountain') {
      const restored = this.stageFlags.fountainRestored;
      ctx.fillStyle = '#9b92aa';
      ctx.fillRect(sx + 4, sy + 8, 40, 32);
      ctx.fillStyle = restored ? '#48dbfb' : '#5a4a6a';
      ctx.fillRect(sx + 8, sy + 12, 32, 24);
      ctx.fillStyle = '#cfc7dc';
      ctx.fillRect(sx + 20, sy + 6, 8, 16);
      if (restored) {
        ctx.fillStyle = '#fff';
        ctx.fillRect(sx + 22, sy + 2 + (Math.floor(time * 6) % 3), 4, 4);
      }
    } else if (obj.type === 'statue') {
      const lit = this.stageFlags[obj.id];
      ctx.fillStyle = '#cfc7dc';
      ctx.fillRect(sx + 3, sy + 4, 10, 18);
      ctx.fillStyle = lit ? '#ff7eb3' : '#7f758e';
      ctx.fillRect(sx + 5, sy + 6, 6, 6);
    } else if (obj.type === 'flower_arch') {
      ctx.fillStyle = '#58b368';
      ctx.fillRect(sx, sy + 2, 32, 6);
      ctx.fillRect(sx, sy + 2, 4, 20);
      ctx.fillRect(sx + 28, sy + 2, 4, 20);
      ctx.fillStyle = '#ff9ebb';
      ctx.fillRect(sx + 6, sy + 2, 4, 4);
      ctx.fillRect(sx + 22, sy + 2, 4, 4);
    } else if (obj.type === 'pedestal') {
      const placed = this.stageFlags[obj.id];
      ctx.fillStyle = '#9b92aa';
      ctx.fillRect(sx + 2, sy + 6, 12, 12);
      if (placed) {
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(sx + 5, sy + 1, 6, 6);
      }
    } else if (obj.type === 'heartlight') {
      const awake = this.magicUnlocked;
      const bob = Math.round(Math.sin(time * 3) * 2);
      ctx.fillStyle = '#9b92aa';
      ctx.fillRect(sx + 4, sy + 22, 24, 12);
      ctx.fillStyle = awake ? '#ff5c8d' : '#7f758e';
      ctx.fillRect(sx + 8, sy + 4 + bob, 16, 14);
      ctx.fillRect(sx + 10, sy + 1 + bob, 4, 4);
      ctx.fillRect(sx + 18, sy + 1 + bob, 4, 4);
      ctx.fillRect(sx + 12, sy + 18 + bob, 8, 3);
      if (awake) {
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(sx + 14, sy + 8 + bob, 4, 4);
      }
    } else if (obj.type === 'guardian') {
      const bob = Math.round(Math.sin(time * 2.5) * 2);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(sx + 3, sy + 2 + bob, 10, 14);
      ctx.fillStyle = '#fff6e5';
      ctx.fillRect(sx + 5, sy + 5 + bob, 6, 6);
      ctx.fillStyle = '#ff5c8d';
      ctx.fillRect(sx + 7, sy + 7 + bob, 2, 2);
    } else if (obj.type === 'portal') {
      const open = this.stageFlags.exitOpen;
      ctx.fillStyle = open ? 'rgba(255, 209, 102, 0.7)' : 'rgba(130, 120, 150, 0.35)';
      ctx.fillRect(sx, sy, obj.w, obj.h);
      if (open) {
        ctx.fillStyle = '#fff';
        ctx.fillRect(sx + 6, sy + 8 + (Math.floor(time * 6) % 4), 4, 4);
      }
    } else if (obj.type === 'palm_tree') {
      ctx.fillStyle = '#8d5b4c';
      ctx.fillRect(sx + 13, sy + 12, 6, 18);
      ctx.fillStyle = '#58b368';
      ctx.fillRect(sx + 4, sy + 6, 24, 7);
      ctx.fillRect(sx + 8, sy + 2, 16, 6);
    } else if (obj.type === 'umbrella') {
      ctx.fillStyle = '#fff6e5';
      ctx.fillRect(sx + 7, sy + 6, 2, 10);
      ctx.fillStyle = '#ff5c8d';
      ctx.fillRect(sx + 2, sy + 2, 12, 5);
    } else if (obj.type === 'beach_mat') {
      ctx.fillStyle = '#ff7eb3';
      ctx.fillRect(sx, sy, obj.w, obj.h);
      ctx.fillStyle = '#fff6e5';
      ctx.fillRect(sx + 2, sy + 2, obj.w - 4, 3);
    } else if (obj.type === 'seashell') {
      if (this.stageFlags[obj.id]) return;
      const glint = 0.55 + Math.sin(time * 3.5 + sx) * 0.45;
      ctx.fillStyle = 'rgba(40, 22, 12, 0.22)';
      ctx.beginPath(); ctx.ellipse(sx + 8, sy + 11, 5, 2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffe6ee';
      ctx.beginPath(); ctx.arc(sx + 8, sy + 9, 4, Math.PI, 0); ctx.lineTo(sx + 10, sy + 11); ctx.lineTo(sx + 6, sy + 11); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ff9ebb';
      ctx.fillRect(sx + 6, sy + 7, 1, 3); ctx.fillRect(sx + 8, sy + 6, 1, 4); ctx.fillRect(sx + 10, sy + 7, 1, 3);
      ctx.fillStyle = `rgba(255, 255, 255, ${glint})`;
      ctx.fillRect(sx + 7, sy + 6, 2, 2);
    } else if (obj.type === 'snow_house') {
      ctx.fillStyle = '#8d5b4c';
      ctx.fillRect(sx + 2, sy + 10, 28, 16);
      ctx.fillStyle = '#fff';
      ctx.fillRect(sx, sy + 2, 32, 9);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(sx + 7, sy + 15, 6, 6);
      ctx.fillRect(sx + 19, sy + 15, 6, 6);
    } else if (obj.type === 'snow_pine') {
      ctx.fillStyle = '#6b4235';
      ctx.fillRect(sx + 9, sy + 20, 6, 8);
      ctx.fillStyle = '#2d6a4f';
      ctx.fillRect(sx + 4, sy + 8, 16, 14);
      ctx.fillStyle = '#fff';
      ctx.fillRect(sx + 6, sy + 4, 12, 6);
    } else if (obj.type === 'snowman') {
      // Soft ground shadow
      ctx.fillStyle = 'rgba(40, 56, 84, 0.25)';
      ctx.beginPath(); ctx.ellipse(sx + 8, sy + 18, 7, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      // Twig arms
      ctx.strokeStyle = '#6b462b'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(sx + 2, sy + 12); ctx.lineTo(sx - 2, sy + 9);
      ctx.moveTo(sx + 14, sy + 12); ctx.lineTo(sx + 18, sy + 9); ctx.stroke();
      // Round bottom snowball
      ctx.fillStyle = '#eef5ff';
      ctx.beginPath(); ctx.arc(sx + 8, sy + 13, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#b9cce3'; ctx.lineWidth = 1; ctx.stroke();
      // Round head snowball
      ctx.fillStyle = '#f8fbff';
      ctx.beginPath(); ctx.arc(sx + 8, sy + 6.5, 4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#b9cce3'; ctx.lineWidth = 1; ctx.stroke();
      // Cozy red scarf
      ctx.fillStyle = '#d9485f';
      ctx.fillRect(sx + 4.5, sy + 9.5, 7, 2);
      ctx.fillRect(sx + 9, sy + 11, 2, 3.5);
      // Coal buttons & eyes + carrot nose
      ctx.fillStyle = '#2b213a';
      ctx.fillRect(sx + 6.5, sy + 5.2, 1.2, 1.2); ctx.fillRect(sx + 8.8, sy + 5.2, 1.2, 1.2);
      ctx.fillRect(sx + 7.5, sy + 13, 1.2, 1.2); ctx.fillRect(sx + 7.5, sy + 15.2, 1.2, 1.2);
      ctx.fillStyle = '#ff8c3a';
      ctx.fillRect(sx + 8, sy + 6.5, 3, 1.3);
      // Classic top hat
      ctx.fillStyle = '#2e2a3b';
      ctx.fillRect(sx + 4, sy + 2.5, 8, 1.5);
      ctx.fillRect(sx + 5.5, sy - 1, 5, 3.5);
      ctx.fillStyle = '#d9485f';
      ctx.fillRect(sx + 5.5, sy + 1.4, 5, 1);
    } else if (obj.type === 'crystal_mirror') {
      const lit = this.stageFlags[obj.id];
      const pulse = 0.8 + Math.sin(time * 3.5 + sx * 0.2) * 0.2;
      ctx.fillStyle = 'rgba(18, 12, 34, 0.35)';
      ctx.beginPath(); ctx.ellipse(sx + 8, sy + 16, 6, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#5c607a';
      ctx.fillRect(sx + 4, sy + 11, 8, 5);
      ctx.fillStyle = '#9aa1bd';
      ctx.fillRect(sx + 5, sy + 10, 6, 2);
      if (lit) {
        ctx.fillStyle = `rgba(92, 248, 255, ${0.42 * pulse})`;
        ctx.beginPath(); ctx.arc(sx + 8, sy + 6, 10 * pulse, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#d3dcf5';
      ctx.fillRect(sx + 3.5, sy + 1.5, 9, 9);
      ctx.fillStyle = lit ? '#7efaff' : '#9c86f5';
      ctx.fillRect(sx + 5, sy + 3, 6, 6);
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.fillRect(sx + 5.5, sy + 3.5, 2, 4);
    } else if (obj.type === 'crystal_node') {
      if (this.stageFlags[obj.id]) return;
      const g = 0.6 + Math.sin(time * 3.0 + sx) * 0.4;
      ctx.fillStyle = `rgba(100, 240, 255, ${0.28 * g})`;
      ctx.beginPath(); ctx.arc(sx + 8, sy + 8, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#4ad8ff';
      ctx.beginPath(); ctx.moveTo(sx + 8, sy + 2); ctx.lineTo(sx + 12, sy + 9); ctx.lineTo(sx + 10, sy + 13); ctx.lineTo(sx + 6, sy + 13); ctx.lineTo(sx + 4, sy + 9); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e6ffff';
      ctx.fillRect(sx + 7, sy + 5, 2, 4);
    } else if (obj.type === 'observatory') {
      ctx.fillStyle = '#4a4e69';
      ctx.fillRect(sx + 4, sy + 12, 40, 24);
      ctx.fillStyle = '#9a8c98';
      ctx.fillRect(sx + 8, sy + 2, 32, 12);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(sx + 20, sy + 20, 8, 12);
    } else if (obj.type === 'telescope') {
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(sx + 4, sy + 5, 10, 4);
      ctx.fillStyle = '#6b4235';
      ctx.fillRect(sx + 7, sy + 9, 2, 8);
    } else if (obj.type === 'star_fragment') {
      if (this.stageFlags[obj.id]) return;
      const bob = Math.sin(time * 3.6 + sx * 0.1) * 1.8;
      const cy = sy + 8 + bob;
      const pulse = 0.75 + Math.sin(time * 4.2 + sx * 0.2) * 0.25;
      ctx.fillStyle = `rgba(255, 224, 128, ${0.38 * pulse})`;
      ctx.beginPath(); ctx.arc(sx + 8, cy, 8 * pulse, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd466';
      ctx.beginPath();
      ctx.moveTo(sx + 8, cy - 5.5); ctx.lineTo(sx + 9.8, cy - 1.8); ctx.lineTo(sx + 13.5, cy);
      ctx.lineTo(sx + 9.8, cy + 1.8); ctx.lineTo(sx + 8, cy + 5.5); ctx.lineTo(sx + 6.2, cy + 1.8);
      ctx.lineTo(sx + 2.5, cy); ctx.lineTo(sx + 6.2, cy - 1.8);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fffbe0';
      ctx.beginPath(); ctx.arc(sx + 8, cy, 2, 0, Math.PI * 2); ctx.fill();
    } else if (obj.type === 'wind_chime') {
      const rung = this.stageFlags[obj.id];
      const sway = Math.sin(time * (rung ? 6 : 2.6) + sx) * (rung ? 1.8 : 0.7);
      if (rung) {
        ctx.fillStyle = 'rgba(255, 224, 148, 0.36)';
        ctx.beginPath(); ctx.arc(sx + 8, sy + 8, 9, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#8b5e3c';
      ctx.fillRect(sx + 2, sy + 2, 12, 2.5);
      ctx.fillStyle = '#d9b07a';
      ctx.fillRect(sx + 3, sy + 1, 10, 1.5);
      ctx.fillStyle = rung ? '#ffe388' : '#b7e8ff';
      ctx.fillRect(sx + 4 + sway * 0.6, sy + 5, 1.8, 7.5);
      ctx.fillRect(sx + 7 + sway, sy + 5, 2, 9.5);
      ctx.fillRect(sx + 10 + sway * 0.8, sy + 5, 1.8, 7);
    } else if (obj.type === 'floating_flower') {
      if (this.stageFlags[obj.id]) return;
      const bob = Math.sin(time * 3.0 + sx * 0.1) * 1.4;
      const cy = sy + 8 + bob;
      ctx.fillStyle = 'rgba(255, 195, 220, 0.34)';
      ctx.beginPath(); ctx.arc(sx + 8, cy, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ff9ec2';
      for (let k = 0; k < 5; k++) {
        const a = (k * Math.PI * 2) / 5;
        ctx.beginPath(); ctx.arc(sx + 8 + Math.cos(a) * 3.2, cy + Math.sin(a) * 3.2, 2.3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#ffe680';
      ctx.beginPath(); ctx.arc(sx + 8, cy, 2.1, 0, Math.PI * 2); ctx.fill();
    } else if (obj.type === 'fishing_spot') {
      const r1 = 3 + ((time * 8) % 6);
      const a1 = Math.max(0.15, 0.75 - (r1 - 3) / 8);
      ctx.strokeStyle = `rgba(255, 250, 230, ${a1})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(sx + 8, sy + 9, r1, r1 * 0.55, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#ff6b6b';
      ctx.fillRect(sx + 7, sy + 6 + Math.round(Math.sin(time * 4) * 1), 2, 2);
      ctx.fillStyle = '#fff8ee';
      ctx.fillRect(sx + 7, sy + 4 + Math.round(Math.sin(time * 4) * 1), 2, 2);
    } else if (obj.type === 'fast_travel_stone') {
      const pulse = 0.8 + Math.sin(time * 3.0) * 0.2;
      ctx.fillStyle = 'rgba(20, 14, 28, 0.28)';
      ctx.beginPath(); ctx.ellipse(sx + 8, sy + 14, 6, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6f7991';
      ctx.fillRect(sx + 4, sy + 5, 8, 9);
      ctx.fillRect(sx + 5, sy + 3, 6, 2);
      ctx.fillStyle = '#9aa5be';
      ctx.fillRect(sx + 5, sy + 4, 2, 9);
      ctx.fillStyle = `rgba(110, 232, 255, ${0.42 * pulse})`;
      ctx.beginPath(); ctx.arc(sx + 8, sy + 8, 7 * pulse, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e8fbff';
      ctx.beginPath(); ctx.moveTo(sx + 8, sy + 5); ctx.lineTo(sx + 10.5, sy + 8); ctx.lineTo(sx + 8, sy + 11); ctx.lineTo(sx + 5.5, sy + 8); ctx.closePath(); ctx.fill();
    } else if (obj.type === 'secret_chest') {
      const open = this.stageFlags[obj.id];
      ctx.fillStyle = 'rgba(25, 14, 8, 0.30)';
      ctx.beginPath(); ctx.ellipse(sx + 8, sy + 14, 7, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6f4028';
      ctx.fillRect(sx + 2, sy + 5, 12, 9);
      ctx.fillStyle = '#9c623d';
      ctx.fillRect(sx + 3, sy + 4, 10, 4);
      ctx.fillStyle = '#e6b850';
      ctx.fillRect(sx + 2, sy + 7, 12, 1.5);
      ctx.fillRect(sx + 2, sy + 5, 1.5, 9);
      ctx.fillRect(sx + 12.5, sy + 5, 1.5, 9);
      ctx.fillStyle = open ? '#7bed9f' : '#ffe680';
      ctx.fillRect(sx + 6.5, sy + 7, 3, 3.5);
    }
  }
}
