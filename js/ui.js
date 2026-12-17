import { ART_ASSETS, LOADING_TIPS, STAGE_ART_MAP, UI_ICONS } from './art_assets.js';
import { QUEST_DEFS } from './quests.js';
import { STAGE_DEFS } from './stages.js';
import { drawMiniPortrait } from './dialogue.js';
import { MEMORY_PAGES, drawMemoryIllustration } from './memories.js';
import { OUTFIT_SETS, CUSTOM_OPTIONS } from './customization.js';
import { FURNITURE_CATALOG } from './home.js';
import { PET_COSMETICS } from './pet.js';
import { REGION_DEFS, getRegionDef, CONSTELLATION_PUZZLES } from './regions.js';
import { RECIPES, GARDEN_SEEDS, FISH_SPECIES, FESTIVAL_EVENTS } from './lifesim.js';
import { ACHIEVEMENT_DEFS } from './achievements.js';
import { ITEM_CATALOG } from './inventory.js';

export class UIManager {
  constructor(app) {
    this.app = app;
    this.portraitDismissed = false;
    this.confirmCallback = null;
    this.journalTab = 'main';
    this.achTab = 'ach';
    this.memoryIndex = 0;
    this.customTab = 'soufiane';
    this.homeCat = 'All';
    this.wmapZoom = 1.0;
    this.selectedRegionId = 'heartlight_island';
    this.invCat = 'All';
    this.selectedInvId = null;
    this.custFacing = 's';

    this.els = {
      mainMenu: document.getElementById('main-menu'),
      chapterScreen: document.getElementById('chapter-screen'),
      gameScreen: document.getElementById('game-screen'),
      endingScreen: document.getElementById('ending-screen'),
      portraitOverlay: document.getElementById('portrait-overlay'),
      transitionOverlay: document.getElementById('transition-overlay'),
      stageBanner: document.getElementById('stage-banner'),
      stageBannerChap: document.getElementById('stage-banner-chap'),
      stageBannerTitle: document.getElementById('stage-banner-title'),
      stageBannerSub: document.getElementById('stage-banner-sub'),
      heartCount: document.getElementById('heart-count'),
      activeCharName: document.getElementById('active-char-name'),
      activeCharDot: document.getElementById('active-char-dot'),
      hudLocation: document.getElementById('hud-location'),
      hudWorldTime: document.getElementById('hud-world-time'),
      hudQuestTitle: document.getElementById('hud-quest-title'),
      hudQuestProg: document.getElementById('hud-quest-progress'),
      hudTop: document.querySelector('.hud-top'),
      homeEditBar: document.getElementById('home-edit-bar'),
      devBadge: document.getElementById('dev-badge'),
      toastContainer: document.getElementById('toast-container'),
      emotePicker: document.getElementById('emote-picker'),
      pauseModal: document.getElementById('pause-modal'),
      memoriesModal: document.getElementById('memories-modal'),
      customModal: document.getElementById('custom-modal'),
      homeModal: document.getElementById('home-modal'),
      petModal: document.getElementById('pet-modal'),
      mgHubModal: document.getElementById('minigames-hub-modal'),
      charModal: document.getElementById('char-modal'),
      questModal: document.getElementById('quest-modal'),
      questList: document.getElementById('quest-list'),
      inventoryModal: document.getElementById('inventory-modal'),
      inventoryGrid: document.getElementById('inventory-grid'),
      worldMapModal: document.getElementById('world-map-modal'),
      cookingModal: document.getElementById('cooking-modal'),
      gardeningModal: document.getElementById('gardening-modal'),
      dailyModal: document.getElementById('daily-modal'),
      eventsModal: document.getElementById('events-modal'),
      achievementsModal: document.getElementById('achievements-modal'),
      snowmanModal: document.getElementById('snowman-modal'),
      constellationModal: document.getElementById('constellation-modal'),
      postgameModal: document.getElementById('postgame-modal'),
      photoAlbumModal: document.getElementById('photo-album-modal'),
      settingsModal: document.getElementById('settings-modal'),
      creditsModal: document.getElementById('credits-modal'),
      devPanel: document.getElementById('dev-panel'),
      saveViewerModal: document.getElementById('save-viewer-modal'),
      confirmModal: document.getElementById('confirm-modal'),
      confirmTitle: document.getElementById('confirm-title'),
      confirmMsg: document.getElementById('confirm-msg'),
      btnMute: document.getElementById('btn-mute')
    };

    drawMiniPortrait(document.getElementById('hud-port-soufiane'), 'soufiane');
    drawMiniPortrait(document.getElementById('hud-port-marwa'), 'marwa');
    this.bindOrientationCheck();
    this.bindJournalTabs();
    this.bindAchTabs();
    this.applyReferenceIcons();
    this.bindMemoriesNav();
    this.bindCustomizationUI();
    this.bindInventoryTabs();
    this.bindMemoryFavorite();
  }

  bindOrientationCheck() {
    const check = () => {
      const inGame = !this.els.gameScreen.classList.contains('hidden');
      const isPortrait = window.innerHeight > window.innerWidth && window.innerWidth < 768;
      if (inGame && isPortrait && !this.portraitDismissed) {
        this.els.portraitOverlay.classList.remove('hidden');
      } else {
        this.els.portraitOverlay.classList.add('hidden');
      }
    };
    window.addEventListener('resize', check);
    window.addEventListener('orientationchange', check);
    this.checkOrientation = check;

    document.getElementById('btn-portrait-dismiss').addEventListener('click', () => {
      this.portraitDismissed = true;
      this.els.portraitOverlay.classList.add('hidden');
    });
  }

