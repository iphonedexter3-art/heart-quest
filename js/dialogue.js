import { ART_ASSETS } from './art_assets.js';

export class DialogueManager {
  constructor(audio) {
    this.audio = audio;
    this.box = document.getElementById('dialogue-box');
    this.portraitCanvas = document.getElementById('dialogue-portrait');
    this.portraitImg = document.getElementById('dialogue-portrait-img');
    this.exprBadge = document.getElementById('dialogue-expr-badge');
    this.pctx = this.portraitCanvas.getContext('2d');
    this.speakerEl = document.getElementById('dialogue-speaker');
    this.textEl = document.getElementById('dialogue-text');
    this.choicesEl = document.getElementById('dialogue-choices');
    this.nextBtn = document.getElementById('btn-dialogue-next');
    this.speedBtn = document.getElementById('btn-dlg-speed');
    this.historyBtn = document.getElementById('btn-dlg-history');
    this.skipBtn = document.getElementById('btn-dlg-skip');

    this.queue = [];
    this.history = [];
    this.current = null;
    this.fullText = '';
    this.charIdx = 0;
    this.typing = false;
    this.typeTimer = null;
    this.onComplete = null;
    this.textSpeed = 'normal';

    this.nextBtn.addEventListener('click', () => this.advance());
    if (this.speedBtn) {
      this.speedBtn.addEventListener('click', () => {
        const order = ['normal', 'fast', 'relaxed'];
        const next = order[(order.indexOf(this.textSpeed) + 1) % order.length];
        this.setTextSpeed(next);
      });
    }
    if (this.skipBtn) {
      this.skipBtn.addEventListener('click', () => {
        if (this.typing) this.finishTyping();
        else {
          this.queue = this.queue.filter((l) => l.choices && l.choices.length);
          this.showNext();
        }
      });
    }
    if (this.historyBtn) {
      this.historyBtn.addEventListener('click', () => {
        const recent = this.history.slice(-4).map((h) => `${h.speaker}: "${h.text}"`).join(' · ');
        if (recent) this.textEl.textContent = recent;
      });
    }
  }

  isOpen() {
    return !this.box.classList.contains('hidden');
  }

  start(lines, onComplete = null) {
    if (!lines || !lines.length) return;
    this.queue = [...lines];
    this.onComplete = onComplete;
    this.box.classList.remove('hidden');
    this.showNext();
  }

  showNext() {
    if (this.typeTimer) clearInterval(this.typeTimer);
    if (!this.queue.length) {
      this.close();
      return;
    }
    this.current = this.queue.shift();
    this.history.push({ speaker: this.current.speaker || 'Narrator', text: this.current.text || '' });
    if (this.history.length > 20) this.history.shift();
    this.speakerEl.textContent = this.current.speaker || 'Narrator';
    this.drawPortrait(this.current.speaker, this.current.expr || 'neutral');
    this.fullText = this.current.text || '';
    this.charIdx = 0;
    this.typing = true;
    this.textEl.textContent = '';
    this.choicesEl.classList.add('hidden');
    this.choicesEl.innerHTML = '';
    this.nextBtn.classList.remove('hidden');

    this.typeTimer = setInterval(() => {
      if (this.charIdx < this.fullText.length) {
        this.textEl.textContent += this.fullText[this.charIdx];
        if (this.charIdx % 3 === 0) this.audio.playDialogueBlip(this.current.speaker);
        this.charIdx++;
      } else {
        this.finishTyping();
      }
    }, this.getDelayMs());
  }

