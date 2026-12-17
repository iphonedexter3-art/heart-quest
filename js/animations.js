const SPRITE_W = 16;
const SPRITE_H = 20;

export class SpriteRenderer {
  constructor() {
    this.cache = new Map();
    this.showAccessory = false;
    this.custom = {
      soufiane: {
        hairStyle: 'spiky',
        hairColor: '#3d2820',
        topColor: '#2b8a88',
        pantsColor: '#32384d',
        shoeColor: '#221c28',
        accessory: 'none',
        hat: 'none'
      },
      marwa: {
        hairStyle: 'long',
        hairColor: '#2a1b18',
        topColor: '#ff7eb3',
        pantsColor: '#cdb4db',
        shoeColor: '#43281f',
        accessory: 'ribbon',
        hat: 'none'
      }
    };
  }

  setCustomization(customObj) {
    if (!customObj) return;
    this.custom.soufiane = { ...this.custom.soufiane, ...(customObj.soufiane || {}) };
    this.custom.marwa = { ...this.custom.marwa, ...(customObj.marwa || {}) };
    this.cache.clear();
  }

  drawCharacter(ctx, char, camX, camY, time) {
    const sx = Math.round(char.x - camX);
    const sy = Math.round(char.y - camY);
    if (sx < -24 || sy < -24 || sx > 408 || sy > 240) return;

    ctx.fillStyle = 'rgba(20, 14, 30, 0.28)';
    ctx.fillRect(sx + 3, sy + 14, 10, 3);

    let bobY = 0;
    let leanX = 0;
    const state = char.animState || 'idle';
    const dir = char.dir || 's';
    let walkFrame = 0;

    if (state === 'walk') {
      walkFrame = Math.floor(char.animTimer * 8) % 4;
      bobY = walkFrame % 2 === 1 ? -1 : 0;
    } else if (state === 'idle') {
      bobY = Math.sin(time * 3.2 + (char.id === 'marwa' ? 1.5 : 0)) > 0.65 ? -1 : 0;
    } else if (state === 'dance') {
      const step = Math.floor(time * 7) % 4;
      bobY = step % 2 === 0 ? -2 : 0;
      leanX = step === 1 ? -1 : step === 3 ? 1 : 0;
    } else if (state === 'kiss') {
      leanX = dir === 'e' ? 2 : dir === 'w' ? -2 : 0;
      bobY = -1;
    } else if (state === 'hug') {
      leanX = dir === 'e' ? 1 : dir === 'w' ? -1 : 0;
      bobY = Math.sin(time * 6) > 0 ? -1 : 0;
    } else if (state === 'sit') {
      bobY = 2;
    } else if (state === 'wave') {
      bobY = Math.sin(time * 8) > 0 ? -1 : 0;
    }

    const c = this.custom[char.id] || this.custom.soufiane;
    const key = `${char.id}_${dir}_${state}_${walkFrame}_${c.hairStyle}_${c.hairColor}_${c.topColor}_${c.pantsColor}_${c.shoeColor}_${c.accessory}_${c.hat}`;
    let frameCanvas = this.cache.get(key);
    if (!frameCanvas) {
      frameCanvas = this.bakeFrame(char.id, dir, state, walkFrame, c);
      this.cache.set(key, frameCanvas);
    }

    ctx.drawImage(frameCanvas, sx + leanX, sy - 4 + bobY);

    if (state === 'kiss' || state === 'hug') {
      ctx.fillStyle = '#ff6b96';
      if (dir === 's' || dir === 'e' || dir === 'w') {
        ctx.fillRect(sx + leanX + 5, sy + 2 + bobY, 2, 1);
        ctx.fillRect(sx + leanX + 9, sy + 2 + bobY, 2, 1);
      }
    }

    if (this.showAccessory || c.accessory === 'heartpin') {
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(sx + leanX + (char.id === 'marwa' ? 10 : 4), sy - 2 + bobY, 2, 2);
    }
  }

