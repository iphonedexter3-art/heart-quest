export class Camera {
  constructor(viewW, viewH) {
    this.viewW = viewW;
    this.viewH = viewH;
    this.x = 0;
    this.y = 0;
    this.shakeTime = 0;
    this.shakeMag = 0;
  }

  snapTo(targetX, targetY, worldW, worldH) {
    this.x = Math.max(0, Math.min(worldW - this.viewW, targetX - this.viewW / 2));
    this.y = Math.max(0, Math.min(worldH - this.viewH, targetY - this.viewH / 2));
  }

  follow(targetX, targetY, worldW, worldH, dt) {
    const desiredX = Math.max(0, Math.min(worldW - this.viewW, targetX - this.viewW / 2));
    const desiredY = Math.max(0, Math.min(worldH - this.viewH, targetY - this.viewH / 2));
    const t = 1 - Math.exp(-8 * dt);
    this.x += (desiredX - this.x) * t;
    this.y += (desiredY - this.y) * t;
    if (this.shakeTime > 0) {
      this.shakeTime = Math.max(0, this.shakeTime - dt);
    }
  }

  shake(mag = 2, duration = 0.25) {
    this.shakeMag = mag;
    this.shakeTime = duration;
  }

  getRenderOffset() {
    let sx = 0;
    let sy = 0;
    if (this.shakeTime > 0) {
      sx = (Math.random() - 0.5) * 2 * this.shakeMag;
      sy = (Math.random() - 0.5) * 2 * this.shakeMag;
    }
    return {
      x: Math.round(this.x + sx),
      y: Math.round(this.y + sy)
    };
  }
}
