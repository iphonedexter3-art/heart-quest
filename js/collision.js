// Heart Quest — Unified Collision System (Supports category metadata & conditional doors/curtains)
// Categories: 'solid' (default), 'walkable', 'special', 'door', 'curtain'

export function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function pointInRect(px, py, r) {
  return px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h;
}

export function isOnWalkableZone(world, hitbox) {
  const zones = world && world.walkableZones;
  if (!zones || zones.length === 0) return false;
  const cx = hitbox.x + hitbox.w / 2;
  const cy = hitbox.y + hitbox.h / 2;
  for (const z of zones) {
    if (pointInRect(cx, cy, z)) return true;
  }
  return false;
}

export function isBoxBlocking(col) {
  if (!col) return false;
  if (col.enabled === false) return false;
  const cat = col.category || 'solid';
  if (cat === 'walkable') return false;
  if (cat === 'door') return col.closed === true;
  if (cat === 'curtain') return col.closed === true;
  // 'solid' and 'special' both block walking into the physical footprint
  return true;
}

export function isPointWalkable(world, px, py) {
  return canMoveTo(world, { x: px - 4, y: py - 3, w: 8, h: 6 }, false);
}

export function canMoveTo(world, hitbox, ignoreCollision = false) {
  if (ignoreCollision) {
    return (
      hitbox.x >= 0 &&
      hitbox.y >= 0 &&
      hitbox.x + hitbox.w <= world.widthPx &&
      hitbox.y + hitbox.h <= world.heightPx
    );
  }
  const ts = world.tileSize;
  const left = Math.floor(hitbox.x / ts);
  const right = Math.floor((hitbox.x + hitbox.w - 0.01) / ts);
  const top = Math.floor(hitbox.y / ts);
  const bottom = Math.floor((hitbox.y + hitbox.h - 0.01) / ts);

  if (left < 0 || top < 0 || right >= world.cols || bottom >= world.rows) {
    return false;
  }

  // Dedicated walkable bridge/deck zones override underlying water tiles
  const onBridgeDeck = isOnWalkableZone(world, hitbox);

  if (!onBridgeDeck) {
    for (let ty = top; ty <= bottom; ty++) {
      for (let tx = left; tx <= right; tx++) {
        if (world.isTileSolid(tx, ty)) return false;
      }
    }
  }

  for (const col of world.solidBoxes) {
    if (isBoxBlocking(col) && rectsOverlap(hitbox, col)) return false;
  }

  return true;
}
