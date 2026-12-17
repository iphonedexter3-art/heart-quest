import { FISH_SPECIES } from './lifesim.js';

export const BUTTERFLY_SPECIES = [
  { id: 'pink_blossom', name: 'Pastel Blossom', color: '#ff9ebb', rarity: 'Common', pts: 1 },
  { id: 'sunny_meadow', name: 'Sunny Swallowtail', color: '#ffd166', rarity: 'Common', pts: 1 },
  { id: 'moon_morpho', name: 'Moonlit Morpho', color: '#70a1ff', rarity: 'Rare', pts: 2 },
  { id: 'heart_emperor', name: 'Heartlight Emperor', color: '#a88beb', rarity: 'Legendary', pts: 3 }
];

export class MiniGameManager {
  constructor(app) {
    this.app = app;
    this.modal = document.getElementById('minigame-modal');
    this.titleEl = document.getElementById('mg-title');
    this.descEl = document.getElementById('mg-desc');
    this.areaEl = document.getElementById('mg-area');
    this.activeTimer = null;
    this.rafId = null;

    document.getElementById('btn-close-mg').addEventListener('click', () => this.close());
  }

  close() {
    if (this.activeTimer) clearInterval(this.activeTimer);
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.activeTimer = null;
    this.rafId = null;
    this.modal.classList.add('hidden');
    if (this.app.inGame) this.app.paused = false;
  }

  open(type) {
    this.app.paused = true;
    this.modal.classList.remove('hidden');
    if (type === 'fishing') this.startFishing();
    else if (type === 'flowers') this.startFlowerPicking();
    else if (type === 'hideseek') this.startHideAndSeek();
    else if (type === 'memory') this.startMemoryMatch();
    else if (type === 'butterfly') this.startButterflyChase();
    else if (type === 'snowball') this.startSnowballGame();
  }

  // 1. Fishing Mini-Game
  startFishing() {
    this.titleEl.textContent = '🎣 Moonlit Lake Fishing';
    this.descEl.textContent = 'Tap REEL when the bobber hits the golden zone!';
    this.areaEl.innerHTML = `
      <div class="mg-bar-wrap"><div id="fish-zone" class="mg-sweet-zone"></div><div id="fish-cursor" class="mg-cursor"></div></div>
      <div id="fish-status" class="mg-status">Cast your line and watch the timing bar!</div>
      <button id="btn-fish-act" class="pixel-btn primary" type="button">🎣 REEL IN!</button>
    `;
    let pos = 0;
    let dir = 1;
    const cursor = document.getElementById('fish-cursor');
    const step = () => {
      pos += dir * 1.9;
      if (pos >= 100) { pos = 100; dir = -1; }
      if (pos <= 0) { pos = 0; dir = 1; }
      cursor.style.left = `${pos}%`;
      this.rafId = requestAnimationFrame(step);
    };
    this.rafId = requestAnimationFrame(step);

    document.getElementById('btn-fish-act').addEventListener('click', () => {
      const hit = pos >= 38 && pos <= 62;
      if (hit) {
        const reg = this.app.world.currentRegion || 'heartlight_island';
        const pool = FISH_SPECIES.filter((f) => f.region === 'all' || f.region === reg);
        const fish = pool[Math.floor(Math.random() * pool.length)];
        this.app.fishJournal[fish.id] = (this.app.fishJournal[fish.id] || 0) + 1;
        this.app.audio.playHeart('golden');
        this.app.inventory.add('heart_gem', 1);
        this.app.minigameRecords.fishingBest++;
        this.app.unlockOutfit('moonlight');
        this.app.achievements.evaluate();
        this.app.saveCurrentGame();
        document.getElementById('fish-status').textContent = `Caught: ${fish.icon} ${fish.name} (${fish.rarity})!`;
      } else {
        this.app.audio.playClick();
        document.getElementById('fish-status').textContent = 'Splash! Missed the sweet spot—try again!';
      }
    });
  }

