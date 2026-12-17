export class ParticleSystem {
  constructor() {
    this.particles = [];
    this.ambient = [];
    this.projectiles = [];
    this.emotes = [];
  }

  initAmbient(worldW, worldH, quality = 'high') {
    this.ambient = [];
    const petalCount = quality === 'high' ? 22 : 8;
    const bugCount = quality === 'high' ? 14 : 5;
    for (let i = 0; i < petalCount; i++) {
      this.ambient.push({
        kind: 'petal',
        x: Math.random() * worldW,
        y: Math.random() * worldH,
        vx: -8 - Math.random() * 10,
        vy: 10 + Math.random() * 10,
        phase: Math.random() * Math.PI * 2
      });
    }
    for (let i = 0; i < bugCount; i++) {
      this.ambient.push({
        kind: i % 3 === 0 ? 'bird' : 'butterfly',
        x: Math.random() * worldW,
        y: Math.random() * worldH,
        vx: (Math.random() - 0.5) * 24,
        vy: (Math.random() - 0.5) * 16,
        phase: Math.random() * Math.PI * 2,
        color: i % 2 === 0 ? '#ffd166' : '#ff9ebb'
      });
    }
  }

  spawnBurst(x, y, kind = 'heart', count = 8) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 12 + Math.random() * 24;
      this.particles.push({
        kind,
        x,
        y,
        vx: Math.cos(ang) * spd * 0.6,
        vy: -14 - Math.random() * 22,
        life: 0.9 + Math.random() * 0.6,
        maxLife: 1.5,
        color: kind === 'gold' ? '#ffd166' : kind === 'note' ? '#70a1ff' : '#ff7eb3'
      });
    }
  }

  spawnProjectileHeart(fromX, fromY, toChar, onArrive) {
    this.projectiles.push({
      x: fromX,
      y: fromY,
      target: toChar,
      t: 0,
      duration: 0.65,
      startX: fromX,
      startY: fromY,
      onArrive
    });
  }

  spawnEmote(targetChar, emoteType) {
    this.emotes = this.emotes.filter((e) => e.target !== targetChar);
    this.emotes.push({
      target: targetChar,
      type: emoteType,
      life: 2.2
    });
  }

  update(dt, worldW, worldH, animQuality = 'high') {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy -= 4 * dt;
      p.life -= dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      pr.t += dt / pr.duration;
      const tx = pr.target.x + 8;
      const ty = pr.target.y + 4;
      const u = Math.min(1, pr.t);
      pr.x = pr.startX + (tx - pr.startX) * u;
      pr.y = pr.startY + (ty - pr.startY) * u - Math.sin(u * Math.PI) * 18;
      if (pr.t >= 1) {
        if (pr.onArrive) pr.onArrive(tx, ty);
        this.projectiles.splice(i, 1);
      }
    }

    for (let i = this.emotes.length - 1; i >= 0; i--) {
      this.emotes[i].life -= dt;
      if (this.emotes[i].life <= 0) this.emotes.splice(i, 1);
    }

    if (animQuality === 'low') return;
    for (const a of this.ambient) {
      a.phase += dt * 3;
      if (a.kind === 'petal') {
        a.x += (a.vx + Math.sin(a.phase) * 8) * dt;
        a.y += a.vy * dt;
        if (a.x < 0) a.x += worldW;
        if (a.y > worldH) a.y -= worldH;
      } else {
        a.x += a.vx * dt;
        a.y += (a.vy + Math.sin(a.phase * 2) * 8) * dt;
        if (a.x < 16 || a.x > worldW - 16) a.vx *= -1;
        if (a.y < 16 || a.y > worldH - 16) a.vy *= -1;
      }
    }
  }

  draw(ctx, camX, camY, magicUnlocked = false, mapName = 'island', animQuality = 'high') {
    if (mapName === 'island' && animQuality !== 'low') {
      for (const a of this.ambient) {
        const sx = Math.round(a.x - camX);
        const sy = Math.round(a.y - camY);
        if (sx < -8 || sy < -8 || sx > 392 || sy > 224) continue;
        if (a.kind === 'petal') {
          ctx.fillStyle = magicUnlocked ? '#ffc8dd' : '#ff9ebb';
          ctx.fillRect(sx, sy, 2, 2);
        } else if (a.kind === 'butterfly') {
          const flap = Math.sin(a.phase * 4) > 0 ? 1 : 0;
          ctx.fillStyle = magicUnlocked ? '#ffd166' : a.color;
          ctx.fillRect(sx - flap, sy, 1 + flap, 2);
          ctx.fillRect(sx + 1, sy, 1 + flap, 2);
        } else {
          const wing = Math.sin(a.phase * 3) > 0 ? -1 : 1;
          ctx.fillStyle = '#fff6e5';
          ctx.fillRect(sx, sy, 3, 1);
          ctx.fillRect(sx - 1, sy + wing, 1, 1);
          ctx.fillRect(sx + 3, sy + wing, 1, 1);
        }
      }
    }

    for (const p of this.particles) {
      const sx = Math.round(p.x - camX);
      const sy = Math.round(p.y - camY);
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      if (p.kind === 'heart' || p.kind === 'kiss') {
        drawTinyHeart(ctx, sx, sy, p.color);
      } else if (p.kind === 'note') {
        ctx.fillStyle = p.color;
        ctx.fillRect(sx, sy, 2, 4);
        ctx.fillRect(sx, sy, 4, 1);
        ctx.fillRect(sx - 1, sy + 3, 2, 2);
      } else {
        ctx.fillStyle = p.color;
        ctx.fillRect(sx, sy - 1, 1, 3);
        ctx.fillRect(sx - 1, sy, 3, 1);
      }
    }
    ctx.globalAlpha = 1;

    for (const pr of this.projectiles) {
      drawTinyHeart(ctx, Math.round(pr.x - camX), Math.round(pr.y - camY), '#ff5c8d');
    }

    for (const e of this.emotes) {
      const sx = Math.round(e.target.x + 8 - camX);
      const sy = Math.round(e.target.y - 12 - camY);
      ctx.fillStyle = '#fff6e5';
      ctx.fillRect(sx - 6, sy - 6, 12, 10);
      ctx.fillStyle = '#43281f';
      ctx.fillRect(sx - 6, sy - 7, 12, 1);
      ctx.fillRect(sx - 6, sy + 4, 12, 1);
      ctx.fillRect(sx - 7, sy - 6, 1, 10);
      ctx.fillRect(sx + 6, sy - 6, 1, 10);
      if (e.type === 'love' || e.type === 'hug' || e.type === 'kiss') {
        drawTinyHeart(ctx, sx - 2, sy - 3, '#ff5c8d');
      } else if (e.type === 'flower') {
        ctx.fillStyle = '#ff9ebb';
        ctx.fillRect(sx - 2, sy - 3, 4, 4);
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(sx - 1, sy - 2, 2, 2);
      } else if (e.type === 'sparkle') {
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(sx, sy - 4, 1, 5);
        ctx.fillRect(sx - 2, sy - 2, 5, 1);
      } else {
        ctx.fillStyle = '#ff7eb3';
        ctx.fillRect(sx - 3, sy - 3, 6, 4);
        ctx.fillStyle = '#fff';
        ctx.fillRect(sx - 2, sy - 2, 4, 1);
      }
    }
  }
}

export function drawTinyHeart(ctx, x, y, color = '#ff5c8d') {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, 2, 1);
  ctx.fillRect(x + 3, y, 2, 1);
  ctx.fillRect(x - 1, y + 1, 7, 2);
  ctx.fillRect(x, y + 3, 5, 1);
  ctx.fillRect(x + 1, y + 4, 3, 1);
  ctx.fillRect(x + 2, y + 5, 1, 1);
}