  bindJournalTabs() {
    document.querySelectorAll('#quest-modal .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#quest-modal .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.journalTab = btn.dataset.jtab;
        this.renderQuestJournal();
      });
    });
  }

  bindAchTabs() {
    document.querySelectorAll('#achievements-modal .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#achievements-modal .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.achTab = btn.dataset.atab;
        this.renderAchievementsTab();
      });
    });
  }

  applyReferenceIcons() {
    document.querySelectorAll('[data-ui-icon]').forEach((el) => {
      const key = el.dataset.uiIcon;
      if (UI_ICONS[key]) {
        el.innerHTML = UI_ICONS[key];
      }
    });
  }

  bindMemoriesNav() {
    const turn = (delta) => {
      const pageEl = document.getElementById('scrapbook-page');
      pageEl.classList.add('turning');
      this.app.audio.playClick();
      setTimeout(() => {
        this.memoryIndex = (this.memoryIndex + delta + MEMORY_PAGES.length) % MEMORY_PAGES.length;
        this.renderMemoryPage();
        pageEl.classList.remove('turning');
      }, 150);
    };
    document.getElementById('btn-mem-prev').addEventListener('click', () => turn(-1));
    document.getElementById('btn-mem-next').addEventListener('click', () => turn(1));
  }

  bindCustomizationUI() {
    const setTab = (tab) => {
      this.customTab = tab;
      document.getElementById('btn-cust-soufiane').classList.toggle('active', tab === 'soufiane');
      document.getElementById('btn-cust-marwa').classList.toggle('active', tab === 'marwa');
      document.getElementById('btn-cust-sets').classList.toggle('active', tab === 'sets');
      this.renderCustomization();
    };
    document.getElementById('btn-cust-soufiane').addEventListener('click', () => setTab('soufiane'));
    document.getElementById('btn-cust-marwa').addEventListener('click', () => setTab('marwa'));
    document.getElementById('btn-cust-sets').addEventListener('click', () => setTab('sets'));
    const rotateBy = (delta) => {
      const dirs = ['s', 'w', 'n', 'e'];
      const idx = dirs.indexOf(this.custFacing || 's');
      this.custFacing = dirs[(idx + delta + dirs.length) % dirs.length];
      this.app.audio.playClick();
      this.renderCustomization();
    };
    const flipBtn = document.getElementById('btn-cust-flip');
    if (flipBtn) flipBtn.addEventListener('click', () => rotateBy(1));
    const rotL = document.getElementById('btn-cust-rot-l');
    if (rotL) rotL.addEventListener('click', () => rotateBy(-1));
    const rotR = document.getElementById('btn-cust-rot-r');
    if (rotR) rotR.addEventListener('click', () => rotateBy(1));
    const saveBtn = document.getElementById('btn-cust-save');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        this.app.saveCurrentGame();
        this.app.audio.playHeart();
        this.toast('Look saved! ✨');
        this.showModal(this.els.customModal, false);
        this.app.paused = false;
      });
    }
    const cancelBtn = document.getElementById('btn-cust-cancel');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        this.showModal(this.els.customModal, false);
        this.app.paused = false;
      });
    }
    document.getElementById('btn-cust-reset').addEventListener('click', () => {
      this.app.resetCustomization();
      this.renderCustomization();
      this.toast('Looks reset to classic style! ✨');
    });
  }

  bindInventoryTabs() {
    const bar = document.getElementById('inv-cat-tabs');
    if (!bar) return;
    bar.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.app.audio.playClick();
        this.invCat = btn.dataset.icat || 'All';
        bar.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
        this.renderInventory();
      });
    });
  }

  bindMemoryFavorite() {
    const favBtn = document.getElementById('btn-mem-fav');
    if (!favBtn) return;
    favBtn.addEventListener('click', () => {
      const page = MEMORY_PAGES[this.memoryIndex];
      if (!page || !this.app.memories.has(page.id)) return;
      if (this.app.favoriteMemories.has(page.id)) {
        this.app.favoriteMemories.delete(page.id);
        this.toast('Removed from Favorites');
      } else {
        this.app.favoriteMemories.add(page.id);
        this.toast('Marked as Favorite Memory ❤️');
      }
      this.app.saveCurrentGame();
      this.renderMemoryPage();
    });
  }

  showLoadingScreen(title, locKey = 'heartlight_island', durationMs = 700) {
    const ls = document.getElementById('loading-screen');
    if (!ls || document.body.classList.contains('ui-v50')) return;
    const bg = document.getElementById('loading-bg-img');
    const tit = document.getElementById('loading-title');
    const tip = document.getElementById('loading-tip');
    if (bg) bg.src = ART_ASSETS.locations[locKey] || ART_ASSETS.backgrounds.mainMenu;
    if (tit) tit.textContent = title || 'Heartlight Island';
    if (tip) tip.textContent = `“${LOADING_TIPS[Math.floor(Math.random() * LOADING_TIPS.length)]}”`;
    ls.classList.remove('hidden');
    clearTimeout(this._loadTimer);
    this._loadTimer = setTimeout(() => ls.classList.add('hidden'), durationMs);
  }

  setContextPrompt(label = null) {
    const el = document.getElementById('context-prompt');
    const txt = document.getElementById('context-prompt-text');
    if (!el || !txt) return;
    if (!label) {
      el.classList.add('hidden');
      return;
    }
    txt.textContent = label;
    el.classList.remove('hidden');
  }

  showScreen(name) {
    ['mainMenu', 'chapterScreen', 'gameScreen', 'endingScreen'].forEach((k) => {
      const target =
        (k === 'mainMenu' && name === 'menu') ||
        (k === 'chapterScreen' && name === 'chapters') ||
        (k === 'gameScreen' && name === 'game') ||
        (k === 'endingScreen' && name === 'ending');
      this.els[k].classList.toggle('hidden', !target);
      this.els[k].classList.toggle('active', target);
    });
    this.checkOrientation();
  }

  async fadeTransition(midAction) {
    const ov = this.els.transitionOverlay;
    ov.classList.remove('hidden');
    requestAnimationFrame(() => ov.classList.add('visible'));
    await new Promise((r) => setTimeout(r, 380));
    if (midAction) midAction();
    await new Promise((r) => setTimeout(r, 120));
    ov.classList.remove('visible');
    setTimeout(() => ov.classList.add('hidden'), 380);
  }

  showStageBanner(stageDef, customTitle, customSub) {
    this.els.stageBannerChap.textContent = customTitle ? 'THE WORLD BEYOND' : `CHAPTER 1 · STAGE ${stageDef.num}`;
    this.els.stageBannerTitle.textContent = customTitle || `${stageDef.icon} ${stageDef.title}`;
    this.els.stageBannerSub.textContent = customSub || stageDef.subtitle;
    this.els.stageBanner.classList.remove('hidden');
    setTimeout(() => this.els.stageBanner.classList.add('hidden'), 2600);
  }

  showModal(modalEl, show = true) {
    if (modalEl) modalEl.classList.toggle('hidden', !show);
  }

  closeAllModals() {
    [
      this.els.pauseModal,
      this.els.memoriesModal,
      this.els.customModal,
      this.els.homeModal,
      this.els.petModal,
      this.els.mgHubModal,
      this.els.charModal,
      this.els.questModal,
      this.els.inventoryModal,
      this.els.worldMapModal,
      this.els.cookingModal,
      this.els.gardeningModal,
      this.els.dailyModal,
      this.els.eventsModal,
      this.els.achievementsModal,
      this.els.snowmanModal,
      this.els.constellationModal,
      this.els.postgameModal,
      this.els.photoAlbumModal,
      this.els.settingsModal,
      this.els.creditsModal,
      this.els.devPanel,
      this.els.saveViewerModal,
      this.els.confirmModal
    ].forEach((m) => m && m.classList.add('hidden'));
  }

  toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    this.els.toastContainer.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  confirm(title, msg, onYes) {
    this.els.confirmTitle.textContent = title;
    this.els.confirmMsg.textContent = msg;
    this.confirmCallback = onYes;
    this.showModal(this.els.confirmModal, true);
  }

  // --- WORLD MAP & FAST TRAVEL ---
  openWorldMap() {
    this.app.paused = true;
    this.closeAllModals();
    this.renderWorldMap();
    this.showModal(this.els.worldMapModal, true);
  }

  renderWorldMap() {
    const pinsRoot = document.getElementById('world-map-pins');
    const pinLayer = document.getElementById('world-map-pin-layer') || pinsRoot;
    const bgImg = document.getElementById('world-map-bg-img');
    const journalBar = document.getElementById('world-map-journal-bar');

    if (bgImg && typeof WORLD_ATLAS_HQ_SRC === 'string' && !bgImg.src) {
      bgImg.src = WORLD_ATLAS_HQ_SRC;
    }

    if (pinsRoot) {
      pinsRoot.style.transform = `scale(${this.wmapZoom})`;
    }
    pinLayer.innerHTML = '';

    const currentRegId = this.app.world.currentRegion || 'heartlight_island';
    const unlockedCount = REGION_DEFS.filter((r) => this.app.discoveredRegions.has(r.id) || this.app.settings.devMode).length;
    const totalMysteries = REGION_DEFS.filter((r) => r.mystery).length;
    const solvedCount = REGION_DEFS.filter((r) => r.mystery && this.app.regionMysteriesSolved.has(r.id)).length;
    const memCount = (this.app.memories && this.app.memories.size) ? this.app.memories.size : 0;

    if (journalBar) {
      journalBar.innerHTML = `
        <span class="wmap-stat-pill">🧭 ${unlockedCount}/${REGION_DEFS.length} Regions</span>
        <span class="wmap-stat-pill">⭐ ${solvedCount}/${totalMysteries} Stars</span>
        <span class="wmap-stat-pill">💌 ${memCount} Memories</span>
      `;
    }

    REGION_DEFS.forEach((reg) => {
      const unlocked = this.app.discoveredRegions.has(reg.id) || this.app.settings.devMode;
      const isCurrent = currentRegId === reg.id;
      const isSolved = reg.mystery && this.app.regionMysteriesSolved.has(reg.id);
      const isSelected = this.selectedRegionId === reg.id;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wmap-pin wmap-atlas-pin'
        + (isSelected ? ' active' : '')
        + (!unlocked ? ' locked' : '')
        + (isCurrent ? ' current' : '')
        + (isSolved ? ' solved' : '');
      btn.style.left = `${reg.mapPos.x}%`;
      btn.style.top = `${reg.mapPos.y}%`;

      let badge = '';
      if (!unlocked) badge = '<span class="wmap-pin-badge locked">🔒</span>';
      else if (isCurrent) badge = '<span class="wmap-pin-badge current">HERE</span>';
      else if (isSolved) badge = '<span class="wmap-pin-badge solved">★</span>';

      btn.innerHTML = `
        <span class="wmap-pin-dot">${unlocked ? reg.icon : '☁️'}</span>
        <span class="wmap-pin-label">${unlocked ? reg.name.replace(/^The\s+/i, '') : '???'}</span>
        ${badge}
      `;
      btn.addEventListener('click', () => {
        this.selectedRegionId = reg.id;
        this.renderWorldMap();
      });
      pinLayer.appendChild(btn);
    });

    const sel = getRegionDef(this.selectedRegionId);
    const unlocked = this.app.discoveredRegions.has(sel.id) || this.app.settings.devMode;
    const isCurrent = currentRegId === sel.id;
    const solved = sel.mystery && this.app.regionMysteriesSolved.has(sel.id);
    const info = document.getElementById('world-map-info');
    const thumbSrc = (ART_ASSETS && ART_ASSETS.locations && ART_ASSETS.locations[sel.id]) || (ART_ASSETS && ART_ASSETS.locations && ART_ASSETS.locations.heartlight_island) || '';

    let statusPill = '<span class="wmap-status-tag unlocked">UNLOCKED</span>';
    if (!unlocked) statusPill = '<span class="wmap-status-tag locked">LOCKED</span>';
    else if (isCurrent) statusPill = '<span class="wmap-status-tag current">CURRENT</span>';
    else if (solved) statusPill = '<span class="wmap-status-tag solved">SOLVED</span>';

    info.className = 'wmap-info-card wmap-journal-panel';
    info.innerHTML = `
      ${thumbSrc ? `<img class="wmap-thumb" src="${thumbSrc}" alt="${sel.name}" style="${unlocked ? '' : 'filter:grayscale(1) brightness(0.45) blur(2px);'}" />` : ''}
      <div class="wmap-journal-body">
        <div class="wmap-journal-title-row">
          <span class="wmap-journal-title">${sel.icon} ${unlocked ? sel.name : 'Undiscovered Region'}</span>
          ${statusPill}
        </div>
        <p class="wmap-journal-desc">${unlocked ? sel.desc : `Unlock condition: ${sel.unlockHint}`}</p>
        ${sel.mystery && unlocked
          ? `<div class="wmap-journal-mystery">
              <span><strong>${sel.mystery.title}</strong> · ${solved ? '✅ Star Recovered' : sel.mystery.clue}</span>
            </div>`
          : (!unlocked ? `<div class="wmap-journal-mystery locked"><span>🔒 ${sel.unlockHint}</span></div>` : `<div class="wmap-journal-mystery"><span>🏡 Central Hub · Stages 1–5 &amp; Our Little Home</span></div>`)}
      </div>
      <div class="wmap-travel-col">
        ${unlocked
          ? `<button id="btn-wmap-travel" class="pixel-btn primary wmap-travel-btn" type="button">${isCurrent ? '📍 STAY HERE' : '✨ FAST TRAVEL'}</button><span class="wmap-travel-note">${isCurrent ? 'Current location' : 'Free Travel'}</span>`
          : `<span class="wmap-lock-note">🔒 Locked</span>`}
      </div>
    `;
    if (unlocked) {
      document.getElementById('btn-wmap-travel').addEventListener('click', () => {
        this.showModal(this.els.worldMapModal, false);
        if (sel.id === 'heartlight_island') {
          this.app.startCampaignStage(this.app.world.currentStage || 1, false);
        } else {
          this.app.travelToRegion(sel.id);
        }
      });
    }
  }

  // --- COOKING ---
  openCookingModal() {
    this.app.paused = true;
    this.closeAllModals();
    const list = document.getElementById('cooking-list');
    list.innerHTML = '';
    RECIPES.forEach((rec) => {
      const can = this.app.lifeSim.canCook(rec);
      const reqStr = Object.entries(rec.ingredients)
        .map(([id, q]) => `${ITEM_CATALOG[id]?.icon || ''}${ITEM_CATALOG[id]?.name || id} (${this.app.inventory.items[id] || 0}/${q})`)
        .join(' · ');
      const cookedQty = this.app.inventory.items[rec.id] || 0;
      const item = document.createElement('div');
      item.className = 'quest-item';
      item.innerHTML = `
        <div class="quest-item-head">
          <span>${rec.icon} ${rec.name} (Owned: ${cookedQty})</span>
          <div style="display:flex;gap:4px;">
            <button class="pixel-btn small ${can ? 'primary' : 'secondary'}" data-act="cook" ${can ? '' : 'disabled'} type="button">🍳 Cook</button>
            ${cookedQty > 0 ? `<button class="pixel-btn small accent" data-act="share" type="button">💞 Share</button>` : ''}
          </div>
        </div>
        <p>${rec.desc}</p>
        <div class="quest-meta"><span>Needs: ${reqStr}</span></div>
      `;
      item.querySelector('[data-act="cook"]').addEventListener('click', () => {
        if (this.app.lifeSim.cook(rec.id)) {
          this.toast(`Cooked ${rec.name}! ${rec.icon}`);
          this.openCookingModal();
        }
      });
      const shareBtn = item.querySelector('[data-act="share"]');
      if (shareBtn) {
        shareBtn.addEventListener('click', () => {
          this.app.inventory.remove(rec.id, 1);
          this.app.particles.spawnBurst(this.app.soufiane.x + 8, this.app.soufiane.y, 'heart', 8);
          this.app.audio.playHeart('golden');
          this.app.saveCurrentGame();
          this.toast(`Soufiane & Marwa shared ${rec.name}! ❤️`);
          this.openCookingModal();
        });
      }
      list.appendChild(item);
    });
    this.showModal(this.els.cookingModal, true);
  }

  // --- GARDENING ---
  openGardeningModal() {
    this.app.paused = true;
    this.closeAllModals();
    const sel = document.getElementById('garden-seed-select');
    sel.innerHTML = '';
    GARDEN_SEEDS.forEach((s) => {
      const qty = this.app.inventory.items[s.id] || 0;
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = `${s.icon} ${s.name} (×${qty})`;
      sel.appendChild(opt);
    });

    const grid = document.getElementById('garden-grid');
    grid.innerHTML = '';
    this.app.gardenPlots.forEach((plot) => {
      const seedDef = GARDEN_SEEDS.find((s) => s.id === plot.seedId);
      const card = document.createElement('div');
      card.className = 'inv-item clickable';
      let label = 'Empty Soil';
      let icon = '🟫';
      let act = 'Plant';
      if (plot.seedId) {
        if (plot.stage >= 3) {
          icon = seedDef ? seedDef.icon : '🌸';
          label = 'Ready to Harvest!';
          act = 'Harvest';
        } else {
          icon = plot.stage === 0 ? '🌱' : '🌿';
          label = plot.watered ? `Growing (${plot.stage}/3)` : `Needs Water (${plot.stage}/3)`;
          act = plot.watered ? 'Growing...' : 'Water 💧';
        }
      }
      card.innerHTML = `<div class="inv-icon">${icon}</div><div class="inv-name">Plot ${plot.slot + 1}</div><div class="inv-qty">${label}</div>`;
      card.addEventListener('click', () => {
        if (!plot.seedId) {
          const chosen = sel.value;
          if (!this.app.inventory.has(chosen)) {
            this.toast('No seeds of that type in your bag! 🌱');
            return;
          }
          this.app.inventory.remove(chosen, 1);
          plot.seedId = chosen;
          plot.stage = 0;
          plot.watered = false;
          plot.progress = 0;
          this.app.audio.playClick();
          this.app.saveCurrentGame();
          this.openGardeningModal();
        } else if (plot.stage >= 3) {
          this.app.inventory.add(seedDef ? seedDef.flowerId : 'wish_flower', 1);
          plot.seedId = null;
          plot.stage = 0;
          plot.watered = false;
          this.app.audio.playHeart('golden');
          this.app.achievements.evaluate();
          this.app.saveCurrentGame();
          this.toast(`Harvested ${seedDef ? seedDef.icon : '🌸'}!`);
          this.openGardeningModal();
        } else if (!plot.watered) {
          plot.watered = true;
          this.app.dailyTasks.watered = true;
          this.app.audio.playGardenWater();
          this.app.saveCurrentGame();
          this.openGardeningModal();
        }
      });
      grid.appendChild(card);
    });
    this.showModal(this.els.gardeningModal, true);
  }

  // --- DAILY ACTIVITIES ---
  openDailyModal() {
    this.app.paused = true;
    this.closeAllModals();
    const d = this.app.dailyTasks;
    const list = document.getElementById('daily-list');
    const tasks = [
      { key: 'watered', label: '💧 Water the Home Garden', done: d.watered },
      { key: 'fedPet', label: `🍓 Feed ${this.app.petData.name}`, done: d.fedPet },
      { key: 'cooked', label: '🍳 Cook a Cozy Meal', done: d.cooked },
      { key: 'mailbox', label: '📬 Check the Home Mailbox', done: d.mailbox }
    ];
    list.innerHTML = '';
    tasks.forEach((t) => {
      const row = document.createElement('div');
      row.className = 'quest-item' + (t.done ? ' done' : '');
      row.innerHTML = `<div class="quest-item-head"><span>${t.label}</span><span>${t.done ? '✅ Done' : 'Optional'}</span></div>`;
      if (t.key === 'mailbox' && !t.done) {
        row.innerHTML += `<button class="pixel-btn small primary" type="button">Read Today's Note</button>`;
        row.querySelector('button').addEventListener('click', () => {
          d.mailbox = true;
          this.app.inventory.add('berry_ing', 1);
          this.app.inventory.add('seed_wish', 1);
          this.app.audio.playHeart('normal');
          this.app.saveCurrentGame();
          this.toast('📬 Found a sweet note, Meadow Berries & a Seed!');
          this.openDailyModal();
        });
      }
      list.appendChild(row);
    });
    this.showModal(this.els.dailyModal, true);
  }

  // --- FESTIVALS & EVENTS ---
  openEventsModal() {
    this.app.paused = true;
    this.closeAllModals();
    const list = document.getElementById('events-list');
    list.innerHTML = '';
    FESTIVAL_EVENTS.forEach((ev) => {
      const active = this.app.activeEvent === ev.id;
      const card = document.createElement('div');
      card.className = 'quest-item' + (active ? ' done' : '');
      card.innerHTML = `
        <div class="quest-item-head">
          <span>${ev.icon} ${ev.name} (${ev.location})</span>
          <button class="pixel-btn small ${active ? 'secondary' : 'primary'}" type="button">${active ? 'Active' : 'Celebrate'}</button>
        </div>
        <p>${ev.desc}</p>
      `;
      card.querySelector('button').addEventListener('click', () => {
        this.app.lifeSim.activateEvent(ev.id);
        this.openEventsModal();
      });
      list.appendChild(card);
    });
    this.showModal(this.els.eventsModal, true);
  }

  // --- ACHIEVEMENTS, FISH JOURNAL & COLLECTION ---
  openAchievementsModal() {
    this.app.paused = true;
    this.closeAllModals();
    this.app.achievements.evaluate();
    this.renderAchievementsTab();
    this.showModal(this.els.achievementsModal, true);
  }

  renderAchievementsTab() {
    const list = document.getElementById('ach-list');
    list.innerHTML = '';
    if (this.achTab === 'ach') {
      ACHIEVEMENT_DEFS.forEach((a) => {
        const done = this.app.achievements.unlocked.has(a.id);
        const div = document.createElement('div');
        div.className = 'quest-item' + (done ? ' done' : '');
        div.innerHTML = `
          <div class="quest-item-head">
            <span>${done ? a.icon : '🔒'} ${a.title}</span>
            <span>${done ? '✅ Unlocked' : 'Locked'}</span>
          </div>
          <p>${a.desc}</p>
          <div class="quest-meta"><span>Reward: ${a.reward}</span></div>
        `;
        list.appendChild(div);
      });
    } else if (this.achTab === 'fish') {
      FISH_SPECIES.forEach((f) => {
        const count = this.app.fishJournal[f.id] || 0;
        const div = document.createElement('div');
        div.className = 'quest-item' + (count > 0 ? ' done' : '');
        div.innerHTML = `
          <div class="quest-item-head">
            <span>${count > 0 ? f.icon : '❓'} ${count > 0 ? f.name : 'Undiscovered Fish'}</span>
            <span>${count > 0 ? `Caught ×${count} · ${f.rarity}` : f.rarity}</span>
          </div>
        `;
        list.appendChild(div);
      });
    } else {
      Object.values(ITEM_CATALOG).forEach((it) => {
        const qty = this.app.inventory.items[it.id] || 0;
        const div = document.createElement('div');
        div.className = 'quest-item' + (qty > 0 ? ' done' : '');
        div.innerHTML = `
          <div class="quest-item-head">
            <span>${it.icon} ${it.name}</span>
            <span>${it.category} · ${it.rarity || 'Common'} (${qty})</span>
          </div>
          <p>${it.desc}</p>
        `;
        list.appendChild(div);
      });
    }
  }

  // --- SNOWMAN & CONSTELLATIONS & POSTGAME ---
  openSnowmanModal() {
    this.app.paused = true;
    document.getElementById('snow-hat').value = this.app.snowmanConfig.hat || 'tophat';
    document.getElementById('snow-scarf').value = this.app.snowmanConfig.scarf || '#ff5c8d';
    this.showModal(this.els.snowmanModal, true);
  }

  openConstellationModal() {
    this.app.paused = true;
    const sky = document.getElementById('const-sky');
    sky.innerHTML = '';
    const puzzle = CONSTELLATION_PUZZLES[this.app.constellationsSolved.size % CONSTELLATION_PUZZLES.length];
    document.getElementById('const-desc').textContent = `${puzzle.name}: ${puzzle.desc}`;
    let step = 1;
    puzzle.stars.forEach((st) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'const-star';
      btn.style.left = `${st.x}%`;
      btn.style.top = `${st.y}%`;
      btn.textContent = st.label;
      btn.addEventListener('click', () => {
        if (st.id === step) {
          btn.classList.add('lit');
          this.app.audio.playHeart('normal');
          step++;
          if (step > puzzle.stars.length) {
            this.app.constellationsSolved.add(puzzle.id);
            this.app.solveRegionMystery('starfall_highlands');
            this.app.achievements.evaluate();
            this.app.saveCurrentGame();
            this.showModal(this.els.constellationModal, false);
            this.app.paused = false;
          }
        } else {
          this.app.audio.playClick();
          this.toast('Trace stars 1 → 2 → 3 → 4 in order! ✨');
        }
      });
      sky.appendChild(btn);
    });
    this.showModal(this.els.constellationModal, true);
  }

  openPostgameModal() {
    this.app.paused = true;
    this.app.audio.playMemoryUnlock();
    this.showModal(this.els.postgameModal, true);
  }

  // --- MEMORIES ALBUM ("OUR LITTLE MEMORIES ❤️") ---
  openMemoriesAlbum() {
    this.app.paused = true;
    this.closeAllModals();
    this.renderMemoryPage();
    this.showModal(this.els.memoriesModal, true);
  }

  renderMemoryPage() {
    const page = MEMORY_PAGES[this.memoryIndex];
    const unlocked = this.app.memories.has(page.id);
    const dateStr = this.app.memoryDates[page.id] || (unlocked ? `Adventure #${page.stage}` : 'Undiscovered');

    const pad = (n) => String(n).padStart(2, '0');
    document.getElementById('mem-page-num').textContent = `Memory #${pad(this.memoryIndex + 1)}`;
    const indEl = document.getElementById('mem-page-indicator');
    if (indEl) indEl.textContent = `Page ${pad(this.memoryIndex + 1)} / ${pad(MEMORY_PAGES.length)}`;
    document.getElementById('mem-page-sticker').textContent = unlocked ? page.sticker : '🔒';
    document.getElementById('mem-page-date').textContent = dateStr;
    document.getElementById('mem-page-title').textContent = unlocked ? `✨ ${page.title} ✨` : `✨ Memory ${page.stage} — Locked ✨`;
    document.getElementById('mem-page-narrative').textContent = unlocked
      ? page.narrative
      : `Complete Stage ${page.stage} in Chapter 1 to unlock this memory page together.`;
    document.getElementById('mem-page-quote').textContent = unlocked ? page.quote : '“A quiet silhouette waiting to be remembered...”';
    document.getElementById('mem-page-item').textContent = unlocked ? page.item : '???';

    const artImg = document.getElementById('mem-art-img');
    const artCan = document.getElementById('mem-art-canvas');
    if (artImg && !document.body.classList.contains('ui-v50')) {
      artImg.src = STAGE_ART_MAP[page.stage] || ART_ASSETS.locations.heartlight_island;
      artImg.classList.toggle('locked-blur', !unlocked);
      artImg.classList.remove('hidden');
      if (artCan) artCan.classList.add('hidden');
    } else {
      if (artImg) artImg.classList.add('hidden');
      if (artCan) artCan.classList.remove('hidden');
      drawMemoryIllustration(artCan, page, unlocked);
    }
    const favBtn = document.getElementById('btn-mem-fav');
    if (favBtn) {
      const isFav = this.app.favoriteMemories.has(page.id);
      favBtn.disabled = !unlocked;
      favBtn.textContent = isFav ? '❤️ Favorited' : '🤍 Favorite';
    }

    const dots = document.getElementById('mem-dots');
    dots.innerHTML = '';
    MEMORY_PAGES.forEach((p, idx) => {
      const d = document.createElement('span');
      d.className = 'mem-dot' + (idx === this.memoryIndex ? ' active' : '');
      dots.appendChild(d);
    });
  }

  // --- CHARACTER CUSTOMIZATION ---
  openCustomization() {
    this.app.paused = true;
    this.closeAllModals();
    this.renderCustomization();
    this.showModal(this.els.customModal, true);
  }

  renderCustomization() {
    const targetId = this.customTab === 'marwa' ? 'marwa' : 'soufiane';
    const previewCanvas = document.getElementById('custom-preview-canvas');
    const pctx = previewCanvas.getContext('2d');
    pctx.imageSmoothingEnabled = false;
    pctx.clearRect(0, 0, 64, 64);
    pctx.save();
    pctx.scale(2.5, 2.5);
    this.app.sprites.drawCharacter(pctx, { id: targetId, x: 4, y: 3, dir: this.custFacing || 's', animState: 'idle', animTimer: 0 }, 0, 0, 0);
    pctx.restore();
    document.getElementById('custom-preview-label').textContent =
      this.customTab === 'sets' ? 'Couple Preview' : targetId === 'soufiane' ? 'Soufiane' : 'Marwa';

    const panel = document.getElementById('custom-options-panel');
    panel.innerHTML = '';

    if (this.customTab === 'sets') {
      const grp = document.createElement('div');
      grp.innerHTML = `<div class="cust-group-title">Matching Couple Outfits</div>`;
      const row = document.createElement('div');
      row.className = 'quest-list';
      OUTFIT_SETS.forEach((set) => {
        const unlocked = this.app.unlockedOutfits.has(set.id) || this.app.settings.devMode;
        const item = document.createElement('div');
        item.className = 'quest-item' + (this.app.customization.soufiane.outfitSet === set.id ? ' done' : '');
        item.innerHTML = `
          <div class="quest-item-head">
            <span>${unlocked ? '✨' : '🔒'} ${set.name}</span>
            <button class="pixel-btn small ${unlocked ? 'primary' : 'secondary'}" ${unlocked ? '' : 'disabled'}>
              ${unlocked ? 'Equip Set' : 'Locked'}
            </button>
          </div>
          <p>${set.unlockHint}</p>
        `;
        if (unlocked) {
          item.querySelector('button').addEventListener('click', () => {
            this.app.equipOutfitSet(set.id);
            this.renderCustomization();
            this.toast(`Equipped ${set.name}! ✨`);
          });
        }
        row.appendChild(item);
      });
      grp.appendChild(row);
      panel.appendChild(grp);
      return;
    }

    const curr = this.app.customization[targetId];
    const addChips = (title, key, list, isColor = false) => {
      const wrap = document.createElement('div');
      wrap.className = 'cust-row';
      wrap.innerHTML = `<div class="cust-group-title">${title}</div>`;
      const row = document.createElement('div');
      row.className = 'cust-chip-row';
      list.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        if (isColor) {
          btn.className = 'cust-swatch' + (curr[key] === opt.id ? ' active' : '');
          btn.style.background = opt.id;
          btn.title = opt.label;
        } else {
          btn.className = 'cust-chip' + (curr[key] === opt.id ? ' active' : '');
          btn.textContent = opt.label;
        }
        btn.addEventListener('click', () => {
          curr[key] = opt.id;
          curr.outfitSet = 'custom';
          this.app.sprites.setCustomization(this.app.customization);
          this.app.saveCurrentGame();
          this.renderCustomization();
        });
        row.appendChild(btn);
      });
      wrap.appendChild(row);
      panel.appendChild(wrap);
    };

    addChips('Hairstyle', 'hairStyle', CUSTOM_OPTIONS.hairStyle);
    addChips('Hair Color', 'hairColor', CUSTOM_OPTIONS.hairColor, true);
    addChips('Top Color', 'topColor', CUSTOM_OPTIONS.topColor, true);
    addChips('Trousers', 'pantsColor', CUSTOM_OPTIONS.pantsColor, true);
    addChips('Shoes', 'shoeColor', CUSTOM_OPTIONS.shoeColor, true);
    addChips('Accessory', 'accessory', CUSTOM_OPTIONS.accessory);
    addChips('Hat', 'hat', CUSTOM_OPTIONS.hat);
  }

  // --- OUR LITTLE HOME EDITOR ---
  openHomeEditor() {
    this.app.paused = true;
    this.closeAllModals();
    this.renderHomeEditor();
    this.showModal(this.els.homeModal, true);
  }

  renderHomeEditor() {
    const cats = ['All', 'Beds', 'Sofas', 'Tables', 'Chairs', 'Lamps', 'Rugs', 'Plants', 'Storage', 'Wall', 'Special'];
    const tabs = document.getElementById('home-cat-tabs');
    tabs.innerHTML = '';
    cats.forEach((cat) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tab-btn' + (this.homeCat === cat ? ' active' : '');
      b.textContent = cat;
      b.addEventListener('click', () => {
        this.homeCat = cat;
        this.renderHomeEditor();
      });
      tabs.appendChild(b);
    });

    const grid = document.getElementById('home-catalog-grid');
    grid.innerHTML = '';
    const unlockedSet = new Set(this.app.homeData.unlockedFurniture || []);
    FURNITURE_CATALOG.filter((f) => this.homeCat === 'All' || f.cat === this.homeCat).forEach((f) => {
      const unlocked = unlockedSet.has(f.id) || this.app.settings.devMode;
      const card = document.createElement('div');
      card.className = 'inv-item clickable';
      card.innerHTML = `
        <div class="inv-icon">${f.icon}</div>
        <div class="inv-name">${f.name}</div>
        <div class="inv-qty">${unlocked ? '+ Place Here' : '🔒 Locked'}</div>
      `;
      if (unlocked) {
        card.addEventListener('click', () => {
          const act = this.app.getActiveChar();
          this.app.homeData.furniture.push({
            id: f.id,
            cat: f.cat,
            name: f.name,
            icon: f.icon,
            x: Math.max(16, Math.min(13 * 16, Math.round(act.x))),
            y: Math.max(32, Math.min(9 * 16, Math.round(act.y))),
            rot: 0
          });
          this.app.audio.playFurniturePlace();
          const done = this.app.quests.updateProgress('sq_home_decor', 1);
          if (done) this.toast(`Side Quest Complete: ${done.title}! 🎉`);
          this.app.achievements.evaluate();
          this.app.saveCurrentGame();
          this.renderHomeEditor();
          this.toast(`Placed ${f.name}! 🏡`);
        });
      }
      grid.appendChild(card);
    });

    const placed = document.getElementById('home-placed-list');
    placed.innerHTML = '';
    this.app.homeData.furniture.forEach((f, idx) => {
      const row = document.createElement('div');
      row.className = 'quest-item';
      row.innerHTML = `
        <div class="quest-item-head">
          <span>${f.icon} ${f.name} (${f.rot || 0}°)</span>
          <div style="display:flex;gap:4px;">
            <button class="pixel-btn small" data-act="move" type="button">Move</button>
            <button class="pixel-btn small" data-act="rot" type="button">↻</button>
            <button class="pixel-btn small danger" data-act="del" type="button">✕</button>
          </div>
        </div>
      `;
      row.querySelector('[data-act="move"]').addEventListener('click', () => {
        const act = this.app.getActiveChar();
        f.x = Math.max(16, Math.min(13 * 16, Math.round(act.x)));
        f.y = Math.max(32, Math.min(9 * 16, Math.round(act.y)));
        this.app.audio.playFurniturePlace();
        this.app.saveCurrentGame();
        this.toast(`Moved ${f.name} to you!`);
      });
      row.querySelector('[data-act="rot"]').addEventListener('click', () => {
        f.rot = ((f.rot || 0) + 90) % 360;
        this.app.audio.playClick();
        this.app.saveCurrentGame();
        this.renderHomeEditor();
      });
      row.querySelector('[data-act="del"]').addEventListener('click', () => {
        this.app.homeData.furniture.splice(idx, 1);
        this.app.audio.playClick();
        this.app.saveCurrentGame();
        this.renderHomeEditor();
      });
      placed.appendChild(row);
    });
  }

  // --- PET COMPANION MODAL ---
  openPetManager() {
    this.app.paused = true;
    this.closeAllModals();
    document.getElementById('pet-name-input').value = this.app.petData.name || 'Mochi';
    document.getElementById('pet-rest-select').value = this.app.petData.restSpot || 'fireplace';
    const grid = document.getElementById('pet-cosmetic-grid');
    grid.innerHTML = '';
    const unlocked = new Set(this.app.petData.unlockedCosmetics || ['none', 'ribbon']);
    PET_COSMETICS.forEach((c) => {
      const ok = unlocked.has(c.id) || this.app.settings.devMode;
      const card = document.createElement('div');
      card.className = 'inv-item clickable' + (this.app.petData.cosmetic === c.id ? ' selected' : '');
      card.innerHTML = `
        <div class="inv-icon">${c.icon}</div>
        <div class="inv-name">${c.name}</div>
        <div class="inv-qty">${this.app.petData.cosmetic === c.id ? 'Equipped' : ok ? 'Equip' : '🔒 Locked'}</div>
      `;
      if (ok) {
        card.addEventListener('click', () => {
          this.app.petData.cosmetic = c.id;
          this.app.pet.reactHappy();
          this.app.audio.playPetHappy();
          this.app.achievements.evaluate();
          this.app.saveCurrentGame();
          this.openPetManager();
        });
      }
      grid.appendChild(card);
    });
    this.showModal(this.els.petModal, true);
  }

  openMiniGameHub() {
    this.app.paused = true;
    this.closeAllModals();
    this.showModal(this.els.mgHubModal, true);
  }

  openSaveViewer() {
    this.app.saveCurrentGame();
    const pre = document.getElementById('save-json-pre');
    pre.textContent = JSON.stringify(JSON.parse(localStorage.getItem('heart_quest_save_v5') || '{}'), null, 2);
    this.showModal(this.els.saveViewerModal, true);
  }

  renderChapterSelect() {
    const grid = document.getElementById('stage-select-grid');
    grid.innerHTML = '';
    STAGE_DEFS.forEach((st) => {
      const unlocked = st.num <= this.app.unlockedStage || this.app.settings.devMode;
      const done = this.app.completedStages.has(st.num);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `stage-tile ${done ? 'done' : ''} ${!unlocked ? 'locked' : ''}`;
      btn.disabled = !unlocked;
      const artSrc = STAGE_ART_MAP[st.num] || ART_ASSETS.locations.heartlight_island;
      btn.innerHTML = `
        <img class="stage-tile-art" src="${artSrc}" alt="${st.title}" />
        <div class="stage-tile-body">
          <span class="stage-tile-num">STAGE ${st.num} ${st.icon}</span>
          <span class="stage-tile-name">${st.title}</span>
          <span class="stage-tile-state">${done ? '✓ Completed' : unlocked ? '▶ Playable' : '🔒 Locked'}</span>
        </div>
      `;
      btn.addEventListener('click', () => {
        if (!unlocked) return;
        this.app.startCampaignStage(st.num);
      });
      grid.appendChild(btn);
    });
  }

  renderQuestJournal() {
    const list = this.els.questList;
    list.innerHTML = '';
    if (this.journalTab === 'memories') {
      const mems = Array.from(this.app.memories);
      if (!mems.length) {
        list.innerHTML = '<p style="font-size:12px;text-align:center;">No memories collected yet. Complete stages to gather memories!</p>';
        return;
      }
      mems.forEach((m) => {
        const div = document.createElement('div');
        div.className = 'quest-item done';
        div.innerHTML = `<div class="quest-item-head"><span>✨ ${m}</span><span>Collected</span></div>`;
        list.appendChild(div);
      });
      return;
    }

    const filtered = QUEST_DEFS.filter((q) => {
      const st = this.app.quests.state[q.id];
      if (this.journalTab === 'done') return st.completed;
      if (this.journalTab === 'side') return q.category === 'side' && !st.completed;
      return q.category === 'main' && !st.completed;
    });

    if (!filtered.length) {
      list.innerHTML = '<p style="font-size:12px;text-align:center;">Nothing here yet!</p>';
      return;
    }

    filtered.forEach((q) => {
      const st = this.app.quests.state[q.id];
      const item = document.createElement('div');
      item.className = 'quest-item' + (st.completed ? ' done' : '');
      item.innerHTML = `
        <div class="quest-item-head">
          <span>${st.completed ? '✅ ' : '📜 '}${q.title}</span>
          <span>${st.progress}/${q.target}</span>
        </div>
        <p>${q.description}</p>
        <div class="quest-meta">
          <span>Objective: ${q.objective}</span>
          <span>Reward: ${q.reward}</span>
        </div>
      `;
      list.appendChild(item);
    });
  }

  renderInventory() {
    const grid = this.els.inventoryGrid;
    const preview = document.getElementById('inv-preview-pane');
    grid.innerHTML = '';
    const allItems = this.app.inventory.getList();
    const items = this.invCat === 'All' ? allItems : allItems.filter((i) => i.category === this.invCat);
    if (!items.length) {
      grid.innerHTML = '<p style="font-size:12px;color:var(--muted-violet);">No items in this category yet.</p>';
      if (preview) {
        preview.innerHTML = '<div class="inv-preview-icon">🎒</div><strong>Empty Slot</strong><span style="font-size:12px;color:var(--muted-violet);">Explore the island to gather treasures.</span>';
      }
      return;
    }
    if (!this.selectedInvId || !items.some((i) => i.id === this.selectedInvId)) {
      this.selectedInvId = items[0].id;
    }
    items.forEach((it) => {
      const rar = (it.rarity || 'Common').toLowerCase();
      const card = document.createElement('div');
      card.className = 'inv-item clickable' + (this.selectedInvId === it.id ? ' selected' : '');
      card.innerHTML = `
        <span class="inv-rarity-dot rarity-${rar}"></span>
        <div class="inv-icon">${it.icon}</div>
        <div class="inv-name">${it.name}</div>
        <div class="inv-qty">×${it.qty}</div>
      `;
      card.addEventListener('click', () => {
        this.app.audio.playClick();
        this.selectedInvId = it.id;
        this.renderInventory();
      });
      grid.appendChild(card);
    });

    const sel = items.find((i) => i.id === this.selectedInvId) || items[0];
    if (preview && sel) {
      const canEat = sel.category === 'Food' || sel.id === 'pet_treat';
      preview.innerHTML = `
        <div class="inv-preview-left">
          <div class="inv-preview-icon">${sel.icon}</div>
          <div class="inv-preview-meta">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong style="font-size:13.5px;color:var(--oak-deep);">${sel.name}</strong>
              <span class="inv-rarity-badge">${sel.rarity || 'Common'} · ${sel.category}</span>
            </div>
            <span style="font-size:11.5px;line-height:1.35;color:var(--muted-violet);">${sel.desc || 'A treasured keepsake from your journey.'}</span>
          </div>
        </div>
        <div class="inv-preview-right">
          <span class="inv-stat-chip">♥ ${this.app.hearts || 0}</span>
          <span class="inv-stat-chip">${allItems.length} / 25</span>
          ${canEat ? `<button id="btn-inv-use" class="pixel-btn small primary" type="button">${sel.id === 'pet_treat' ? '🐾 Feed' : '♥ Use'}</button>` : ''}
        </div>
      `;
      const useBtn = document.getElementById('btn-inv-use');
      if (useBtn) {
        useBtn.addEventListener('click', () => {
          this.app.inventory.remove(sel.id, 1);
          this.app.audio.playHeart();
          this.app.collectibles.spawnNear(this.app.soufiane.x, this.app.soufiane.y - 10, this.app.world.currentStage);
          this.toast(sel.id === 'pet_treat' ? `Mochi happily munches the ${sel.name}! 🐾` : `Shared ${sel.name} together! ❤️`);
          this.app.saveCurrentGame();
          this.renderInventory();
          this.refreshHUD();
        });
      }
    }
  }

  renderEndingIllustration() {
    const c = document.getElementById('ending-art-canvas');
    if (!c) return;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const g = ctx.createLinearGradient(0, 0, 0, 120);
    g.addColorStop(0, '#4a2565');
    g.addColorStop(0.55, '#ff7eb3');
    g.addColorStop(1, '#ffd166');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 240, 120);
    ctx.fillStyle = '#2b213a';
    ctx.fillRect(0, 88, 240, 32);
    ctx.fillStyle = '#ff5c8d';
    ctx.fillRect(112, 42, 16, 14);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(116, 46, 8, 6);
    ctx.fillStyle = '#2b8a88';
    ctx.fillRect(102, 74, 8, 14);
    ctx.fillStyle = '#ff7eb3';
    ctx.fillRect(130, 74, 8, 14);
    ctx.fillStyle = '#f4c7a1';
    ctx.fillRect(102, 66, 8, 8);
    ctx.fillRect(130, 66, 8, 8);
  }

  refreshHUD() {
    const active = this.app.getActiveChar();
    const stageNum = this.app.world.currentStage;
    const regId = this.app.world.currentRegion;
    this.els.heartCount.textContent = this.app.collectibles.getHeartCount();
    this.els.activeCharName.textContent = active.name;
    this.els.activeCharDot.className = 'char-dot ' + active.id;

    if (this.app.inHome) {
      this.els.hudLocation.textContent = '🏡 Home';
    } else if (regId) {
      const rDef = getRegionDef(regId);
      this.els.hudLocation.textContent = `${rDef.icon} ${rDef.name}`;
    } else {
      this.els.hudLocation.textContent = `Ch.1 · Stage ${stageNum}`;
    }

    const period = this.app.livingWorld.getPeriod();
    const weather = this.app.livingWorld.getWeather();
    const icon = weather === 'Rain' ? '🌧️' : period === 'Night' ? '🌙' : period === 'Sunset' ? '🌇' : '☀️';
    this.els.hudWorldTime.textContent = `${icon} ${period}`;

    if (regId) {
      const rDef = getRegionDef(regId);
      const solved = rDef.mystery && this.app.regionMysteriesSolved.has(regId);
      this.els.hudQuestTitle.textContent = rDef.mystery ? rDef.mystery.title : rDef.name;
      this.els.hudQuestProg.textContent = solved ? 'SOLVED ★' : 'MYSTERY';
    } else {
      const aq = this.app.quests.getActiveStageQuest(stageNum);
      this.els.hudQuestTitle.textContent = aq.def.title;
      this.els.hudQuestProg.textContent = aq.state.completed ? 'DONE ✓' : `${aq.state.progress}/${aq.def.target}`;
    }

    this.els.homeEditBar.classList.toggle('hidden', !this.app.inHome);
    this.els.hudTop.style.visibility = this.app.settings.hudVisible ? 'visible' : 'hidden';
    this.els.devBadge.classList.toggle('hidden', !this.app.settings.devMode);
    this.els.btnMute.textContent = this.app.settings.muted ? '🔇' : '🔊';
    const pSou = document.getElementById('hud-port-img-soufiane');
    const pMar = document.getElementById('hud-port-img-marwa');
    if (pSou && pMar) {
      pSou.classList.toggle('active-char', active.id === 'soufiane');
      pMar.classList.toggle('active-char', active.id === 'marwa');
    }
    const mStatus = document.getElementById('menu-save-status');
    const mHearts = document.getElementById('menu-hearts-badge');
    if (mStatus) {
      mStatus.textContent = regId ? `Exploring ${getRegionDef(regId).name}` : `Chapter 1 · Stage ${stageNum}`;
    }
    if (mHearts) {
      mHearts.textContent = `❤️ ${this.app.collectibles.getHeartCount()}`;
    }
  }
}
