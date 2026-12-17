import { canMoveTo } from './collision.js';

export const PET_COSMETICS = [
  { id: 'none', name: 'Natural Mochi', icon: '🐾' },
  { id: 'ribbon', name: 'Pink Bow', icon: '🎀' },
  { id: 'crown', name: 'Flower Crown', icon: '🌸' },
  { id: 'collar', name: 'Star Collar', icon: '⭐' },
  { id: 'scarf', name: 'Cozy Scarf', icon: '🧣' }
];

export const PET_TOYS = [
  { id: 'yarn', name: 'Pastel Yarn Ball', icon: '🧶' },
  { id: 'plush', name: 'Starlight Plush', icon: '🧸' },
  { id: 'shell', name: 'Coastal Shell Toy', icon: '🐚' }
];

export class PetCompanion {
  constructor() {
    this.x = 5 * 16;
    this.y = 14 * 16;
    this.dir = 's';
    this.state = 'idle'; // idle, walk, run, sleep, happy, curious, fetch, sit, stretch
    this.timer = 0;
    this.happyTimer = 0;
    this.discoveryTimer = 28;
    this.targetPos = null;
    this.toyPos = null;
    this.homeBehavior = 'follow'; // follow | rest | fetch
  }

  getHitbox(nx = this.x, ny = this.y) {
    return { x: nx + 2, y: ny + 6, w: 8, h: 6 };
  }

  reactHappy() {
    this.state = 'happy';
    this.happyTimer = 1.6;
  }

  reactStretch() {
    this.state = 'stretch';
    this.happyTimer = 1.4;
  }

  reactCurious() {
    this.state = 'curious';
    this.happyTimer = 1.4;
  }

  sleepAt(x, y) {
    this.targetPos = { x, y };
    this.homeBehavior = 'rest';
    this.state = 'sleep';
    this.x = x;
    this.y = y;
  }

  restAt(x, y, state = 'sleep') {
    this.targetPos = { x, y };
    this.homeBehavior = 'rest';
    this.state = state;
  }

  playFetch(leader) {
    this.state = 'fetch';
    this.happyTimer = 2.6;
    this.homeBehavior = 'fetch';
    this.toyPos = { x: leader.x + (leader.dir === 'w' ? -28 : 28), y: leader.y + 6 };
    this.targetPos = { ...this.toyPos };
  }

