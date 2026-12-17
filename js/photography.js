export const PHOTO_POSES = [
  { id: 'standing', label: 'Standing Together' },
  { id: 'holdhands', label: 'Holding Hands' },
  { id: 'hug', label: 'Warm Hug' },
  { id: 'sit', label: 'Sitting Together' },
  { id: 'wave', label: 'Waving' },
  { id: 'dance', label: 'Dancing' },
  { id: 'sky', label: 'Looking at Sky' },
  { id: 'backtoback', label: 'Back-to-Back' },
  { id: 'celebrate', label: 'Celebration' },
  { id: 'pet', label: 'With Mochi' }
];

export class PhotographyManager {
  constructor(app) {
    this.app = app;
    this.active = false;
    this.zoom = 1.0;
    this.panX = 0;
    this.panY = 0;
    this.pose = 'standing';
    this.expr = 'happy';
    this.frame = 'polaroid';
    this.filter = 'none';
    this.stickers = 'hearts';
    this.hudHidden = false;
    this.bindUI();
  }

  bindUI() {
    const modeEl = document.getElementById('photo-mode-overlay');
    if (!modeEl) return;

    document.getElementById('btn-photo-close').addEventListener('click', () => this.exit());
    document.getElementById('btn-photo-zoom-in').addEventListener('click', () => {
      this.zoom = Math.min(2.0, +(this.zoom + 0.25).toFixed(2));
      this.renderPreview();
    });
    document.getElementById('btn-photo-zoom-out').addEventListener('click', () => {
      this.zoom = Math.max(0.75, +(this.zoom - 0.25).toFixed(2));
      this.renderPreview();
    });
    document.getElementById('btn-photo-center').addEventListener('click', () => {
      this.panX = 0;
      this.panY = 0;
      this.renderPreview();
    });
    document.getElementById('btn-photo-hide-hud').addEventListener('click', () => {
      this.hudHidden = !this.hudHidden;
      document.getElementById('photo-controls-panel').classList.toggle('hidden', this.hudHidden);
    });
    document.getElementById('photo-pose-select').addEventListener('change', (e) => {
      this.pose = e.target.value;
      this.applyPose();
      this.renderPreview();
    });
    document.getElementById('photo-expr-select').addEventListener('change', (e) => {
      this.expr = e.target.value;
      this.renderPreview();
    });
    document.getElementById('photo-frame-select').addEventListener('change', (e) => {
      this.frame = e.target.value;
      this.renderPreview();
    });
    document.getElementById('photo-filter-select').addEventListener('change', (e) => {
      this.filter = e.target.value;
      this.renderPreview();
    });
    document.getElementById('photo-sticker-select').addEventListener('change', (e) => {
      this.stickers = e.target.value;
      this.renderPreview();
    });
    document.getElementById('btn-photo-snap').addEventListener('click', () => this.capture());
    document.getElementById('btn-photo-album').addEventListener('click', () => {
      this.exit();
      this.openAlbum();
    });
    document.getElementById('btn-close-album').addEventListener('click', () => {
      document.getElementById('photo-album-modal').classList.add('hidden');
      if (this.app.inGame) this.app.paused = false;
    });
  }

  enter() {
    this.app.paused = true;
    this.active = true;
    this.zoom = 1.0;
    this.panX = 0;
    this.panY = 0;
    this.hudHidden = false;
    document.getElementById('photo-controls-panel').classList.remove('hidden');
    document.getElementById('photo-mode-overlay').classList.remove('hidden');
    this.applyPose();
    this.renderPreview();
  }

  exit() {
    this.active = false;
    document.getElementById('photo-mode-overlay').classList.add('hidden');
    if (this.app.inGame) this.app.paused = false;
  }

  applyPose() {
    const s = this.app.soufiane;
    const m = this.app.marwa;
    if (this.pose === 'hug') { s.animState = 'hug'; m.animState = 'hug'; }
    else if (this.pose === 'sit') { s.animState = 'sit'; m.animState = 'sit'; }
    else if (this.pose === 'dance' || this.pose === 'celebrate') { s.animState = 'dance'; m.animState = 'dance'; }
    else if (this.pose === 'wave') { s.animState = 'wave'; m.animState = 'wave'; }
    else if (this.pose === 'backtoback') { s.dir = 'w'; m.dir = 'e'; s.animState = 'idle'; m.animState = 'idle'; }
    else { s.dir = 's'; m.dir = 's'; s.animState = 'idle'; m.animState = 'idle'; }
  }

