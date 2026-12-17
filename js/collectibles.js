import { drawTinyHeart } from './particles.js';

export const STAGE_COLLECTIBLES = [
  // Stage 1: 3 glowing hearts
  { id: 's1_h1', stage: 1, x: 10 * 16, y: 14 * 16, kind: 'normal', itemType: 'heart' },
  { id: 's1_h2', stage: 1, x: 26 * 16, y: 7 * 16, kind: 'golden', itemType: 'heart' },
  { id: 's1_h3', stage: 1, x: 22 * 16, y: 17 * 16, kind: 'normal', itemType: 'heart' },

  // Stage 2: 3 magical fireflies + 2 hearts
  { id: 's2_f1', stage: 2, x: 126, y: 216, kind: 'magical', itemType: 'firefly' },
  { id: 's2_f2', stage: 2, x: 438, y: 112, kind: 'magical', itemType: 'firefly' },
  { id: 's2_f3', stage: 2, x: 468, y: 308, kind: 'magical', itemType: 'firefly' },
  { id: 's2_h1', stage: 2, x: 15 * 16, y: 15 * 16, kind: 'normal', itemType: 'heart' },
  { id: 's2_h2', stage: 2, x: 26 * 16, y: 14 * 16, kind: 'golden', itemType: 'heart' },

  // Stage 3: 3 lantern fragments + 2 hearts
  { id: 's3_l1', stage: 3, x: 126, y: 134, kind: 'golden', itemType: 'lantern_frag' },
  { id: 's3_l2', stage: 3, x: 146, y: 344, kind: 'golden', itemType: 'lantern_frag' },
  { id: 's3_l3', stage: 3, x: 176, y: 224, kind: 'golden', itemType: 'lantern_frag' },
  { id: 's3_h1', stage: 3, x: 352, y: 292, kind: 'normal', itemType: 'heart' },
  { id: 's3_h2', stage: 3, x: 528, y: 196, kind: 'magical', itemType: 'heart' },

  // Stage 4: 4 special wish flowers + 2 hearts (incl. Secret Garden heart)
  { id: 's4_fl1', stage: 4, x: 148, y: 152, kind: 'magical', itemType: 'wish_flower' },
  { id: 's4_fl2', stage: 4, x: 454, y: 132, kind: 'magical', itemType: 'wish_flower' },
  { id: 's4_fl3', stage: 4, x: 212, y: 312, kind: 'magical', itemType: 'wish_flower' },
  { id: 's4_fl4', stage: 4, x: 512, y: 274, kind: 'magical', itemType: 'wish_flower' },
  { id: 's4_h1', stage: 4, x: 320, y: 282, kind: 'golden', itemType: 'heart' },
  { id: 's4_h2', stage: 4, x: 492, y: 356, kind: 'magical', itemType: 'heart' },

  // Stage 5: 2 Ascent hearts + 1 secret Hidden Path heart
  { id: 's5_h1', stage: 5, x: 256, y: 392, kind: 'golden', itemType: 'heart' },
  { id: 's5_h2', stage: 5, x: 384, y: 392, kind: 'magical', itemType: 'heart' },
  { id: 's5_h3', stage: 5, x: 546, y: 236, kind: 'magical', itemType: 'heart' }
];

export class CollectibleManager {
  constructor() {
    this.items = [];
    this.collectedIds = new Set();
    this.reset();
  }

  reset(savedIds = []) {
    this.collectedIds = new Set(savedIds);
    this.items = STAGE_COLLECTIBLES.map((c) => ({
      ...c,
      collected: this.collectedIds.has(c.id)
    }));
  }

  spawnNear(x, y, stage = 1) {
    const id = `dev_${Date.now()}_${Math.floor(Math.random() * 999)}`;
    this.items.push({ id, stage, x, y, kind: 'golden', itemType: 'heart', collected: false });
  }

  getHeartCount() {
    return this.items.filter((i) => i.collected && i.itemType === 'heart').length;
  }

  getCollectedCount() {
    return this.collectedIds.size;
  }

  checkPickup(player, stage) {
    const px = player.x + 8;
    const py = player.y + 8;
    for (const item of this.items) {
      if (item.collected || item.stage !== stage) continue;
      const dx = item.x + 4 - px;
      const dy = item.y + 4 - py;
      if (dx * dx + dy * dy < 16 * 16) {
        item.collected = true;
        this.collectedIds.add(item.id);
        return item;
      }
    }
    return null;
  }

  draw(ctx, camX, camY, stage, time) {
    for (const item of this.items) {
      if (item.collected || item.stage !== stage) continue;
      const bob = Math.round(Math.sin(time * 4 + item.x) * 2);
      const sx = Math.round(item.x + 4 - camX);
      const sy = Math.round(item.y + 4 + bob - camY);
      if (sx < -12 || sy < -12 || sx > 396 || sy > 228) continue;

      if (item.itemType === 'firefly') {
        ctx.fillStyle = 'rgba(255, 240, 140, 0.45)';
        ctx.fillRect(sx - 1, sy - 1, 6, 6);
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(sx + 1, sy + 1, 3, 3);
      } else if (item.itemType === 'lantern_frag') {
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(sx, sy, 5, 6);
        ctx.fillStyle = '#fff';
        ctx.fillRect(sx + 1, sy + 1, 3, 3);
      } else if (item.itemType === 'wish_flower') {
        ctx.fillStyle = '#ff9ebb';
        ctx.fillRect(sx, sy, 6, 5);
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(sx + 2, sy + 2, 2, 2);
      } else {
        const color = item.kind === 'golden' ? '#ffd166' : item.kind === 'magical' ? '#a88beb' : '#ff5c8d';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.fillRect(sx - 1, sy, 7, 5);
        drawTinyHeart(ctx, sx, sy, color);
      }
    }
  }
}