  finishTyping() {
    if (this.typeTimer) clearInterval(this.typeTimer);
    this.typing = false;
    this.textEl.textContent = this.fullText;
    if (this.current && this.current.choices && this.current.choices.length) {
      this.nextBtn.classList.add('hidden');
      this.choicesEl.classList.remove('hidden');
      this.current.choices.forEach((ch) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pixel-btn small primary';
        btn.textContent = ch.label;
        btn.addEventListener('click', () => {
          this.audio.playClick();
          if (ch.reply) this.queue.unshift(...ch.reply);
          if (ch.onPick) ch.onPick();
          this.showNext();
        });
        this.choicesEl.appendChild(btn);
      });
    }
  }

  advance() {
    if (!this.isOpen()) return;
    if (this.typing) this.finishTyping();
    else if (!this.current?.choices?.length) {
      this.audio.playClick();
      this.showNext();
    }
  }

  close() {
    if (this.typeTimer) clearInterval(this.typeTimer);
    this.typing = false;
    this.box.classList.add('hidden');
    const cb = this.onComplete;
    this.onComplete = null;
    if (cb) cb();
  }

  setTextSpeed(speed) {
    this.textSpeed = speed || 'normal';
    if (this.speedBtn) {
      this.speedBtn.textContent = speed === 'fast' ? '2x' : speed === 'relaxed' ? '0.6x' : '1x';
    }
  }

  getDelayMs() {
    if (this.textSpeed === 'fast') return 10;
    if (this.textSpeed === 'relaxed') return 38;
    return 22;
  }

  drawPortrait(speaker = 'Narrator', expr = 'neutral') {
    const sLower = (speaker || '').toLowerCase();
    if (this.exprBadge) this.exprBadge.textContent = expr || 'neutral';
    const isV50 = document.body.classList.contains('ui-v50');
    let imgSrc = null;
    if (!isV50) {
      if (sLower.includes('soufiane')) imgSrc = ART_ASSETS.portraits.soufiane;
      else if (sLower.includes('marwa')) imgSrc = ART_ASSETS.portraits.marwa;
      else if (sLower.includes('mochi')) imgSrc = ART_ASSETS.portraits.mochi;
    }
    if (this.portraitImg && imgSrc) {
      this.portraitImg.src = imgSrc;
      this.portraitImg.classList.remove('hidden');
      this.portraitCanvas.classList.add('hidden');
      return;
    }
    if (this.portraitImg) this.portraitImg.classList.add('hidden');
    this.portraitCanvas.classList.remove('hidden');

    const c = this.pctx;
    c.imageSmoothingEnabled = false;
    c.clearRect(0, 0, 48, 48);
    const s = (speaker || '').toLowerCase();

    c.fillStyle = s.includes('marwa') ? '#ffe0ec' : s.includes('soufiane') ? '#d8f3f0' : s.includes('guardian') ? '#ede0ff' : '#fff6e5';
    c.fillRect(0, 0, 48, 48);

    if (s.includes('soufiane') || s.includes('marwa')) {
      const isM = s.includes('marwa');
      c.fillStyle = isM ? '#ff7eb3' : '#2b8a88';
      c.fillRect(10, 34, 28, 14);
      c.fillStyle = isM ? '#f6ccb0' : '#f4c7a1';
      c.fillRect(14, 14, 20, 20);
      c.fillStyle = isM ? '#2a1b18' : '#3d2820';
      c.fillRect(12, 8, 24, 9);
      if (isM) {
        c.fillRect(11, 14, 4, 22);
        c.fillRect(33, 14, 4, 22);
        c.fillStyle = '#ffd166';
        c.fillRect(30, 8, 7, 5);
      } else {
        c.fillRect(14, 5, 6, 4);
        c.fillRect(24, 6, 8, 3);
      }
      c.fillStyle = '#2b213a';
      if (expr === 'happy' || expr === 'blush') {
        c.fillRect(17, 22, 5, 2);
        c.fillRect(26, 22, 5, 2);
      } else {
        c.fillRect(18, 20, 3, 4);
        c.fillRect(27, 20, 3, 4);
        c.fillStyle = '#fff';
        c.fillRect(18, 20, 1, 1);
        c.fillRect(27, 20, 1, 1);
      }
      if (expr === 'blush' || expr === 'teasing') {
        c.fillStyle = '#ff7eb3';
        c.fillRect(15, 26, 4, 2);
        c.fillRect(29, 26, 4, 2);
      }
      c.fillStyle = '#b55264';
      c.fillRect(21, 28, 6, expr === 'surprised' ? 4 : 2);
    } else if (s.includes('creature')) {
      c.fillStyle = '#a88beb';
      c.fillRect(14, 18, 20, 18);
      c.fillStyle = '#fff6e5';
      c.fillRect(18, 23, 4, 4);
      c.fillRect(26, 23, 4, 4);
      c.fillStyle = '#ffd166';
      c.fillRect(21, 12, 6, 6);
    } else if (s.includes('guardian')) {
      c.fillStyle = '#ffd166';
      c.fillRect(14, 12, 20, 24);
      c.fillStyle = '#fff6e5';
      c.fillRect(18, 18, 12, 12);
      c.fillStyle = '#ff5c8d';
      c.fillRect(21, 21, 6, 6);
    } else {
      c.fillStyle = '#ff7eb3';
      c.fillRect(16, 16, 16, 14);
      c.fillStyle = '#fff';
      c.fillRect(20, 20, 8, 6);
    }
  }
}

export function drawMiniPortrait(canvas, charId) {
  if (!canvas) return;
  const c = canvas.getContext('2d');
  c.imageSmoothingEnabled = false;
  c.clearRect(0, 0, 24, 24);
  const isM = charId === 'marwa';
  c.fillStyle = isM ? '#ffe0ec' : '#d8f3f0';
  c.fillRect(0, 0, 24, 24);
  c.fillStyle = isM ? '#ff7eb3' : '#2b8a88';
  c.fillRect(5, 17, 14, 7);
  c.fillStyle = isM ? '#f6ccb0' : '#f4c7a1';
  c.fillRect(7, 7, 10, 10);
  c.fillStyle = isM ? '#2a1b18' : '#3d2820';
  c.fillRect(6, 4, 12, 5);
  if (isM) {
    c.fillStyle = '#ffd166';
    c.fillRect(15, 4, 4, 3);
  }
  c.fillStyle = '#2b213a';
  c.fillRect(9, 11, 2, 2);
  c.fillRect(13, 11, 2, 2);
}