  renderPreview() {
    const canvas = document.getElementById('photo-preview-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Render live game canvas scaled with zoom
    const src = document.getElementById('game-canvas');
    ctx.save();
    ctx.translate(w / 2 + this.panX, h / 2 + this.panY);
    ctx.scale(this.zoom, this.zoom);
    ctx.drawImage(src, -w / 2, -h / 2, w, h);
    ctx.restore();

    // Filters
    if (this.filter === 'vintage') {
      ctx.fillStyle = 'rgba(181, 131, 90, 0.24)';
      ctx.fillRect(0, 0, w, h);
    } else if (this.filter === 'sunset') {
      ctx.fillStyle = 'rgba(255, 126, 95, 0.22)';
      ctx.fillRect(0, 0, w, h);
    } else if (this.filter === 'pastel') {
      ctx.fillStyle = 'rgba(255, 192, 222, 0.2)';
      ctx.fillRect(0, 0, w, h);
    }

    // Stickers
    if (this.stickers !== 'none') {
      ctx.font = '14px sans-serif';
      const icon = this.stickers === 'hearts' ? '❤️' : this.stickers === 'flowers' ? '🌸' : '✨';
      ctx.fillText(icon, 14, 24);
      ctx.fillText(icon, w - 28, 24);
    }

    // Frame
    if (this.frame === 'polaroid') {
      ctx.strokeStyle = '#fff6e5';
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, w - 10, h - 10);
      ctx.fillStyle = '#fff6e5';
      ctx.fillRect(0, h - 24, w, 24);
      ctx.fillStyle = '#43281f';
      ctx.font = 'bold 9px monospace';
      const cap = document.getElementById('photo-caption-input').value || `${this.getLocationLabel()} · ${this.pose}`;
      ctx.fillText(cap.slice(0, 42), 12, h - 9);
    } else if (this.frame === 'heartlight') {
      ctx.strokeStyle = '#ff7eb3';
      ctx.lineWidth = 6;
      ctx.strokeRect(3, 3, w - 6, h - 6);
    } else if (this.frame === 'postcard') {
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 6;
      ctx.strokeRect(3, 3, w - 6, h - 6);
    }
  }

  getLocationLabel() {
    if (this.app.inHome) return 'Our Little Home';
    if (this.app.world.currentRegion) return this.app.world.currentRegion.replace('_', ' ');
    return `Heartlight Stage ${this.app.world.currentStage}`;
  }

  capture() {
    this.renderPreview();
    const canvas = document.getElementById('photo-preview-canvas');
    const dataUrl = canvas.toDataURL('image/png');
    const caption = document.getElementById('photo-caption-input').value.trim() || `${this.getLocationLabel()} Moment`;
    const photo = {
      id: `ph_${Date.now()}`,
      dataUrl,
      title: caption,
      caption,
      location: this.getLocationLabel(),
      date: new Date().toLocaleDateString(),
      favorite: false
    };
    this.app.photos.unshift(photo);
    if (this.app.photos.length > 30) this.app.photos.pop();
    this.app.stats.photosTaken = (this.app.stats.photosTaken || 0) + 1;
    this.app.audio.playShutter();
    this.app.achievements.evaluate();
    this.app.saveCurrentGame();
    this.app.ui.toast('📸 Photo saved to Photo Album!');
  }

  openAlbum() {
    this.app.paused = true;
    this.app.ui.closeAllModals();
    const grid = document.getElementById('photo-album-grid');
    grid.innerHTML = '';
    if (!this.app.photos.length) {
      grid.innerHTML = '<p style="font-size:12px;">No photographs yet! Open Camera Mode 📸 to capture memories together.</p>';
    } else {
      this.app.photos.forEach((ph, idx) => {
        const card = document.createElement('div');
        card.className = 'quest-item';
        card.innerHTML = `
          <div style="display:flex;gap:8px;align-items:center;">
            <img src="${ph.dataUrl}" alt="${ph.title}" style="width:96px;height:54px;border:2px solid #43281f;border-radius:4px;object-fit:cover;" />
            <div style="flex:1;">
              <div class="quest-item-head">
                <span>${ph.favorite ? '⭐ ' : ''}${ph.title}</span>
                <span>${ph.date}</span>
              </div>
              <p>${ph.location}</p>
              <div style="display:flex;gap:4px;flex-wrap:wrap;">
                <button class="pixel-btn small" data-act="fav" type="button">${ph.favorite ? 'Unfav' : '⭐ Fav'}</button>
                <button class="pixel-btn small" data-act="export" type="button">⬇ Save PNG</button>
                <button class="pixel-btn small danger" data-act="del" type="button">🗑</button>
              </div>
            </div>
          </div>
        `;
        card.querySelector('[data-act="fav"]').addEventListener('click', () => {
          ph.favorite = !ph.favorite;
          this.app.saveCurrentGame();
          this.openAlbum();
        });
        card.querySelector('[data-act="export"]').addEventListener('click', () => {
          const a = document.createElement('a');
          a.href = ph.dataUrl;
          a.download = `heart-quest-${ph.id}.png`;
          a.click();
        });
        card.querySelector('[data-act="del"]').addEventListener('click', () => {
          this.app.photos.splice(idx, 1);
          this.app.saveCurrentGame();
          this.openAlbum();
        });
        grid.appendChild(card);
      });
    }
    document.getElementById('photo-album-modal').classList.remove('hidden');
  }
}