  bakeFrame(charId, dir, state, walkFrame, c) {
    const cv = document.createElement('canvas');
    cv.width = SPRITE_W;
    cv.height = SPRITE_H;
    const g = cv.getContext('2d');
    const px = (x, y, w, h, col) => {
      g.fillStyle = col;
      g.fillRect(x, y, w, h);
    };

    const skin = charId === 'marwa' ? '#f6ccb0' : '#f4c7a1';
    const skinShade = charId === 'marwa' ? '#dfac8b' : '#dda57e';
    const hair = c.hairColor;
    const top = c.topColor;
    const pants = c.pantsColor;
    const shoes = c.shoeColor;
    const accent = '#fff6e5';

    const leftLegY = state === 'sit' ? 14 : walkFrame === 1 ? 15 : 16;
    const rightLegY = state === 'sit' ? 14 : walkFrame === 3 ? 15 : 16;
    if (dir === 'e' || dir === 'w') {
      const step = walkFrame === 1 ? -1 : walkFrame === 3 ? 1 : 0;
      px(6 + step, 14, 2, 3, pants);
      px(8 - step, 14, 2, 3, pants);
      px(6 + step, 17, 2, 2, shoes);
      px(8 - step, 17, 2, 2, shoes);
    } else {
      px(5, 14, 2, state === 'sit' ? 2 : 3, pants);
      px(9, 14, 2, state === 'sit' ? 2 : 3, pants);
      px(5, leftLegY, 2, 2, shoes);
      px(9, rightLegY, 2, 2, shoes);
    }

    // Torso
    px(5, 9, 6, 5, top);
    if (charId === 'marwa') px(4, 12, 8, 3, top);
    px(7, 9, 2, 1, accent);

    // Scarf accessory
    if (c.accessory === 'scarf') {
      px(4, 9, 8, 2, '#ffd166');
    }
    // Backpack accessory
    if (c.accessory === 'backpack' && (dir === 'n' || dir === 'e' || dir === 'w')) {
      px(dir === 'e' ? 3 : dir === 'w' ? 11 : 5, 9, dir === 'n' ? 6 : 2, 4, '#8d5b4c');
    }

    // Arms
    if (state === 'hug') {
      if (dir === 'e') { px(10, 9, 4, 2, top); px(14, 9, 1, 2, skin); }
      else if (dir === 'w') { px(2, 9, 4, 2, top); px(1, 9, 1, 2, skin); }
      else { px(3, 9, 2, 3, top); px(11, 9, 2, 3, top); }
    } else if (state === 'dance' || state === 'wave') {
      px(3, 7, 2, 3, top); px(11, 7, 2, 3, top);
      px(3, 6, 2, 1, skin); px(11, 6, 2, 1, skin);
    } else if (state === 'blowkiss' || state === 'interact' || state === 'giveflower' || state === 'holdhands') {
      if (dir === 'w') { px(2, 9, 3, 2, top); px(1, 9, 1, 1, skin); px(10, 10, 2, 3, top); }
      else { px(4, 10, 2, 3, top); px(11, 9, 3, 2, top); px(14, 9, 1, 1, skin); }
    } else {
      const armSwing = walkFrame === 1 ? -1 : walkFrame === 3 ? 1 : 0;
      if (dir === 'e' || dir === 'w') {
        px(7 + armSwing, 10, 2, 3, top);
        px(7 + armSwing, 13, 2, 1, skin);
      } else {
        px(3, 10 + armSwing, 2, 3, top);
        px(11, 10 - armSwing, 2, 3, top);
        px(3, 13 + armSwing, 2, 1, skin);
        px(11, 13 - armSwing, 2, 1, skin);
      }
    }

    // Head
    px(4, 3, 8, 6, skin);
    px(4, 8, 8, 1, skinShade);

    // Hairstyles
    const isLong = c.hairStyle === 'long';
    const isCurly = c.hairStyle === 'curly';
    if (dir === 'n') {
      px(4, 2, 8, 6, hair);
      if (isLong) px(4, 7, 8, 3, hair);
      if (isCurly) { px(3, 2, 10, 5, hair); }
    } else if (dir === 's') {
      px(4, 2, 8, 2, hair);
      px(3, 3, 1, isLong ? 7 : 3, hair);
      px(12, 3, 1, isLong ? 7 : 3, hair);
      if (c.hairStyle === 'spiky') { px(5, 1, 2, 1, hair); px(9, 1, 2, 1, hair); }
      if (isCurly) { px(3, 1, 10, 2, hair); }
      if (state === 'kiss' || state === 'hug') {
        px(5, 6, 2, 1, '#2b213a'); px(9, 6, 2, 1, '#2b213a');
      } else {
        px(5, 5, 2, 2, '#2b213a'); px(9, 5, 2, 2, '#2b213a');
        px(5, 5, 1, 1, '#ffffff'); px(9, 5, 1, 1, '#ffffff');
      }
    } else if (dir === 'e') {
      px(4, 2, 8, 2, hair);
      px(4, 3, 3, isLong ? 7 : 4, hair);
      px(9, 5, 2, state === 'kiss' || state === 'hug' ? 1 : 2, '#2b213a');
    } else {
      px(4, 2, 8, 2, hair);
      px(9, 3, 3, isLong ? 7 : 4, hair);
      px(5, 5, 2, state === 'kiss' || state === 'hug' ? 1 : 2, '#2b213a');
    }

    // Hair Accessories & Hats
    if (c.accessory === 'ribbon') {
      px(10, 2, 3, 2, '#ffd166');
    } else if (c.accessory === 'crown') {
      px(4, 2, 8, 1, '#58b368');
      px(5, 1, 2, 2, '#ff9ebb');
      px(9, 1, 2, 2, '#ffd166');
    }
    if (c.hat === 'beanie') {
      px(4, 1, 8, 2, '#ff7eb3');
      px(6, 0, 4, 1, '#fff6e5');
    } else if (c.hat === 'beret') {
      px(3, 1, 9, 2, '#cdb4db');
    } else if (c.hat === 'straw') {
      px(2, 2, 12, 1, '#ffd166');
      px(4, 0, 8, 2, '#f5e6cc');
    }

    return cv;
  }
}
