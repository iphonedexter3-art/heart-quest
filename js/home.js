export const FURNITURE_CATALOG = [
  { id: 'bed_cozy', cat: 'Beds', name: 'Cozy Double Bed', icon: '🛏️', color: '#ff7eb3' },
  { id: 'sofa_pink', cat: 'Sofas', name: 'Pastel Sofa', icon: '🛋️', color: '#cdb4db' },
  { id: 'table_tea', cat: 'Tables', name: 'Oak Tea Table', icon: '🪑', color: '#b5835a' },
  { id: 'chair_wood', cat: 'Chairs', name: 'Cozy Armchair', icon: '💺', color: '#8d5b4c' },
  { id: 'lamp_warm', cat: 'Lamps', name: 'Warm Floor Lamp', icon: '💡', color: '#ffd166' },
  { id: 'rug_heart', cat: 'Rugs', name: 'Warm Heart Rug', icon: '🧶', color: '#e05692' },
  { id: 'plant_fern', cat: 'Plants', name: 'Potted Fern', icon: '🪴', color: '#58b368' },
  { id: 'bookshelf', cat: 'Storage', name: 'Oak Bookshelf', icon: '📚', color: '#6b4235' },
  { id: 'wall_art', cat: 'Wall', name: 'Island Painting', icon: '🖼️', color: '#70a1ff' },
  { id: 'crystal_mini', cat: 'Special', name: 'Mini Heartlight', icon: '💖', color: '#ff5c8d' }
];

export class HomeManager {
  constructor() {
    this.cols = 16;
    this.rows = 12;
    this.editMode = false;
    this.selectedCat = 'All';
    this.selectedCatalogId = 'sofa_pink';
    this.selectedPlacedIdx = -1;
  }

  drawInterior(ctx, camX, camY, time, homeData, memories) {
    // Wood floor & walls
    for (let y = 0; y < this.rows; y++) {
      for (let x = 0; x < this.cols; x++) {
        const sx = x * 16 - Math.round(camX);
        const sy = y * 16 - Math.round(camY);
        if (y <= 1 || y === this.rows - 1 || x === 0 || x === this.cols - 1) {
          ctx.fillStyle = '#5c3c31';
          ctx.fillRect(sx, sy, 16, 16);
          ctx.fillStyle = '#43281f';
          ctx.fillRect(sx, sy + 13, 16, 3);
        } else {
          ctx.fillStyle = (x + y) % 2 === 0 ? '#b5835a' : '#a8764d';
          ctx.fillRect(sx, sy, 16, 16);
        }
      }
    }

    // Windows
    [4, 9].forEach((wx) => {
      const sx = wx * 16 - Math.round(camX);
      const sy = 1 * 16 - Math.round(camY);
      ctx.fillStyle = '#70c5ff';
      ctx.fillRect(sx + 2, sy + 2, 12, 10);
      ctx.fillStyle = '#fff6e5';
      ctx.fillRect(sx + 7, sy + 2, 2, 10);
    });

    // Sunlit cottage window beams (Ref 4 cozy warmth)
    [4, 9].forEach((wx) => {
      const bx = wx * 16 - Math.round(camX);
      const by = 2 * 16 - Math.round(camY);
      ctx.fillStyle = 'rgba(255, 241, 184, 0.16)';
      ctx.fillRect(bx - 2, by, 20, 26);
    });

    // Fireplace (x: 11..12, y: 1)
    const fx = 11 * 16 - Math.round(camX);
    const fy = 1 * 16 - Math.round(camY);
    ctx.fillStyle = '#7f758e';
    ctx.fillRect(fx, fy, 32, 20);
    ctx.fillStyle = '#2b213a';
    ctx.fillRect(fx + 8, fy + 8, 16, 12);
    const flick = Math.sin(time * 10) > 0 ? 1 : 0;
    ctx.fillStyle = '#ff9f43';
    ctx.fillRect(fx + 11, fy + 12 + flick, 10, 7 - flick);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(fx + 13, fy + 14, 6, 5);

    // Kitchen counter (x: 13..14, y: 2)
    const kx = 13 * 16 - Math.round(camX);
    const ky = 2 * 16 - Math.round(camY);
    ctx.fillStyle = '#fff6e5';
    ctx.fillRect(kx, ky, 28, 14);
    ctx.fillStyle = '#8d5b4c';
    ctx.fillRect(kx, ky + 10, 28, 4);

    // Exit door mat (x: 7..8, y: 11)
    const dx = 7 * 16 - Math.round(camX);
    const dy = 11 * 16 - Math.round(camY);
    ctx.fillStyle = '#e05692';
    ctx.fillRect(dx, dy, 32, 12);

    // Draw Rugs first, then other furniture
    const sorted = [...homeData.furniture].sort((a, b) => (a.cat === 'Rugs' ? -1 : b.cat === 'Rugs' ? 1 : a.y - b.y));
    for (const f of sorted) {
      const sx = Math.round(f.x - camX);
      const sy = Math.round(f.y - camY);
      const meta = FURNITURE_CATALOG.find((c) => c.id === f.id);
      const col = meta ? meta.color : '#ff7eb3';
      if (f.cat === 'Rugs') {
        ctx.fillStyle = col;
        ctx.fillRect(sx - 4, sy - 2, 24, 18);
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(sx - 2, sy, 20, 14);
        ctx.fillStyle = col;
        ctx.fillRect(sx, sy + 2, 16, 10);
      } else if (f.cat === 'Beds') {
        ctx.fillStyle = '#6b4235';
        ctx.fillRect(sx, sy, 28, 20);
        ctx.fillStyle = '#fff6e5';
        ctx.fillRect(sx + 2, sy + 2, 10, 8);
        ctx.fillStyle = col;
        ctx.fillRect(sx + 2, sy + 10, 24, 8);
      } else {
        ctx.fillStyle = '#43281f';
        ctx.fillRect(sx + 1, sy + 2, 14, 12);
        ctx.fillStyle = col;
        ctx.fillRect(sx + 2, sy + 3, 12, 9);
        if (f.rot === 90 || f.rot === 270) {
          ctx.fillStyle = '#ffd166';
          ctx.fillRect(sx + 6, sy + 1, 4, 2);
        }
      }
    }

    // Personal unlocked adventure souvenirs on the table/shelf
    if (memories.has('The Forest Memory')) {
      const sx = 7 * 16 + 4 - Math.round(camX);
      const sy = 6 * 16 + 2 - Math.round(camY);
      ctx.fillStyle = '#ff9ebb';
      ctx.fillRect(sx, sy, 4, 4);
    }
    if (memories.has('The Moonlight Memory')) {
      const sx = 8 * 16 - Math.round(camX);
      const sy = 6 * 16 + 2 - Math.round(camY);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(sx, sy, 4, 5);
    }
  }
}
