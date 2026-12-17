import { auditLoadedAssets } from './art_assets.js';
import { MEMORY_PAGES } from './memories.js';
import { OUTFIT_SETS } from './customization.js';
import { FURNITURE_CATALOG } from './home.js';
import { PET_COSMETICS } from './pet.js';
import { QUEST_DEFS } from './quests.js';
import { REGION_DEFS } from './regions.js';
import { ACHIEVEMENT_DEFS } from './achievements.js';

export class DeveloperTools {
  constructor(app) {
    this.app = app;
    this.godMode = false;
    this.showCollision = false;
    this.showHitboxes = false;
    this.showHud = true;
    this.speedMult = 1.0;

    this.hudEl = document.getElementById('dev-hud');
    this.fpsEl = document.getElementById('dev-hud-fps');
    this.posEl = document.getElementById('dev-hud-pos');
    this.mapEl = document.getElementById('dev-hud-map');
    this.charEl = document.getElementById('dev-hud-char');
    this.animEl = document.getElementById('dev-hud-anim');
    this.stateEl = document.getElementById('dev-hud-state');

    this.bindPanel();
  }

  bindPanel() {
    const app = this.app;
    document.getElementById('dev-switch-char').addEventListener('click', () => app.switchActiveCharacter());

    const aiBtn = document.getElementById('dev-ai-toggle');
    aiBtn.addEventListener('click', () => {
      app.companionAI.enabled = !app.companionAI.enabled;
      aiBtn.textContent = `Companion AI: ${app.companionAI.enabled ? 'ON' : 'OFF'}`;
    });

    document.getElementById('dev-spawn-heart').addEventListener('click', () => {
      const p = app.getActiveChar();
      app.collectibles.spawnNear(p.x + 20, p.y, app.world.currentStage);
      app.ui.refreshHUD();
      app.ui.toast('Spawned heart nearby ❤️');
    });

    document.getElementById('dev-reset-chars').addEventListener('click', () => app.resetCharacterPositions());

    const godBtn = document.getElementById('dev-god-mode');
    godBtn.addEventListener('click', () => {
      this.godMode = !this.godMode;
      godBtn.textContent = `God Mode: ${this.godMode ? 'ON' : 'OFF'}`;
    });

    const colBtn = document.getElementById('dev-show-collision');
    colBtn.addEventListener('click', () => {
      this.showCollision = !this.showCollision;
      colBtn.textContent = `Collisions: ${this.showCollision ? 'ON' : 'OFF'}`;
    });

    const hitBtn = document.getElementById('dev-show-hitboxes');
    hitBtn.addEventListener('click', () => {
      this.showHitboxes = !this.showHitboxes;
      hitBtn.textContent = `Hitboxes: ${this.showHitboxes ? 'ON' : 'OFF'}`;
    });

    const fpsBtn = document.getElementById('dev-show-fps');
    fpsBtn.addEventListener('click', () => {
      this.showHud = !this.showHud;
      fpsBtn.textContent = `Dev HUD: ${this.showHud ? 'ON' : 'OFF'}`;
      this.syncHudVisibility();
    });

    document.getElementById('dev-unlock-all').addEventListener('click', () => {
      app.unlockedStage = 5;
      app.homeData.unlocked = true;
      MEMORY_PAGES.forEach((p) => {
        app.memories.add(p.id);
        if (!app.memoryDates[p.id]) app.memoryDates[p.id] = new Date().toLocaleDateString();
      });
      app.inventory.add('mem_meadow', 1);
      app.inventory.add('mem_forest', 1);
      app.inventory.add('mem_moonlight', 1);
      app.inventory.add('mem_garden', 1);
      app.ui.toast('All 5 stages, home & 5 memories unlocked! ✨');
      app.saveCurrentGame();
    });

    document.getElementById('dev-unlock-regions').addEventListener('click', () => {
      REGION_DEFS.forEach((r) => {
        app.discoveredRegions.add(r.id);
        app.fastTravelUnlocked.add(r.id);
      });
      app.achievements.evaluate();
      app.saveCurrentGame();
      app.ui.toast('All 5 Regions Beyond & Fast Travel unlocked! 🗺');
    });

    document.getElementById('dev-complete-stage').addEventListener('click', () => {
      const s = app.world.currentStage;
      app.world.stageFlags.exitOpen = true;
      app.completeCurrentStage(s);
      app.ui.toast(`Stage ${s} completed! Exit portal open.`);
    });

    document.getElementById('dev-unlock-cosmetics').addEventListener('click', () => {
      OUTFIT_SETS.forEach((s) => app.unlockedOutfits.add(s.id));
      app.petData.unlockedCosmetics = PET_COSMETICS.map((c) => c.id);
      app.achievements.evaluate();
      app.ui.toast('All outfits & pet cosmetics unlocked! 🎨');
      app.saveCurrentGame();
    });

    document.getElementById('dev-spawn-furniture').addEventListener('click', () => {
      app.homeData.unlocked = true;
      app.homeData.unlockedFurniture = FURNITURE_CATALOG.map((f) => f.id);
      app.ui.toast('All furniture unlocked for Our Little Home! 🏡');
      app.saveCurrentGame();
    });

    document.getElementById('dev-spawn-ingredients').addEventListener('click', () => {
      ['berry_ing', 'flour_ing', 'milk_ing', 'cocoa_ing', 'herb_ing', 'seed_wish', 'seed_whisper', 'seed_coastal', 'seed_sky', 'pet_treat'].forEach((id) => {
        app.inventory.add(id, 3);
      });
      app.saveCurrentGame();
      app.ui.toast('Spawned cooking ingredients, seeds & treats! 🍓');
    });

    document.getElementById('dev-unlock-achievements').addEventListener('click', () => {
      ACHIEVEMENT_DEFS.forEach((a) => app.achievements.unlocked.add(a.id));
      app.saveCurrentGame();
      app.ui.toast('All achievements unlocked! 🏆');
    });

    document.getElementById('dev-tp-home').addEventListener('click', () => {
      app.homeData.unlocked = true;
      app.ui.showModal(app.ui.els.devPanel, false);
      app.enterHome();
    });

    document.getElementById('dev-test-photo').addEventListener('click', () => {
      app.ui.showModal(app.ui.els.devPanel, false);
      app.photo.enter();
    });

    document.getElementById('dev-test-const').addEventListener('click', () => {
      app.ui.showModal(app.ui.els.devPanel, false);
      app.ui.openConstellationModal();
    });

    document.getElementById('dev-test-pet').addEventListener('click', () => {
      app.pet.reactHappy();
      app.audio.playPetHappy();
      app.particles.spawnBurst(app.pet.x + 6, app.pet.y, 'heart', 5);
      app.ui.toast(`${app.petData.name} is happy! 🐾`);
    });

    document.getElementById('dev-complete-side').addEventListener('click', () => {
      QUEST_DEFS.filter((q) => q.category === 'side').forEach((q) => {
        app.quests.updateProgress(q.id, q.target);
      });
      app.ui.toast('All side quests completed! 📜');
      app.saveCurrentGame();
    });

    document.getElementById('dev-view-save').addEventListener('click', () => app.ui.openSaveViewer());

    document.getElementById('dev-test-migrate').addEventListener('click', () => {
      localStorage.setItem('heart_quest_save_v4', JSON.stringify({
        version: 4,
        currentStage: 3,
        unlockedStage: 4,
        activeChar: 'soufiane',
        soufiane: { x: 100, y: 120, dir: 'e' },
        marwa: { x: 116, y: 120, dir: 'w' },
        memories: ['The Meadow Memory']
      }));
      localStorage.removeItem('heart_quest_save_v5');
      app.ui.toast('Simulated v4 save—reload or Continue to test v5 migration! 🔄');
    });

    document.getElementById('dev-region-go').addEventListener('click', () => {
      const regId = document.getElementById('dev-region-select').value;
      app.discoveredRegions.add(regId);
      app.fastTravelUnlocked.add(regId);
      app.ui.showModal(app.ui.els.devPanel, false);
      app.travelToRegion(regId);
    });

    document.getElementById('dev-teleport-go').addEventListener('click', () => {
      const val = document.getElementById('dev-teleport-select').value;
      const num = parseInt(val.replace('stage', ''), 10) || 1;
      app.ui.showModal(app.ui.els.devPanel, false);
      app.paused = false;
      app.inHome = false;
      app.transitionToStage(num);
    });

    document.getElementById('dev-event-go').addEventListener('click', () => {
      const evId = document.getElementById('dev-event-select').value;
      app.lifeSim.activateEvent(evId);
    });

    document.getElementById('dev-time-select').addEventListener('change', (e) => {
      app.livingWorld.overrideTime = e.target.value || null;
      app.ui.refreshHUD();
    });

    document.getElementById('dev-weather-select').addEventListener('change', (e) => {
      app.livingWorld.overrideWeather = e.target.value || null;
      app.ui.refreshHUD();
    });

    document.getElementById('dev-mg-go').addEventListener('click', () => {
      const type = document.getElementById('dev-mg-select').value;
      app.ui.showModal(app.ui.els.devPanel, false);
      app.minigames.open(type);
    });

    const speedSlider = document.getElementById('dev-speed-slider');
    const speedVal = document.getElementById('dev-speed-val');
    speedSlider.addEventListener('input', () => {
      this.speedMult = parseFloat(speedSlider.value);
      speedVal.textContent = `${this.speedMult.toFixed(2).replace(/\.00$/, '.0')}x`;
    });

    document.getElementById('dev-reset-all').addEventListener('click', () => {
      app.ui.confirm('Reset All Progress?', 'This will erase saved stages, regions, photos, memories, home, and items.', () => {
        app.resetAllProgress();
      });
    });

    const uiVerBtn = document.getElementById('dev-toggle-ui-ver');
    if (uiVerBtn) {
      uiVerBtn.addEventListener('click', () => {
        const is50 = document.body.classList.toggle('ui-v50');
        app.settings.uiVersion = is50 ? '5.0' : '5.1';
        uiVerBtn.textContent = is50 ? '🎨 UI: 5.0 Original' : '🎨 UI: 5.2 Ref';
        app.ui.toast(`Switched to ${is50 ? '5.0 Original' : '5.2 Total Reference Integration'} UI`);
      });
    }

    const mobQaBtn = document.getElementById('dev-toggle-mobile-qa');
    if (mobQaBtn) {
      mobQaBtn.addEventListener('click', () => {
        const on = document.body.classList.toggle('dev-mobile-preview');
        mobQaBtn.textContent = `📱 Mobile Frame: ${on ? 'ON' : 'OFF'}`;
        app.engine.handleResize();
      });
    }

    const safeBtn = document.getElementById('dev-toggle-safearea');
    if (safeBtn) {
      safeBtn.addEventListener('click', () => {
        const on = document.body.classList.toggle('dev-safearea-preview');
        safeBtn.textContent = `📐 Safe-Area: ${on ? 'ON' : 'OFF'}`;
      });
    }

    const auditBtn = document.getElementById('dev-audit-assets');
    if (auditBtn) {
      auditBtn.addEventListener('click', async () => {
        const results = await auditLoadedAssets();
        const broken = results.filter((r) => !r.ok);
        const overflowEls = Array.from(document.querySelectorAll('.modal-card, .hud-pill, .title-badge')).filter(
          (el) => el.scrollWidth > el.clientWidth + 2
        ).length;
        const report = {
          uiVersion: app.settings.uiVersion || '5.1',
          assetsTotal: results.length,
          assetsLoaded: results.length - broken.length,
          missingAssets: broken.map((b) => b.src),
          overflowElements: overflowEls,
          viewport: `${window.innerWidth}x${window.innerHeight}`,
          fontDisplay: getComputedStyle(document.body).fontFamily
        };
        document.getElementById('save-json-pre').textContent = JSON.stringify(report, null, 2);
        app.ui.showModal(app.ui.els.saveViewerModal, true);
      });
    }

    document.getElementById('btn-close-dev').addEventListener('click', () => {
      app.ui.showModal(app.ui.els.devPanel, false);
      app.paused = false;
    });
  }

  syncHudVisibility() {
    const active = this.app.settings.devMode && this.showHud;
    this.hudEl.classList.toggle('hidden', !active);
  }

  updateHUD(fps) {
    if (!this.app.settings.devMode || !this.showHud) return;
    const p = this.app.getActiveChar();
    this.fpsEl.textContent = Math.round(fps);
    this.posEl.textContent = `${Math.round(p.x)}, ${Math.round(p.y)}`;
    this.mapEl.textContent = this.app.inHome ? 'our_home' : this.app.world.currentMap;
    this.charEl.textContent = p.id;
    this.animEl.textContent = `${p.animState}_${p.dir}`;
    this.stateEl.textContent = p.interactionState;
  }
}
