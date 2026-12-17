import { canMoveTo } from './collision.js';

export class CompanionAI {
  constructor() {
    this.enabled = true;
    this.callTimer = 0;
    this.idleTimer = 0;
  }

  callCloser() {
    this.callTimer = 2.0;
  }

  update(companion, leader, dt, world, speedMult = 1) {
    if (companion.lockTimer > 0) {
      companion.lockTimer = Math.max(0, companion.lockTimer - dt);
      if (companion.lockTimer === 0) {
        companion.animState = 'idle';
        companion.interactionState = 'free';
      }
      return;
    }

    if (!this.enabled) {
      companion.animState = 'idle';
      return;
    }

    if (this.callTimer > 0) this.callTimer = Math.max(0, this.callTimer - dt);

    const dx = leader.x - companion.x;
    const dy = leader.y - companion.y;
    const dist = Math.hypot(dx, dy);
    const desiredDist = this.callTimer > 0 ? 18 : 26;

    // If very far (e.g. after teleport), gently snap nearby
    if (dist > 190) {
      companion.x = leader.x - 18;
      companion.y = leader.y;
      companion.animState = 'idle';
      return;
    }

    if (dist > desiredDist + 2) {
      const nx = dx / dist;
      const ny = dy / dist;
      const spd = (this.callTimer > 0 ? 92 : 70) * speedMult;
      const stepX = nx * spd * dt;
      const stepY = ny * spd * dt;

      let moved = false;
      if (canMoveTo(world, companion.getHitbox(companion.x + stepX, companion.y), false)) {
        companion.x += stepX;
        moved = true;
      }
      if (canMoveTo(world, companion.getHitbox(companion.x, companion.y + stepY), false)) {
        companion.y += stepY;
        moved = true;
      }

      // Simple obstacle steering if blocked on one axis
      if (!moved) {
        const altX = -ny * spd * dt;
        const altY = nx * spd * dt;
        if (canMoveTo(world, companion.getHitbox(companion.x + altX, companion.y + altY), false)) {
          companion.x += altX;
          companion.y += altY;
          moved = true;
        }
      }

      if (Math.abs(dx) > Math.abs(dy)) {
        companion.dir = dx > 0 ? 'e' : 'w';
      } else {
        companion.dir = dy > 0 ? 's' : 'n';
      }

      if (moved) {
        companion.animState = 'walk';
        companion.animTimer += dt;
      } else {
        companion.animState = 'idle';
      }
    } else {
      companion.animState = 'idle';
      companion.animTimer = 0;
      // Face the leader when standing nearby
      if (Math.abs(dx) > Math.abs(dy)) {
        companion.dir = dx > 0 ? 'e' : 'w';
      } else {
        companion.dir = dy > 0 ? 's' : 'n';
      }
    }
  }
}
