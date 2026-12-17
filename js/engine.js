export class GameEngine {
  constructor(canvas, onUpdate, onRender) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.onUpdate = onUpdate;
    this.onRender = onRender;
    this.running = false;
    this.rafId = null;
    this.lastTime = 0;
    this.fps = 60;
    this.internalW = 384;
    this.internalH = 216;

    this.resize = this.resize.bind(this);
    window.addEventListener('resize', this.resize);
    window.addEventListener('orientationchange', this.resize);
    this.resize();
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const pw = parent.clientWidth || window.innerWidth;
    const ph = parent.clientHeight || window.innerHeight;
    const targetRatio = this.internalW / this.internalH;
    let cssW = pw;
    let cssH = pw / targetRatio;
    if (cssH > ph) {
      cssH = ph;
      cssW = ph * targetRatio;
    }
    this.canvas.style.width = `${Math.floor(cssW)}px`;
    this.canvas.style.height = `${Math.floor(cssH)}px`;
    this.canvas.width = this.internalW;
    this.canvas.height = this.internalH;
    this.ctx.imageSmoothingEnabled = false;
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    const loop = (now) => {
      if (!this.running) return;
      const rawDt = (now - this.lastTime) / 1000;
      this.lastTime = now;
      const dt = Math.min(0.05, Math.max(0.001, rawDt));
      if (rawDt > 0) {
        const instFps = 1 / rawDt;
        this.fps = this.fps * 0.9 + instFps * 0.1;
      }
      this.onUpdate(dt, now / 1000);
      this.onRender(this.ctx, now / 1000);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
}
