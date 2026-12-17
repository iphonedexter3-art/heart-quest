// Kenney Roguelike RPG Pack — Reusable Tileset Loader, TMX/Tiled-JSON Parser & Renderer
// Tile size: 16x16, Spacing: 1px, Columns: 57, Rows: 31 (968x526)

const FLIP_H = 0x80000000;
const FLIP_V = 0x40000000;
const FLIP_D = 0x20000000;
const GID_MASK = 0x1fffffff;

export class KenneyTileset {
  constructor(src = 'assets/kenney/roguelikeSheet_transparent.png', opts = {}) {
    this.src = src;
    this.tileWidth = opts.tileWidth || 16;
    this.tileHeight = opts.tileHeight || 16;
    this.spacing = opts.spacing !== undefined ? opts.spacing : 1;
    this.margin = opts.margin || 0;
    this.firstgid = opts.firstgid || 1;
    this.columns = opts.columns || 57;
    this.rows = opts.rows || 31;
    this.totalTiles = this.columns * this.rows;
    this.ready = false;
    this.image = new Image();
    this.image.onload = () => {
      if (this.image.naturalWidth > 0) {
        this.columns = Math.floor((this.image.naturalWidth - this.margin * 2 + this.spacing) / (this.tileWidth + this.spacing));
        this.rows = Math.floor((this.image.naturalHeight - this.margin * 2 + this.spacing) / (this.tileHeight + this.spacing));
        this.totalTiles = this.columns * this.rows;
        this.ready = true;
      }
    };
    this.image.src = src;
  }

  getSourceRect(rawGid, firstgid = this.firstgid) {
    const gid = (rawGid >>> 0) & GID_MASK;
    if (gid < firstgid) return null;
    const localId = gid - firstgid;
    if (localId < 0 || localId >= this.totalTiles) return null;
    const col = localId % this.columns;
    const row = Math.floor(localId / this.columns);
    const stepX = this.tileWidth + this.spacing;
    const stepY = this.tileHeight + this.spacing;
    return {
      sx: this.margin + col * stepX,
      sy: this.margin + row * stepY,
      sw: this.tileWidth,
      sh: this.tileHeight,
      flipH: Boolean((rawGid >>> 0) & FLIP_H),
      flipV: Boolean((rawGid >>> 0) & FLIP_V),
      flipD: Boolean((rawGid >>> 0) & FLIP_D)
    };
  }

  drawTile(ctx, rawGid, dx, dy, firstgid = this.firstgid) {
    if (!this.ready || !rawGid) return;
    const rect = this.getSourceRect(rawGid, firstgid);
    if (!rect) return;
    const px = Math.floor(dx);
    const py = Math.floor(dy);
    if (!rect.flipH && !rect.flipV && !rect.flipD) {
      ctx.drawImage(
        this.image,
        rect.sx, rect.sy, rect.sw, rect.sh,
        px, py, this.tileWidth, this.tileHeight
      );
      return;
    }
    ctx.save();
    ctx.translate(px + this.tileWidth / 2, py + this.tileHeight / 2);
    if (rect.flipD) {
      ctx.rotate(Math.PI / 2);
      ctx.scale(1, -1);
    }
    ctx.scale(rect.flipH ? -1 : 1, rect.flipV ? -1 : 1);
    ctx.drawImage(
      this.image,
      rect.sx, rect.sy, rect.sw, rect.sh,
      -this.tileWidth / 2, -this.tileHeight / 2, this.tileWidth, this.tileHeight
    );
    ctx.restore();
  }

  drawLayer(ctx, layer, mapCols, mapRows, camX, camY, viewW = 384, viewH = 216, firstgid = this.firstgid) {
    if (!this.ready || !layer || layer.visible === false || !layer.data) return;
    const opacity = layer.opacity !== undefined ? layer.opacity : 1;
    if (opacity <= 0) return;

    const ts = this.tileWidth;
    const startCol = Math.max(0, Math.floor(camX / ts));
    const endCol = Math.min(mapCols - 1, Math.ceil((camX + viewW) / ts));
    const startRow = Math.max(0, Math.floor(camY / ts));
    const endRow = Math.min(mapRows - 1, Math.ceil((camY + viewH) / ts));

    const prevSmoothing = ctx.imageSmoothingEnabled;
    const prevAlpha = ctx.globalAlpha;
    ctx.imageSmoothingEnabled = false;
    if (opacity < 1) ctx.globalAlpha = prevAlpha * opacity;

    const camXi = Math.round(camX);
    const camYi = Math.round(camY);
    const data = layer.data;

    for (let ty = startRow; ty <= endRow; ty++) {
      const rowOffset = ty * mapCols;
      const dy = ty * ts - camYi;
      for (let tx = startCol; tx <= endCol; tx++) {
        const gid = data[rowOffset + tx];
        if (gid) {
          this.drawTile(ctx, gid, tx * ts - camXi, dy, firstgid);
        }
      }
    }

    ctx.globalAlpha = prevAlpha;
    ctx.imageSmoothingEnabled = prevSmoothing;
  }

  drawMapLayers(ctx, tiledMap, camX, camY, viewW = 384, viewH = 216, predicate = null) {
    if (!this.ready || !tiledMap || !tiledMap.layers) return;
    const firstgid = (tiledMap.tilesets && tiledMap.tilesets[0] && tiledMap.tilesets[0].firstgid) || this.firstgid;
    for (const layer of tiledMap.layers) {
      if (layer.type !== 'tilelayer' || layer.visible === false) continue;
      if (predicate && !predicate(layer)) continue;
      this.drawLayer(ctx, layer, tiledMap.width, tiledMap.height, camX, camY, viewW, viewH, firstgid);
    }
  }
}