  // 2. Flower Picking Mini-Game
  startFlowerPicking() {
    this.titleEl.textContent = '🌷 Flower Picking Challenge';
    this.descEl.textContent = 'Tap glowing flowers before time runs out (15s)!';
    let score = 0;
    let timeLeft = 15;
    this.areaEl.innerHTML = `
      <div class="mg-status">Score: <strong id="fl-score">0</strong> · Time: <strong id="fl-time">15</strong>s</div>
      <div id="fl-field" class="mg-field"></div>
    `;
    const field = document.getElementById('fl-field');
    const spawnFlower = () => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mg-float-btn';
      const rare = Math.random() < 0.25;
      btn.textContent = rare ? '🌺' : '🌸';
      btn.style.left = `${8 + Math.random() * 78}%`;
      btn.style.top = `${10 + Math.random() * 72}%`;
      btn.addEventListener('click', () => {
        score += rare ? 2 : 1;
        this.app.audio.playHeart(rare ? 'golden' : 'normal');
        document.getElementById('fl-score').textContent = score;
        btn.remove();
        spawnFlower();
      });
      field.appendChild(btn);
    };
    spawnFlower();
    spawnFlower();

    this.activeTimer = setInterval(() => {
      timeLeft--;
      const tEl = document.getElementById('fl-time');
      if (tEl) tEl.textContent = timeLeft;
      if (timeLeft <= 0) {
        clearInterval(this.activeTimer);
        this.activeTimer = null;
        this.app.inventory.add('wish_flower', 1);
        this.app.minigameRecords.flowerBest = Math.max(this.app.minigameRecords.flowerBest, score);
        this.app.unlockOutfit('spring_garden');
        this.app.saveCurrentGame();
        field.innerHTML = `<div class="mg-done">Bouquet Complete! Score: ${score} (+1 Wish Flower & Spring Garden!)</div>`;
      }
    }, 1000);
  }

  // 3. Hide and Seek Mini-Game
  startHideAndSeek() {
    const hider = this.app.getCompanion().name;
    this.titleEl.textContent = '🫣 Hide & Seek';
    this.descEl.textContent = `${hider} is hiding! Check the spots to find them.`;
    const spots = ['Cherry Tree 🌸', 'Glowing Bush 🌿', 'Cozy Bench 🪑', 'Mossy Rock 🪨', 'Lantern Post 🏮', 'Flower Arch 🌷'];
    const targetIdx = Math.floor(Math.random() * spots.length);
    let tries = 0;

    this.areaEl.innerHTML = `
      <div id="hs-msg" class="mg-status">Where could ${hider} be?</div>
      <div id="hs-grid" class="mg-grid"></div>
    `;
    const grid = document.getElementById('hs-grid');
    spots.forEach((label, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pixel-btn small';
      b.textContent = label;
      b.addEventListener('click', () => {
        tries++;
        b.disabled = true;
        if (idx === targetIdx) {
          this.app.audio.playQuestComplete();
          this.app.minigameRecords.hideSeekWins++;
          this.app.inventory.add('heart_gem', 1);
          this.app.unlockOutfit('winter_together');
          this.app.saveCurrentGame();
          document.getElementById('hs-msg').textContent = `Found ${hider} in ${tries} tries! “You’re too good at this!” (+1 Heart!)`;
          grid.querySelectorAll('button').forEach((x) => (x.disabled = true));
        } else {
          this.app.audio.playClick();
          document.getElementById('hs-msg').textContent = `Just a rustle behind the ${label}... keep looking!`;
        }
      });
      grid.appendChild(b);
    });
  }

  // 4. Memory Match Mini-Game
  startMemoryMatch() {
    this.titleEl.textContent = '🃏 Island Memory Match';
    this.descEl.textContent = 'Match all 6 pairs of island symbols!';
    const symbols = ['❤️', '🌸', '🏮', '⭐', '🌷', '🐾'];
    const deck = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
    let flipped = [];
    let matched = 0;

    this.areaEl.innerHTML = `<div id="mm-status" class="mg-status">Pairs: 0/6</div><div id="mm-grid" class="mg-match-grid"></div>`;
    const grid = document.getElementById('mm-grid');

    deck.forEach((sym) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'mg-card';
      card.textContent = '?';
      card.addEventListener('click', () => {
        if (card.classList.contains('open') || flipped.length >= 2) return;
        this.app.audio.playClick();
        card.classList.add('open');
        card.textContent = sym;
        flipped.push({ card, sym });
        if (flipped.length === 2) {
          const [a, b] = flipped;
          if (a.sym === b.sym) {
            matched++;
            flipped = [];
            this.app.audio.playHeart('normal');
            document.getElementById('mm-status').textContent = `Pairs: ${matched}/6`;
            if (matched === 6) {
              this.app.audio.playQuestComplete();
              this.app.minigameRecords.memoryMatchWins++;
              this.app.unlockOutfit('winter_together');
              this.app.saveCurrentGame();
              document.getElementById('mm-status').textContent = 'All Matched! Unlocked Winter Together Set! ❄️';
            }
          } else {
            setTimeout(() => {
              a.card.classList.remove('open');
              b.card.classList.remove('open');
              a.card.textContent = '?';
              b.card.textContent = '?';
              flipped = [];
            }, 550);
          }
        }
      });
      grid.appendChild(card);
    });
  }

  // 5. Butterfly Chase Mini-Game
  startButterflyChase() {
    this.titleEl.textContent = '🦋 Butterfly Chase';
    this.descEl.textContent = 'Catch fluttering butterflies for 15 seconds!';
    let score = 0;
    let timeLeft = 15;
    this.areaEl.innerHTML = `
      <div class="mg-status">Caught: <strong id="bf-score">0</strong> · Time: <strong id="bf-time">15</strong>s</div>
      <div id="bf-field" class="mg-field"></div>
    `;
    const field = document.getElementById('bf-field');
    const spawn = () => {
      const sp = BUTTERFLY_SPECIES[Math.floor(Math.random() * BUTTERFLY_SPECIES.length)];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mg-float-btn';
      btn.textContent = '🦋';
      btn.style.filter = `drop-shadow(0 0 4px ${sp.color})`;
      btn.style.left = `${10 + Math.random() * 76}%`;
      btn.style.top = `${10 + Math.random() * 72}%`;
      btn.addEventListener('click', () => {
        score += sp.pts;
        this.app.audio.playHeart(sp.pts > 1 ? 'magical' : 'normal');
        if (!this.app.minigameRecords.butterfliesCaught.includes(sp.id)) {
          this.app.minigameRecords.butterfliesCaught.push(sp.id);
        }
        document.getElementById('bf-score').textContent = score;
        btn.remove();
        spawn();
      });
      field.appendChild(btn);
    };
    spawn();
    spawn();

    this.activeTimer = setInterval(() => {
      timeLeft--;
      const tEl = document.getElementById('bf-time');
      if (tEl) tEl.textContent = timeLeft;
      if (timeLeft <= 0) {
        clearInterval(this.activeTimer);
        this.activeTimer = null;
        this.app.minigameRecords.butterflyBest = Math.max(this.app.minigameRecords.butterflyBest, score);
        this.app.unlockOutfit('adventure_partners');
        this.app.quests.updateProgress('sq_butterflies', this.app.minigameRecords.butterfliesCaught.length);
        this.app.saveCurrentGame();
        field.innerHTML = `<div class="mg-done">Great Catch! Points: ${score} (Unique Species: ${this.app.minigameRecords.butterfliesCaught.length}/4)</div>`;
      }
    }, 1000);
  }

  // 6. Snowball Mini-Game (Frosted Village)
  startSnowballGame() {
    this.titleEl.textContent = '❄️ Cozy Snowball Toss';
    this.descEl.textContent = 'Tap snow targets before they melt (12s)!';
    let score = 0;
    let timeLeft = 12;
    this.areaEl.innerHTML = `
      <div class="mg-status">Hits: <strong id="sb-score">0</strong> · Time: <strong id="sb-time">12</strong>s</div>
      <div id="sb-field" class="mg-field" style="background:linear-gradient(180deg,#a5d8ff,#e7f5ff);"></div>
    `;
    const field = document.getElementById('sb-field');
    const spawnTarget = () => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mg-float-btn';
      btn.textContent = '☃️';
      btn.style.left = `${8 + Math.random() * 78}%`;
      btn.style.top = `${10 + Math.random() * 72}%`;
      btn.addEventListener('click', () => {
        score++;
        this.app.audio.playClick();
        document.getElementById('sb-score').textContent = score;
        btn.remove();
        spawnTarget();
      });
      field.appendChild(btn);
    };
    spawnTarget();
    spawnTarget();

    this.activeTimer = setInterval(() => {
      timeLeft--;
      const tEl = document.getElementById('sb-time');
      if (tEl) tEl.textContent = timeLeft;
      if (timeLeft <= 0) {
        clearInterval(this.activeTimer);
        this.activeTimer = null;
        this.app.inventory.add('cocoa_ing', 1);
        this.app.unlockOutfit('winter_together');
        this.app.saveCurrentGame();
        field.innerHTML = `<div class="mg-status" style="padding-top:64px;">❄️ Score: ${score}! Earned Winter Cocoa 🍫</div>`;
      }
    }, 1000);
  }
}