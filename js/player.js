import { canMoveTo } from './collision.js';

export class CharacterEntity {
  constructor(id, name, x, y) {
    this.id = id;
    this.name = name;
    this.x = x;
    this.y = y;
    this.dir = 's';
    this.baseSpeed = 76;
    this.animState = 'idle';
    this.animTimer = 0;
    this.interactionState = 'free';
    this.lockTimer = 0;
  }

  getHitbox(nx = this.x, ny = this.y) {
    return { x: nx + 3, y: ny + 8, w: 10, h: 8 };
  }

  move(vx, vy, dt, world, speedMult = 1, godMode = false) {
    if (this.lockTimer > 0) {
      this.lockTimer = Math.max(0, this.lockTimer - dt);
      if (this.lockTimer === 0) {
        this.animState = 'idle';
        this.interactionState = 'free';
      }
      return;
    }

    const len = Math.hypot(vx, vy);
    if (len > 0.05) {
      const nx = vx / Math.max(1, len);
      const ny = vy / Math.max(1, len);
      if (Math.abs(nx) > Math.abs(ny)) {
        this.dir = nx > 0 ? 'e' : 'w';
      } else {
        this.dir = ny > 0 ? 's' : 'n';
      }

      const step = this.baseSpeed * speedMult * Math.min(1, len) * dt;
      const dx = nx * step;
      const dy = ny * step;

      if (canMoveTo(world, this.getHitbox(this.x + dx, this.y), godMode)) {
        this.x += dx;
      }
      if (canMoveTo(world, this.getHitbox(this.x, this.y + dy), godMode)) {
        this.y += dy;
      }

      this.animState = 'walk';
      this.animTimer += dt;
    } else {
      this.animState = 'idle';
      this.animTimer = 0;
    }
  }
}