  update(dt, leader, world, inHome = false, restSpot = 'fireplace', app = null) {
    this.timer += dt;
    if (this.happyTimer > 0) {
      this.happyTimer = Math.max(0, this.happyTimer - dt);
      if (this.state === 'fetch' && this.toyPos) {
        const dx = this.toyPos.x - this.x;
        const dy = this.toyPos.y - this.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 4) {
          const sx = (dx / dist) * 70 * dt;
          const sy = (dy / dist) * 70 * dt;
          if (canMoveTo(world, this.getHitbox(this.x + sx, this.y), false)) this.x += sx;
          if (canMoveTo(world, this.getHitbox(this.x, this.y + sy), false)) this.y += sy;
          this.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'e' : 'w') : dy > 0 ? 's' : 'n';
        }
      }
      if (this.happyTimer === 0) {
        this.state = 'idle';
        this.toyPos = null;
        if (this.homeBehavior === 'fetch') this.homeBehavior = 'follow';
      }
      return;
    }

    // Occasional Pet Discovery in outdoor regions
    if (!inHome && app && app.canAct()) {
      this.discoveryTimer -= dt;
      if (this.discoveryTimer <= 0) {
        this.discoveryTimer = 38 + Math.random() * 20;
        const finds = [
          { id: 'pet_treat', label: 'Starlight Berry 🍓' },
          { id: 'berry_ing', label: 'Meadow Berries 🫐' },
          { id: 'wish_flower', label: 'Wish Flower 🌷' }
        ];
        const pick = finds[Math.floor(Math.random() * finds.length)];
        app.inventory.add(pick.id, 1);
        this.reactCurious();
        app.particles.spawnEmote(this, 'sparkle');
        app.ui.toast(`🐾 ${app.petData.name} found a ${pick.label}!`);
      }
    }

    if (inHome && this.homeBehavior === 'rest' && this.targetPos) {
      const dx = this.targetPos.x - this.x;
      const dy = this.targetPos.y - this.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 5) {
        const sx = (dx / dist) * 44 * dt;
        const sy = (dy / dist) * 44 * dt;
        if (canMoveTo(world, this.getHitbox(this.x + sx, this.y), false)) this.x += sx;
        if (canMoveTo(world, this.getHitbox(this.x, this.y + sy), false)) this.y += sy;
        this.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'e' : 'w') : dy > 0 ? 's' : 'n';
        this.state = 'walk';
      } else {
        this.state = 'sleep';
      }
      return;
    }

    const dx = leader.x - this.x;
    const dy = leader.y - this.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 180) {
      const safeSpots = [
        { x: leader.x - 14, y: leader.y + 4 },
        { x: leader.x + 14, y: leader.y + 4 },
        { x: leader.x, y: leader.y + 14 }
      ];
      const sp = safeSpots.find((s) => canMoveTo(world, this.getHitbox(s.x, s.y), false));
      if (sp) {
        this.x = sp.x;
        this.y = sp.y;
      }
      this.state = 'idle';
      return;
    }

    if (dist > 28) {
      const spd = dist > 75 ? 78 : 54;
      const stepX = (dx / dist) * spd * dt;
      const stepY = (dy / dist) * spd * dt;
      // FIXED: Respect real world walls & furniture collision (no longer passes ignoreCollision=true!)
      if (canMoveTo(world, this.getHitbox(this.x + stepX, this.y), false)) {
        this.x += stepX;
      }
      if (canMoveTo(world, this.getHitbox(this.x, this.y + stepY), false)) {
        this.y += stepY;
      }
      this.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'e' : 'w') : dy > 0 ? 's' : 'n';
      this.state = dist > 75 ? 'run' : 'walk';
    } else {
      this.state = 'idle';
    }
  }

  draw(ctx, camX, camY, cosmetic = 'none') {
    const sx = Math.round(this.x - camX);
    const sy = Math.round(this.y - camY);
    if (sx < -24 || sy < -24 || sx > ctx.canvas.width + 24 || sy > ctx.canvas.height + 24) return;

    // Draw thrown yarn toy if fetching
    if (this.toyPos && this.state === 'fetch') {
      const tx = Math.round(this.toyPos.x - camX);
      const ty = Math.round(this.toyPos.y - camY);
      ctx.fillStyle = '#ff8fb8';
      ctx.beginPath(); ctx.arc(tx + 4, ty + 6, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd6e6';
      ctx.fillRect(tx + 3, ty + 4, 2, 1);
    }

    const bob =
      this.state === 'happy' || this.state === 'fetch'
        ? Math.round(Math.abs(Math.sin(this.timer * 10)) * -3)
        : this.state === 'walk' || this.state === 'run'
        ? Math.round(Math.sin(this.timer * 12) * 1)
        : this.state === 'stretch'
        ? 1
        : 0;

    // Subtle tail wag when happy or sleeping
    const wag = Math.sin(this.timer * (this.state === 'happy' ? 14 : 4)) > 0 ? 1 : 0;

    ctx.fillStyle = 'rgba(20, 14, 30, 0.25)';
    ctx.fillRect(sx + 2, sy + 10, 8, 2);

    ctx.fillStyle = '#fff6e5';
    ctx.fillRect(sx + 2, sy + 4 + bob, this.state === 'stretch' ? 10 : 8, 6);
    ctx.fillStyle = '#cdb4db';
    ctx.fillRect(sx + 2, sy + 2 + bob, 2, 2);
    ctx.fillRect(sx + 8, sy + 2 + bob, 2, 2);
    ctx.fillStyle = '#ff9ebb';
    ctx.fillRect(sx + (this.dir === 'e' ? 0 : 10), sy + 5 + bob - wag, 2, 3);

    ctx.fillStyle = '#2b213a';
    if (this.state === 'sleep') {
      ctx.fillRect(sx + 3, sy + 6, 2, 1);
      ctx.fillRect(sx + 7, sy + 6, 2, 1);
      if (Math.sin(this.timer * 3) > 0.2) {
        ctx.fillStyle = '#fff5cc';
        ctx.font = 'bold 5px sans-serif';
        ctx.fillText('z', sx + 10, sy + 1 - Math.round((this.timer * 6) % 6));
      }
    } else {
      ctx.fillRect(sx + 4, sy + 6 + bob, 1, 2);
      ctx.fillRect(sx + 7, sy + 6 + bob, 1, 2);
    }

    if (cosmetic === 'ribbon') {
      ctx.fillStyle = '#ff5c8d';
      ctx.fillRect(sx + 4, sy + 1 + bob, 4, 2);
    } else if (cosmetic === 'crown') {
      ctx.fillStyle = '#ffe57f';
      ctx.fillRect(sx + 3, sy + 1 + bob, 6, 2);
    } else if (cosmetic === 'collar') {
      ctx.fillStyle = '#70a1ff';
      ctx.fillRect(sx + 2, sy + 9 + bob, 8, 1);
    } else if (cosmetic === 'scarf') {
      ctx.fillStyle = '#e05692';
      ctx.fillRect(sx + 2, sy + 8 + bob, 8, 2);
    }
  }
}