// Decode base64 + optional zlib-compressed little-endian uint32 GID array
async function decodeLayerData(text, encoding, compression) {
  if (encoding === 'csv') {
    return text.split(',').map((s) => parseInt(s.trim(), 10) || 0);
  }
  if (encoding !== 'base64') return [];
  const binStr = atob(text.replace(/\s+/g, ''));
  const bytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);

  let raw = bytes;
  if (compression === 'zlib' || compression === 'gzip') {
    if (typeof DecompressionStream !== 'undefined') {
      const fmt = compression === 'gzip' ? 'gzip' : 'deflate';
      const ds = new DecompressionStream(fmt);
      const writer = ds.writable.getWriter();
      writer.write(bytes);
      writer.close();
      const buf = await new Response(ds.readable).arrayBuffer();
      raw = new Uint8Array(buf);
    } else {
      throw new Error(`Browser lacks DecompressionStream for ${compression}`);
    }
  }

  const count = Math.floor(raw.byteLength / 4);
  const view = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  const gids = new Array(count);
  for (let i = 0; i < count; i++) {
    gids[i] = view.getUint32(i * 4, true);
  }
  return gids;
}

export function parseTiledJSON(json) {
  return {
    orientation: json.orientation || 'orthogonal',
    width: json.width,
    height: json.height,
    tilewidth: json.tilewidth || 16,
    tileheight: json.tileheight || 16,
    backgroundcolor: json.backgroundcolor || '',
    tilesets: (json.tilesets || []).map((ts) => ({
      firstgid: ts.firstgid || 1,
      name: ts.name || 'Roguelike',
      tilewidth: ts.tilewidth || 16,
      tileheight: ts.tileheight || 16,
      spacing: ts.spacing !== undefined ? ts.spacing : 1,
      image: ts.image || '../roguelikeSheet_transparent.png'
    })),
    layers: (json.layers || []).map((l) => ({
      type: l.type || 'tilelayer',
      name: l.name || 'Layer',
      width: l.width || json.width,
      height: l.height || json.height,
      visible: l.visible !== false,
      opacity: l.opacity !== undefined ? l.opacity : 1,
      data: l.data || null,
      objects: l.objects || null
    }))
  };
}

export async function parseTMX(xmlText) {
  const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
  const mapEl = doc.querySelector('map');
  if (!mapEl) throw new Error('Invalid TMX: missing <map>');

  const width = parseInt(mapEl.getAttribute('width'), 10);
  const height = parseInt(mapEl.getAttribute('height'), 10);
  const tilewidth = parseInt(mapEl.getAttribute('tilewidth') || '16', 10);
  const tileheight = parseInt(mapEl.getAttribute('tileheight') || '16', 10);

  const tilesets = Array.from(mapEl.querySelectorAll(':scope > tileset')).map((ts) => {
    const imgEl = ts.querySelector('image');
    return {
      firstgid: parseInt(ts.getAttribute('firstgid') || '1', 10),
      name: ts.getAttribute('name') || 'Roguelike',
      tilewidth: parseInt(ts.getAttribute('tilewidth') || '16', 10),
      tileheight: parseInt(ts.getAttribute('tileheight') || '16', 10),
      spacing: parseInt(ts.getAttribute('spacing') || '0', 10),
      image: imgEl ? imgEl.getAttribute('source') : ''
    };
  });

  const layers = [];
  for (const child of Array.from(mapEl.children)) {
    if (child.tagName === 'layer') {
      const dataEl = child.querySelector('data');
      const encoding = dataEl ? dataEl.getAttribute('encoding') : 'csv';
      const compression = dataEl ? dataEl.getAttribute('compression') : '';
      const data = dataEl ? await decodeLayerData(dataEl.textContent.trim(), encoding, compression) : [];
      layers.push({
        type: 'tilelayer',
        name: child.getAttribute('name') || 'Layer',
        width: parseInt(child.getAttribute('width') || width, 10),
        height: parseInt(child.getAttribute('height') || height, 10),
        visible: child.getAttribute('visible') !== '0',
        opacity: parseFloat(child.getAttribute('opacity') || '1'),
        data
      });
    } else if (child.tagName === 'objectgroup') {
      const objects = Array.from(child.querySelectorAll('object')).map((obj) => ({
        id: parseInt(obj.getAttribute('id') || '0', 10),
        name: obj.getAttribute('name') || '',
        type: obj.getAttribute('type') || '',
        x: parseFloat(obj.getAttribute('x') || '0'),
        y: parseFloat(obj.getAttribute('y') || '0'),
        width: parseFloat(obj.getAttribute('width') || '16'),
        height: parseFloat(obj.getAttribute('height') || '16')
      }));
      layers.push({
        type: 'objectgroup',
        name: child.getAttribute('name') || 'Objects',
        visible: child.getAttribute('visible') !== '0',
        opacity: parseFloat(child.getAttribute('opacity') || '1'),
        objects
      });
    }
  }

  return {
    orientation: mapEl.getAttribute('orientation') || 'orthogonal',
    width,
    height,
    tilewidth,
    tileheight,
    backgroundcolor: mapEl.getAttribute('backgroundcolor') || '',
    tilesets,
    layers
  };
}

export async function loadTiledMap(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to load map: ${url}`);
  if (url.endsWith('.tmx')) {
    return parseTMX(await res.text());
  }
  return parseTiledJSON(await res.json());
}
