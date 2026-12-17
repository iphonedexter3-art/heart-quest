// Official Heart Quest Asset Library Loader
// Loads verified processed PNGs and animation sequences directly from assets/heartquest/catalogue/
// Supports embedded window.__HQ_BUNDLE__ for standalone single-file HTML builds.

export class HQAssetLibrary {
  constructor(basePath = 'assets/heartquest/') {
    this.basePath = basePath;
    this.images = new Map();
    this.meta = new Map();
    this.animations = new Map();
    this.ready = false;
  }

  async loadForIds(assetIds = [], animIds = []) {
    try {
      const bundle = typeof window !== 'undefined' ? window.__HQ_BUNDLE__ : null;
      let manifest;
      let animManifest;

      if (bundle && bundle.manifest && bundle.animManifest) {
        manifest = bundle.manifest;
        animManifest = bundle.animManifest;
      } else {
        const [mRes, aRes] = await Promise.all([
          fetch(`${this.basePath}catalogue/asset-manifest.json`),
          fetch(`${this.basePath}catalogue/animation-manifest.json`)
        ]);
        manifest = await mRes.json();
        animManifest = await aRes.json();
      }

      const assetMap = new Map(manifest.assets.map((a) => [a.id, a]));
      const animMap = new Map(animManifest.animations.map((a) => [a.id, a]));
      const dataUris = bundle && bundle.dataUris ? bundle.dataUris : null;

      const promises = [];
      for (const id of assetIds) {
        const entry = assetMap.get(id);
        if (!entry) continue;
        this.meta.set(id, entry);
        const src = (dataUris && dataUris[entry.processedFile]) || `${this.basePath}${entry.processedFile}`;
        promises.push(this._loadImage(id, src));
      }

      for (const animId of animIds) {
        const anim = animMap.get(animId);
        if (!anim) continue;
        const frameImgs = new Array(anim.frames.length);
        anim.frames.forEach((fr, idx) => {
          const key = `${animId}#${idx}`;
          const src = (dataUris && dataUris[fr.processedFile]) || `${this.basePath}${fr.processedFile}`;
          promises.push(
            this._loadImage(key, src).then((img) => {
              frameImgs[idx] = img;
            })
          );
        });
        this.animations.set(animId, { ...anim, frameImages: frameImgs });
      }

      await Promise.all(promises);
      this.ready = true;
    } catch (err) {
      console.warn('HQAssetLibrary load fallback:', err);
    }
  }

  _loadImage(key, src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        this.images.set(key, img);
        resolve(img);
      };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  getSprite(id) {
    return this.images.get(id) || null;
  }

  getMeta(id) {
    return this.meta.get(id) || null;
  }

  getAnimFrame(animId, timeSec) {
    const anim = this.animations.get(animId);
    if (!anim || !anim.frameImages.length) return null;
    const ms = (timeSec * 1000) / (anim.frameDurationMs || 150);
    const idx = Math.floor(ms) % anim.frameImages.length;
    return anim.frameImages[idx] || null;
  }
}
