import { HeartQuestMultiplayer } from './multiplayer.js';
import { StarfallObservatory } from './starfall_observatory.js';
import { preloadCoreArt } from './art_assets.js';
import { getCottageRoomAt } from './maps/index.js';
import {
  loadSettings,
  saveSettings,
  hasSaveGame,
  loadSaveGame,
  saveGame,
  clearSaveGame,
  createDefaultSave,
  createDefaultCustomization,
  createDefaultHome,
  createDefaultPet,
  createDefaultGarden
} from './storage.js';
import { AudioManager } from './audio.js';
import { Camera } from './camera.js';
import { ParticleSystem } from './particles.js';
import { SpriteRenderer } from './animations.js';
import { World } from './world.js';
import { CollectibleManager } from './collectibles.js';
import { QuestManager } from './quests.js';
import { InventoryManager } from './inventory.js';
import { DialogueManager } from './dialogue.js';
import { getStageDef } from './stages.js';
import { CharacterEntity } from './player.js';
import { CompanionAI } from './companion.js';
import { InteractionManager } from './interactions.js';
import { KeyboardControls } from './controls.js';
import { MobileControls } from './mobile-controls.js';
import { UIManager } from './ui.js';
import { DeveloperTools } from './developer.js';
import { GameEngine } from './engine.js';
import { HomeManager } from './home.js';
import { HomeSystems } from './home_systems.js';
import { PetCompanion } from './pet.js';
import { LivingWorld } from './world_life.js';
import { MiniGameManager } from './minigames.js';
import { OUTFIT_SETS } from './customization.js';
import { PhotographyManager } from './photography.js';
import { LifeSimManager } from './lifesim.js';
import { AchievementManager } from './achievements.js';
import { getRegionDef } from './regions.js';

class HeartQuestApp {
  constructor() {
    this.settings = loadSettings();
    this.audio = new AudioManager(this.settings);
    this.world = new World();
    this.camera = new Camera(384, 216);
    this.particles = new ParticleSystem();
    this.sprites = new SpriteRenderer();
    this.collectibles = new CollectibleManager();
    this.quests = new QuestManager();
    this.inventory = new InventoryManager();
    this.dialogue = new DialogueManager(this.audio);
    this.companionAI = new CompanionAI();
    this.home = new HomeManager();
    this.homeSystems = new HomeSystems(this);
    this.pet = new PetCompanion();
    this.livingWorld = new LivingWorld();

    this.soufiane = new CharacterEntity('soufiane', 'Soufiane', 6 * 16, 13 * 16);
    this.marwa = new CharacterEntity('marwa', 'Marwa', 4 * 16, 13 * 16);
    this.activeCharId = 'soufiane';
    this.unlockedStage = 1;
    this.completedStages = new Set();
    this.memories = new Set();
    this.favoriteMemories = new Set();
    this.memoryDates = {};
    this.discoveredRegions = new Set(['heartlight_island']);
    this.fastTravelUnlocked = new Set(['heartlight_island']);
    this.regionMysteriesSolved = new Set();
    this.regionFlags = {};
    this.discoveredSecrets = new Set();
    this.constellationsSolved = new Set();
    this.observatory = new StarfallObservatory(this);
    this.snowmanConfig = { hat: 'tophat', scarf: '#ff5c8d', nose: 'carrot' };
    this.unlockedOutfits = new Set(['default', 'cozy_couple']);
    this.customization = createDefaultCustomization();
    this.homeData = createDefaultHome();
    this.petData = createDefaultPet();
    this.gardenPlots = createDefaultGarden();
    this.cookedDishes = {};
    this.fishJournal = {};
    this.photos = [];
    this.activeEvent = null;
    this.completedEvents = [];
    this.dailyTasks = {
      dateKey: new Date().toISOString().slice(0, 10),
      watered: false,
      fedPet: false,
      mailbox: false,
      cooked: false,
      visited: false
    };
    this.minigameRecords = {
      fishingBest: 0,
      flowerBest: 0,
      hideSeekWins: 0,
      memoryMatchWins: 0,
      butterflyBest: 0,
      butterfliesCaught: []
    };
    this.allStageFlags = {};
    this.playTimeSeconds = 0;
    this.chapter1Completed = false;
    this.inHome = false;
    this.homeArea = 'cottage_exterior';
    this.doorCooldown = 0;
    this.stats = { hugs: 0, kisses: 0, blowKisses: 0, dances: 0, photosTaken: 0, mealsCooked: 0 };
    this.paused = true;
    this.inGame = false;

    this.ui = new UIManager(this);
    this.achievements = new AchievementManager(this);
    this.lifeSim = new LifeSimManager(this);
    this.photo = new PhotographyManager(this);
    this.minigames = new MiniGameManager(this);
    this.interactions = new InteractionManager(this);
    this.devTools = new DeveloperTools(this);

    const actionHandlers = {
      onAnyGesture: () => this.audio.unlock(),
      onInteract: () => {
        if (this.dialogue.isOpen()) {
          this.dialogue.advance();
          return;
        }
        if (!this.canAct()) return;
        this.interactions.triggerWorldInteract(this.getActiveChar(), this.getCompanion());
      },
      onHug: () => { if (this.canAct()) this.interactions.triggerHug(this.getActiveChar(), this.getCompanion()); },
      onKiss: () => { if (this.canAct()) this.interactions.triggerKiss(this.getActiveChar(), this.getCompanion()); },
      onBlowKiss: () => { if (this.canAct()) this.interactions.triggerBlowKiss(this.getActiveChar(), this.getCompanion()); },
      onDance: () => { if (this.canAct()) this.interactions.triggerDance(this.getActiveChar(), this.getCompanion()); },
      onSwitch: () => { if (this.canAct()) this.switchActiveCharacter(); },
      onPause: () => {
        if (!this.inGame) return;
        if (this.dialogue.isOpen()) { this.dialogue.advance(); return; }
        this.togglePause();
      },
      onResetPos: () => { if (this.settings.devMode && this.inGame) this.resetCharacterPositions(); }
    };

    this.keyboard = new KeyboardControls(actionHandlers);
    this.mobileControls = new MobileControls(actionHandlers);
    this.mobileControls.applySettings(this.settings);

    this.engine = new GameEngine(
      document.getElementById('game-canvas'),
      (dt, t) => this.update(dt, t),
      (ctx, t) => this.render(ctx, t)
    );

    this.mp = new HeartQuestMultiplayer(this);
    this.bindUI();
    this.bindMultiplayerUI();
    preloadCoreArt();
    this.applyVisualSettings();
    this.startMenuBackground();
    this.registerServiceWorker();
    this.handleVisibility();
  }

  getActiveChar() {
    return this.activeCharId === 'soufiane' ? this.soufiane : this.marwa;
  }

  getCompanion() {
    return this.activeCharId === 'soufiane' ? this.marwa : this.soufiane;
  }

  canAct() {
    return this.inGame && !this.paused && !this.dialogue.isOpen() && !this.photo.active;
  }

  switchActiveCharacter() {
    if (this.mp && this.mp.active) { this.ui.toast('In Online Co-op, each player controls their own character.'); return; }
    this.activeCharId = this.activeCharId === 'soufiane' ? 'marwa' : 'soufiane';
    this.audio.playClick();
    this.ui.refreshHUD();
    this.ui.toast(`Playing as ${this.getActiveChar().name} ❤️`);
  }

  resetCharacterPositions() {
    if (this.inHome) {
      this.soufiane.x = 7 * 16; this.soufiane.y = 8 * 16;
      this.marwa.x = 8 * 16; this.marwa.y = 8 * 16;
      this.camera.snapTo(this.soufiane.x, this.soufiane.y, 16 * 16, 12 * 16);
      this.ui.toast('Home positions reset');
      return;
    }
    if (this.world.currentRegion) {
      const rDef = getRegionDef(this.world.currentRegion);
      this.soufiane.x = rDef.spawn.soufiane.x; this.soufiane.y = rDef.spawn.soufiane.y;
      this.marwa.x = rDef.spawn.marwa.x; this.marwa.y = rDef.spawn.marwa.y;
      this.camera.snapTo(this.soufiane.x, this.soufiane.y, this.world.widthPx, this.world.heightPx);
      this.ui.toast('Region positions reset');
      return;
    }
    const def = getStageDef(this.world.currentStage);
    this.soufiane.x = def.spawnSoufiane.x; this.soufiane.y = def.spawnSoufiane.y;
    this.marwa.x = def.spawnMarwa.x; this.marwa.y = def.spawnMarwa.y;
    this.camera.snapTo(this.soufiane.x, this.soufiane.y, this.world.widthPx, this.world.heightPx);
    this.ui.toast('Positions reset');
  }

  travelToRegion(regionId) {
    this.audio.unlock();
    const rDef = getRegionDef(regionId);
    if (!this.regionFlags[regionId]) this.regionFlags[regionId] = {};
    this.discoveredRegions.add(regionId);
    this.fastTravelUnlocked.add(regionId);

    this.ui.showLoadingScreen(rDef.name, regionId, 650);
    this.ui.fadeTransition(() => {
      this.inHome = false;
    this.homeArea = 'cottage_exterior';
    this.doorCooldown = 0;
      this.inGame = true;
      this.paused = false;
      this.world.setRegion(regionId, this.regionFlags[regionId]);
      this.audio.setRegionTheme(regionId);
      this.soufiane.x = rDef.spawn.soufiane.x;
      this.soufiane.y = rDef.spawn.soufiane.y;
      this.marwa.x = rDef.spawn.marwa.x;
      this.marwa.y = rDef.spawn.marwa.y;
      this.pet.x = this.soufiane.x - 16;
      this.pet.y = this.soufiane.y + 6;
      this.particles.initAmbient(this.world.widthPx, this.world.heightPx, this.settings.animQuality);
      this.camera.snapTo(this.soufiane.x, this.soufiane.y, this.world.widthPx, this.world.heightPx);
      this.ui.closeAllModals();
      this.ui.showScreen('game');
      this.engine.resize();
      this.devTools.syncHudVisibility();
      this.ui.refreshHUD();
      this.engine.start();
      this.ui.showStageBanner(null, `${rDef.icon} ${rDef.name}`, rDef.subtitle);
      this.achievements.evaluate();
      this.saveCurrentGame();
    });
  }

  solveRegionMystery(regionId) {
    const rDef = getRegionDef(regionId);
    if (!rDef.mystery) return;
    if (!this.regionMysteriesSolved.has(regionId)) {
      this.regionMysteriesSolved.add(regionId);
      this.inventory.add(rDef.mystery.rewardItem, 1);
      this.audio.playMemoryUnlock();
      const order = ['sunset_coast', 'frosted_village', 'crystal_caverns', 'starfall_highlands', 'floating_gardens'];
      const idx = order.indexOf(regionId);
      if (idx >= 0 && idx < order.length - 1) {
        this.discoveredRegions.add(order[idx + 1]);
        this.fastTravelUnlocked.add(order[idx + 1]);
      }
      this.dialogue.start([
        { speaker: 'Soufiane', expr: 'surprised', text: `${rDef.mystery.title} — ${rDef.mystery.narrative}` },
        { speaker: 'Marwa', expr: 'happy', text: 'Another star shard! Look at how it resonates with the Heartlight.' }
      ], () => {
        this.achievements.evaluate();
        this.saveCurrentGame();
        if (this.regionMysteriesSolved.size >= 5) {
          this.ui.openPostgameModal();
        }
      });
    } else {
      this.ui.toast(`${rDef.mystery.title} already solved! ✨`);
    }
  }

  unlockOutfit(outfitId) {
    if (!this.unlockedOutfits.has(outfitId)) {
      this.unlockedOutfits.add(outfitId);
      const set = OUTFIT_SETS.find((s) => s.id === outfitId);
      if (set) this.ui.toast(`New Outfit Unlocked: ${set.name}! 🎨`);
    }
  }

  equipOutfitSet(outfitId) {
    const set = OUTFIT_SETS.find((s) => s.id === outfitId);
    if (!set) return;
    this.customization.soufiane = { ...this.customization.soufiane, ...set.soufiane, outfitSet: set.id };
    this.customization.marwa = { ...this.customization.marwa, ...set.marwa, outfitSet: set.id };
    this.sprites.setCustomization(this.customization);
    this.saveCurrentGame();
  }

  resetCustomization() {
    this.customization = createDefaultCustomization();
    this.sprites.setCustomization(this.customization);
    this.saveCurrentGame();
  }

  resetHomeLayout() {
    const unlocked = this.homeData.unlocked;
    const unlockedFurn = this.homeData.unlockedFurniture;
    this.homeData = createDefaultHome();
    this.homeData.unlocked = unlocked;
    if (unlockedFurn) this.homeData.unlockedFurniture = unlockedFurn;
    this.saveCurrentGame();
  }

  enterHome(area = 'cottage_exterior', fromDoor = false) {
    if (!this.homeData.unlocked && !this.chapter1Completed && !this.completedStages.has(5) && !this.settings.devMode) {
      this.ui.toast('Complete Chapter 1 (all 5 stages) to unlock Our Little Cottage! 🏡');
      return;
    }
    this.audio.unlock();
    this.ui.fadeTransition(() => {
      this.inGame = true;
      this.inHome = true;
      this.homeArea = area;
      this.doorCooldown = 0.8;
      this.paused = false;
      this.ui.closeAllModals();
      this.ui.showScreen('game');
      if (this.engine && typeof this.engine.start === 'function') this.engine.start();
      const cmap = this.world.setCottageMap(area);
      const sx = fromDoor && area === 'cottage_exterior' ? 13 * 16 + 8 : cmap.spawn.x;
      const sy = fromDoor && area === 'cottage_exterior' ? 10 * 16 : cmap.spawn.y;
      this.soufiane.x = sx; this.soufiane.y = sy;
      this.marwa.x = sx + 14; this.marwa.y = sy;
      this.pet.x = sx - 14; this.pet.y = sy;
      this.camera.snapTo(this.soufiane.x, this.soufiane.y, this.world.widthPx, this.world.heightPx);
      this.ui.refreshHUD();
      if (!fromDoor) {
        this.ui.showStageBanner(
          null,
          area === 'cottage_interior' ? '🏡 Our Little Cottage' : '🏡 Cottage Grounds',
          area === 'cottage_interior' ? 'Living Room · Bedroom · Kitchen · Bath · Garden' : 'Step inside through the front door'
        );
      }
      this.saveCurrentGame();
    });
  }

  leaveHome() {
    if (this.world.currentRegion) {
      this.travelToRegion(this.world.currentRegion);
      return;
    }
    this.ui.fadeTransition(() => {
      this.inHome = false;
    this.homeArea = 'cottage_exterior';
    this.doorCooldown = 0;
      const def = getStageDef(this.world.currentStage);
      this.soufiane.x = def.spawnSoufiane.x; this.soufiane.y = def.spawnSoufiane.y;
      this.marwa.x = def.spawnMarwa.x; this.marwa.y = def.spawnMarwa.y;
      this.camera.snapTo(this.soufiane.x, this.soufiane.y, this.world.widthPx, this.world.heightPx);
      this.ui.refreshHUD();
      this.saveCurrentGame();
    });
  }

  applySaveData(save) {
    if (save.fridgeInventory && typeof save.fridgeInventory === 'object') this.fridgeInventory = { ...save.fridgeInventory };
    if (save.homeState && typeof save.homeState === 'object') this.homeState = { ...this.homeState, ...save.homeState, showerPhase: 'idle', fridgeOpen: false, wardrobeOpen: false };
    if (Array.isArray(save.homeMail)) this.homeMail = save.homeMail;
    this.unlockedStage = save.unlockedStage || 1;
    this.completedStages = new Set(save.completedStages || []);
    this.memories = new Set(save.memories || []);
    this.memoryDates = save.memoryDates || {};
    this.favoriteMemories = new Set(save.favoriteMemories || []);
    this.discoveredRegions = new Set(save.discoveredRegions || ['heartlight_island']);
    this.fastTravelUnlocked = new Set(save.fastTravelUnlocked || ['heartlight_island']);
    this.regionMysteriesSolved = new Set(save.regionMysteriesSolved || []);
    this.regionFlags = save.regionFlags || {};
    this.discoveredSecrets = new Set(save.discoveredSecrets || []);
    this.constellationsSolved = new Set(save.constellationsSolved || []);
    this.snowmanConfig = save.snowmanConfig || this.snowmanConfig;
    this.unlockedOutfits = new Set(save.unlockedOutfits || ['default', 'cozy_couple']);
    this.customization = save.customization || createDefaultCustomization();
    this.homeData = save.home || createDefaultHome();
    this.petData = save.pet || createDefaultPet();
    this.gardenPlots = save.gardenPlots || createDefaultGarden();
    this.cookedDishes = save.cookedDishes || {};
    this.fishJournal = save.fishJournal || {};
    this.photos = save.photos || [];
    this.activeEvent = save.activeEvent || null;
    this.completedEvents = save.completedEvents || [];
    this.dailyTasks = save.dailyTasks || this.dailyTasks;
    this.minigameRecords = save.minigameRecords || this.minigameRecords;
    this.allStageFlags = save.stageFlags || {};
    this.playTimeSeconds = save.playTimeSeconds || 0;
    this.chapter1Completed = Boolean(save.chapter1Completed);
    this.inHome = Boolean(save.inHome);
    this.sprites.showAccessory = this.chapter1Completed;
    this.sprites.setCustomization(this.customization);
    this.world.magicUnlocked = this.chapter1Completed;
    this.achievements.reset(save.achievements || []);

    if (save.currentRegion) {
      if (!this.regionFlags[save.currentRegion]) this.regionFlags[save.currentRegion] = {};
      this.world.setRegion(save.currentRegion, this.regionFlags[save.currentRegion]);
      this.audio.setRegionTheme(save.currentRegion);
    } else {
      const stageNum = save.currentStage || 1;
      if (!this.allStageFlags[stageNum]) this.allStageFlags[stageNum] = {};
      this.world.setStage(stageNum, this.allStageFlags[stageNum]);
      this.audio.setStageTheme(stageNum);
    }

    this.activeCharId = save.activeChar === 'marwa' ? 'marwa' : 'soufiane';
    const sPos = save.soufiane || save.dexter || { x: 6 * 16, y: 13 * 16, dir: 's' };
    this.soufiane.x = sPos.x; this.soufiane.y = sPos.y; this.soufiane.dir = sPos.dir || 's';
    this.marwa.x = save.marwa.x; this.marwa.y = save.marwa.y; this.marwa.dir = save.marwa.dir || 's';
    this.pet.x = this.soufiane.x - 16; this.pet.y = this.soufiane.y + 6;

    this.collectibles.reset(save.collectedHearts || []);
    this.inventory.reset(save.inventory);
    this.quests.reset(save.quests);
    this.stats = { ...this.stats, ...(save.stats || {}) };
    this.particles.initAmbient(this.world.widthPx, this.world.heightPx, this.settings.animQuality);
    const active = this.getActiveChar();
    const w = this.world.widthPx;
    const h = this.world.heightPx;
    this.camera.snapTo(active.x, active.y, w, h);
  }

  saveCurrentGame() {
    if (this.world.currentRegion) this.regionFlags[this.world.currentRegion] = this.world.stageFlags;
    else this.allStageFlags[this.world.currentStage] = this.world.stageFlags;

    saveGame({
      homeState: this.homeState,
      homeMail: this.homeMail,
      fridgeInventory: this.fridgeInventory,
      version: 5,
      chapter: 1,
      currentStage: this.world.currentStage,
      currentRegion: this.world.currentRegion,
      unlockedStage: this.unlockedStage,
      completedStages: Array.from(this.completedStages),
      chapter1Completed: this.chapter1Completed,
      inHome: this.inHome,
      activeChar: this.activeCharId,
      soufiane: { x: this.soufiane.x, y: this.soufiane.y, dir: this.soufiane.dir },
      marwa: { x: this.marwa.x, y: this.marwa.y, dir: this.marwa.dir },
      collectedHearts: Array.from(this.collectibles.collectedIds),
      inventory: { ...this.inventory.items },
      memories: Array.from(this.memories),
      memoryDates: this.memoryDates,
      favoriteMemories: Array.from(this.favoriteMemories),
      discoveredRegions: Array.from(this.discoveredRegions),
      fastTravelUnlocked: Array.from(this.fastTravelUnlocked),
      regionMysteriesSolved: Array.from(this.regionMysteriesSolved),
      regionFlags: this.regionFlags,
      discoveredSecrets: Array.from(this.discoveredSecrets),
      constellationsSolved: Array.from(this.constellationsSolved),
      snowmanConfig: this.snowmanConfig,
      unlockedOutfits: Array.from(this.unlockedOutfits),
      customization: this.customization,
      home: this.homeData,
      pet: this.petData,
      gardenPlots: this.gardenPlots,
      cookedDishes: this.cookedDishes,
      fishJournal: this.fishJournal,
      photos: this.photos,
      achievements: Array.from(this.achievements.unlocked),
      activeEvent: this.activeEvent,
      completedEvents: this.completedEvents,
      dailyTasks: this.dailyTasks,
      minigameRecords: this.minigameRecords,
      playTimeSeconds: Math.round(this.playTimeSeconds),
      stageFlags: this.allStageFlags,
      quests: this.quests.exportState(),
      stats: this.stats
    });
  }

  startCampaignStage(stageNum, isNew = false) {
    this.audio.unlock();
    const def = getStageDef(stageNum);
    if (!this.allStageFlags[stageNum]) this.allStageFlags[stageNum] = {};

    this.ui.fadeTransition(() => {
      this.inHome = false;
    this.homeArea = 'cottage_exterior';
    this.doorCooldown = 0;
      this.world.setStage(stageNum, this.allStageFlags[stageNum]);
      this.audio.setStageTheme(stageNum);
      this.soufiane.x = def.spawnSoufiane.x; this.soufiane.y = def.spawnSoufiane.y;
      this.marwa.x = def.spawnMarwa.x; this.marwa.y = def.spawnMarwa.y;
      this.pet.x = this.soufiane.x - 16; this.pet.y = this.soufiane.y + 6;
      this.particles.initAmbient(this.world.widthPx, this.world.heightPx, this.settings.animQuality);
      this.camera.snapTo(this.soufiane.x, this.soufiane.y, this.world.widthPx, this.world.heightPx);
      this.inGame = true;
      this.paused = false;
      this.ui.closeAllModals();
      this.ui.showScreen('game');
      this.engine.resize();
      this.devTools.syncHudVisibility();
      this.ui.refreshHUD();
      this.engine.start();
      this.ui.showStageBanner(def);
      if (isNew || !this.allStageFlags[stageNum].seenIntro) {
        this.allStageFlags[stageNum].seenIntro = true;
        setTimeout(() => this.dialogue.start(def.introLines), 700);
      }
      this.saveCurrentGame();
    });
  }

  transitionToStage(stageNum) {
    if (stageNum > this.unlockedStage && !this.settings.devMode) return;
    this.startCampaignStage(stageNum, false);
  }

  completeCurrentStage(stageNum) {
    this.completedStages.add(stageNum);
    if (stageNum === 1) {
      this.ui.toast('🌅 Sunset Coast unlocked!');
      this.discoveredRegions.add('sunset_coast');
      this.fastTravelUnlocked.add('sunset_coast');
    }
    if (stageNum === 2) {
      this.unlockOutfit('spring_garden');
      this.discoveredRegions.add('frosted_village');
      this.fastTravelUnlocked.add('frosted_village');
    }
    if (stageNum === 3) {
      this.unlockOutfit('moonlight');
      this.discoveredRegions.add('crystal_caverns');
      this.fastTravelUnlocked.add('crystal_caverns');
    }
    if (stageNum === 4) {
      this.discoveredRegions.add('starfall_highlands');
      this.fastTravelUnlocked.add('starfall_highlands');
    }
    if (stageNum < 5 && this.unlockedStage < stageNum + 1) {
      this.unlockedStage = stageNum + 1;
    }
    const def = getStageDef(stageNum);
    if (def.reward && !this.memories.has(def.reward)) {
      this.memories.add(def.reward);
      this.memoryDates[def.reward] = new Date().toLocaleDateString();
      this.audio.playMemoryUnlock();
      const memIds = { 1: 'mem_meadow', 2: 'mem_forest', 3: 'mem_moonlight', 4: 'mem_garden' };
      if (memIds[stageNum]) this.inventory.add(memIds[stageNum], 1);
      this.ui.toast(`Memory Unlocked: ${def.reward}! 📸`);
    }
    this.quests.completeStageQuest(stageNum);
    this.achievements.evaluate();
    this.ui.refreshHUD();
    this.saveCurrentGame();
  }

  triggerChapter1Ending() {
    this.chapter1Completed = true;
    this.homeData.unlocked = true;
    this.sprites.showAccessory = true;
    this.unlockOutfit('heartlight_royal');
    this.discoveredRegions.add('floating_gardens');
    this.fastTravelUnlocked.add('floating_gardens');
    this.inventory.add('star_accessories', 1);
    this.memories.add('Heartlight Restored');
    this.memoryDates['Heartlight Restored'] = new Date().toLocaleDateString();
    this.achievements.evaluate();
    this.saveCurrentGame();

    this.ui.fadeTransition(() => {
      this.inGame = false;
      this.paused = true;
      this.engine.stop();
      this.ui.renderEndingIllustration();
      const mins = Math.floor(this.playTimeSeconds / 60);
      const secs = Math.floor(this.playTimeSeconds % 60);
      document.getElementById('ending-stats').innerHTML = `
        <div>❤️ Hearts Collected: ${this.collectibles.getHeartCount()}</div>
        <div>📸 Memories: ${this.memories.size}/5</div>
        <div>🧭 Regions: ${this.discoveredRegions.size}/6</div>
        <div>⏱ Time: ${mins}m ${secs}s</div>
      `;
      this.ui.showScreen('ending');
    });
  }

  startGame(useSaved = false, devMode = false) {
    this.audio.unlock();
    this.audio.playClick();
    if (devMode) {
      this.settings.devMode = true;
      saveSettings(this.settings);
    }
    const data = useSaved ? loadSaveGame() : createDefaultSave();
    this.applySaveData(data);
    if (data.currentRegion) this.travelToRegion(data.currentRegion);
    else this.startCampaignStage(data.currentStage || 1, !useSaved);
  }

  resetAllProgress() {
    clearSaveGame();
    this.applySaveData(createDefaultSave());
    this.ui.refreshHUD();
    this.ui.closeAllModals();
    this.paused = false;
    this.ui.toast('All progress reset');
  }

  togglePause() {
    this.paused = !this.paused;
    this.keyboard.clear();
    this.ui.showModal(this.ui.els.pauseModal, this.paused);
  }

  bindUI() {
    const btnContinue = document.getElementById('btn-continue');
    const refreshContinue = () => { btnContinue.disabled = !hasSaveGame(); };
    refreshContinue();

    document.getElementById('btn-play').addEventListener('click', () => this.startGame(false, false));
    btnContinue.addEventListener('click', () => this.startGame(true, false));
    document.getElementById('btn-dev-mode').addEventListener('click', () => this.startGame(hasSaveGame(), true));

    document.getElementById('btn-menu-worldmap').addEventListener('click', () => {
      this.audio.unlock();
      if (hasSaveGame()) this.applySaveData(loadSaveGame());
      this.ui.openWorldMap();
    });
    document.getElementById('btn-menu-memories').addEventListener('click', () => {
      this.audio.unlock();
      if (hasSaveGame()) this.applySaveData(loadSaveGame());
      this.ui.openMemoriesAlbum();
    });
    document.getElementById('btn-menu-custom').addEventListener('click', () => {
      this.audio.unlock();
      if (hasSaveGame()) this.applySaveData(loadSaveGame());
      this.ui.openCustomization();
    });
    const btnMenuHome = document.getElementById('btn-menu-home');
    if (btnMenuHome) {
      btnMenuHome.addEventListener('click', () => {
        this.audio.unlock();
        if (hasSaveGame()) this.applySaveData(loadSaveGame());
        this.homeData.unlocked = true;
        this.enterHome();
      });
    }
    const hudPorts = document.getElementById('hud-portraits-btn');
    if (hudPorts) {
      hudPorts.addEventListener('click', () => this.switchActiveCharacter());
    }
    const ctxPrompt = document.getElementById('context-prompt');
    if (ctxPrompt) {
      ctxPrompt.addEventListener('click', () => {
        if (this.canAct()) this.interactions.handleInteract();
      });
    }

    document.getElementById('btn-chapters').addEventListener('click', () => {
      this.audio.unlock();
      if (hasSaveGame()) this.applySaveData(loadSaveGame());
      this.ui.renderChapterSelect();
      this.ui.showScreen('chapters');
    });
    document.getElementById('btn-chapter-back').addEventListener('click', () => this.ui.showScreen('menu'));
    document.getElementById('chapter-2-card').addEventListener('click', () => {
      this.audio.playClick();
      this.ui.toast('Chapter 2 is under development—explore the 5 Regions Beyond in the World Map! ✨');
    });

    document.getElementById('btn-ending-home').addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playClick();
      this.enterHome('cottage_exterior', false);
    });
    document.getElementById('btn-ending-worldmap').addEventListener('click', () => this.ui.openWorldMap());
    document.getElementById('btn-ending-memories').addEventListener('click', () => this.ui.openMemoriesAlbum());
    document.getElementById('btn-ending-chapters').addEventListener('click', () => {
      this.ui.renderChapterSelect();
      this.ui.showScreen('chapters');
    });
    document.getElementById('btn-ending-menu').addEventListener('click', () => this.ui.showScreen('menu'));

    document.getElementById('btn-settings').addEventListener('click', () => {
      this.audio.unlock();
      this.syncSettingsInputs();
      this.ui.showModal(this.ui.els.settingsModal, true);
    });
    document.getElementById('btn-credits').addEventListener('click', () => {
      this.audio.unlock();
      this.ui.showModal(this.ui.els.creditsModal, true);
    });
    document.getElementById('btn-close-credits').addEventListener('click', () => {
      this.ui.showModal(this.ui.els.creditsModal, false);
    });

    // Camera, World Map, Home, Life Sim, Events, Achievements
    document.getElementById('btn-hud-camera').addEventListener('click', () => this.photo.enter());
    document.getElementById('btn-open-photoalbum').addEventListener('click', () => this.photo.openAlbum());
    document.getElementById('btn-hud-map').addEventListener('click', () => this.ui.openWorldMap());
    document.getElementById('btn-open-worldmap').addEventListener('click', () => this.ui.openWorldMap());
    document.getElementById('btn-wmap-zin').addEventListener('click', () => {
      this.ui.wmapZoom = Math.min(1.5, +(this.ui.wmapZoom + 0.15).toFixed(2));
      this.ui.renderWorldMap();
    });
    document.getElementById('btn-wmap-zout').addEventListener('click', () => {
      this.ui.wmapZoom = Math.max(0.85, +(this.ui.wmapZoom - 0.15).toFixed(2));
      this.ui.renderWorldMap();
    });
    document.getElementById('btn-close-wmap').addEventListener('click', () => {
      this.ui.showModal(this.ui.els.worldMapModal, false);
      if (this.inGame) this.paused = false;
    });

    document.getElementById('btn-hud-home').addEventListener('click', () => this.enterHome());
    document.getElementById('btn-open-home').addEventListener('click', () => this.enterHome());
    document.getElementById('btn-home-edit').addEventListener('click', () => this.ui.openHomeEditor());
    document.getElementById('btn-home-cook').addEventListener('click', () => this.ui.openCookingModal());
    document.getElementById('btn-home-garden').addEventListener('click', () => this.ui.openGardeningModal());
    document.getElementById('btn-home-daily').addEventListener('click', () => this.ui.openDailyModal());
    document.getElementById('btn-home-exit').addEventListener('click', () => this.leaveHome());
    document.getElementById('btn-home-sleep').addEventListener('click', () => {
      this.homeSystems.startSleep();
      const b = document.getElementById('btn-home-sleep');
      if (b) b.textContent = this.homeState.sleepPhase === 'sleeping' ? '☀️ Wake' : '🛏️ Sleep';
    });
    document.getElementById('btn-home-bedding').addEventListener('click', () => this.homeSystems.cycleBedding());
    document.getElementById('btn-home-mail').addEventListener('click', () => this.homeSystems.openMailbox());
    document.getElementById('btn-home-rest').addEventListener('click', () => this.homeSystems.relaxOnSofa());
    document.getElementById('btn-close-home').addEventListener('click', () => { this.ui.showModal(this.ui.els.homeModal, false); this.paused = false; });
    const btnCloseFridge = document.getElementById('btn-close-fridge');
    if (btnCloseFridge) btnCloseFridge.addEventListener('click', () => this.homeSystems.closeFridge());
    document.getElementById('btn-close-cooking').addEventListener('click', () => { this.ui.showModal(this.ui.els.cookingModal, false); this.paused = false; });
    document.getElementById('btn-close-garden').addEventListener('click', () => { this.ui.showModal(this.ui.els.gardeningModal, false); this.paused = false; });
    document.getElementById('btn-close-daily').addEventListener('click', () => { this.ui.showModal(this.ui.els.dailyModal, false); this.paused = false; });

    document.getElementById('btn-open-events').addEventListener('click', () => this.ui.openEventsModal());
    document.getElementById('btn-close-events').addEventListener('click', () => { this.ui.showModal(this.ui.els.eventsModal, false); this.paused = false; });

    document.getElementById('btn-open-achievements').addEventListener('click', () => this.ui.openAchievementsModal());
    document.getElementById('btn-close-ach').addEventListener('click', () => { this.ui.showModal(this.ui.els.achievementsModal, false); this.paused = false; });

    document.getElementById('btn-close-snowman').addEventListener('click', () => { this.ui.showModal(this.ui.els.snowmanModal, false); this.paused = false; });
    document.getElementById('btn-save-snowman').addEventListener('click', () => {
      this.snowmanConfig.hat = document.getElementById('snow-hat').value;
      this.snowmanConfig.scarf = document.getElementById('snow-scarf').value;
      this.ui.showModal(this.ui.els.snowmanModal, false);
      this.paused = false;
      this.particles.spawnBurst(this.soufiane.x + 8, this.soufiane.y, 'heart', 8);
      this.audio.playHeart('golden');
      this.ui.toast('Built a cozy snowman together! ☃️');
      this.solveRegionMystery('frosted_village');
    });

    document.getElementById('btn-close-const').addEventListener('click', () => { this.ui.showModal(this.ui.els.constellationModal, false); this.paused = false; });
    document.getElementById('btn-close-postgame').addEventListener('click', () => { this.ui.showModal(this.ui.els.postgameModal, false); this.paused = false; });

    document.getElementById('btn-hud-memories').addEventListener('click', () => this.ui.openMemoriesAlbum());
    document.getElementById('btn-open-memories').addEventListener('click', () => this.ui.openMemoriesAlbum());
    document.getElementById('btn-close-memories').addEventListener('click', () => {
      this.ui.showModal(this.ui.els.memoriesModal, false);
      if (this.inGame) this.paused = false;
    });

    document.getElementById('btn-open-custom').addEventListener('click', () => this.ui.openCustomization());
    document.getElementById('btn-close-custom').addEventListener('click', () => {
      this.ui.showModal(this.ui.els.customModal, false);
      if (this.inGame) this.paused = false;
    });

    document.getElementById('btn-open-pet').addEventListener('click', () => this.ui.openPetManager());
    document.getElementById('btn-close-pet').addEventListener('click', () => { this.ui.showModal(this.ui.els.petModal, false); this.paused = false; });
    document.getElementById('btn-pet-rename').addEventListener('click', () => {
      const val = document.getElementById('pet-name-input').value.trim();
      if (val) { this.petData.name = val; this.saveCurrentGame(); this.ui.toast(`Pet renamed to ${val}! 🐾`); }
    });
    document.getElementById('pet-rest-select').addEventListener('change', (e) => { this.petData.restSpot = e.target.value; this.saveCurrentGame(); });
    document.getElementById('btn-pet-treat').addEventListener('click', () => {
      this.pet.reactHappy();
      this.dailyTasks.fedPet = true;
      this.audio.playPetHappy();
      this.particles.spawnBurst(this.pet.x + 6, this.pet.y, 'heart', 6);
      const done = this.quests.updateProgress('sq_pet_treat', 1);
      if (done) this.ui.toast(`Side Quest Complete: ${done.title}! 🎉`);
      else this.ui.toast(`${this.petData.name} loved the Starlight Berry! 🍓`);
      this.saveCurrentGame();
    });
    document.getElementById('btn-pet-fetch').addEventListener('click', () => {
      this.ui.showModal(this.ui.els.petModal, false);
      this.paused = false;
      this.pet.playFetch(this.getActiveChar());
      this.audio.playPetHappy();
      this.ui.toast(`Played fetch with ${this.petData.name}! 🧶`);
    });

    document.getElementById('btn-hud-minigames').addEventListener('click', () => this.ui.openMiniGameHub());
    document.getElementById('btn-open-minigames').addEventListener('click', () => this.ui.openMiniGameHub());
    document.getElementById('btn-close-mghub').addEventListener('click', () => { this.ui.showModal(this.ui.els.mgHubModal, false); this.paused = false; });
    document.querySelectorAll('.mg-launch').forEach((btn) => {
      btn.addEventListener('click', () => { this.ui.showModal(this.ui.els.mgHubModal, false); this.minigames.open(btn.dataset.mg); });
    });

    document.getElementById('btn-close-save-viewer').addEventListener('click', () => this.ui.showModal(this.ui.els.saveViewerModal, false));

    document.getElementById('hud-quest-pill').addEventListener('click', () => { this.paused = true; this.ui.renderQuestJournal(); this.ui.showModal(this.ui.els.questModal, true); });
    document.getElementById('btn-open-quests').addEventListener('click', () => { this.ui.showModal(this.ui.els.pauseModal, false); this.ui.renderQuestJournal(); this.ui.showModal(this.ui.els.questModal, true); });
    document.getElementById('btn-close-quests').addEventListener('click', () => { this.ui.showModal(this.ui.els.questModal, false); this.paused = false; });

    const openInv = () => { this.paused = true; this.ui.showModal(this.ui.els.pauseModal, false); this.ui.renderInventory(); this.ui.showModal(this.ui.els.inventoryModal, true); };
    document.getElementById('btn-hud-inventory').addEventListener('click', openInv);
    document.getElementById('btn-open-inventory').addEventListener('click', openInv);
    document.getElementById('btn-close-inventory').addEventListener('click', () => { this.ui.showModal(this.ui.els.inventoryModal, false); this.paused = false; });

    document.getElementById('btn-call-companion').addEventListener('click', () => {
      this.audio.unlock();
      this.companionAI.callCloser();
      this.particles.spawnEmote(this.getCompanion(), 'love');
      this.ui.toast(`Called ${this.getCompanion().name} closer! 💞`);
    });

    const emotePicker = this.ui.els.emotePicker;
    document.getElementById('btn-emote-menu').addEventListener('click', () => emotePicker.classList.toggle('hidden'));
    emotePicker.querySelectorAll('.emote-btn').forEach((btn) => {
      btn.addEventListener('click', () => { this.interactions.triggerEmote(this.getActiveChar(), btn.dataset.emote); emotePicker.classList.add('hidden'); });
    });

    const closePicker = () => emotePicker.classList.add('hidden');
    document.getElementById('btn-ctx-holdhands').addEventListener('click', () => { closePicker(); this.interactions.triggerHoldHands(this.getActiveChar(), this.getCompanion()); });
    document.getElementById('btn-ctx-forehead').addEventListener('click', () => { closePicker(); this.interactions.triggerForeheadKiss(this.getActiveChar(), this.getCompanion()); });
    document.getElementById('btn-ctx-comfort').addEventListener('click', () => { closePicker(); this.interactions.triggerComfort(this.getActiveChar(), this.getCompanion()); });
    document.getElementById('btn-ctx-sit').addEventListener('click', () => { closePicker(); this.interactions.triggerSitTogether(this.getActiveChar(), this.getCompanion()); });
    document.getElementById('btn-ctx-flower').addEventListener('click', () => { closePicker(); this.interactions.triggerGiveFlower(this.getActiveChar(), this.getCompanion()); });
    document.getElementById('btn-ctx-wave').addEventListener('click', () => { closePicker(); this.interactions.triggerWave(this.getActiveChar(), this.getCompanion()); });
    document.getElementById('btn-ctx-letter').addEventListener('click', () => { closePicker(); this.interactions.triggerReadLetter(); });
    document.getElementById('btn-ctx-pet').addEventListener('click', () => {
      closePicker();
      this.pet.reactHappy();
      this.audio.playPetHappy();
      this.particles.spawnBurst(this.pet.x + 6, this.pet.y, 'heart', 5);
      this.ui.toast(`Petted ${this.petData.name}! 🐾`);
    });

    document.getElementById('btn-mute').addEventListener('click', () => {
      this.audio.unlock();
      this.settings.muted = !this.settings.muted;
      this.audio.applyVolumes();
      saveSettings(this.settings);
      this.ui.refreshHUD();
    });

    document.getElementById('btn-pause').addEventListener('click', () => this.togglePause());
    document.getElementById('btn-resume').addEventListener('click', () => this.togglePause());

    document.getElementById('btn-char-select').addEventListener('click', () => { this.ui.showModal(this.ui.els.pauseModal, false); this.ui.showModal(this.ui.els.charModal, true); });
    document.getElementById('btn-select-soufiane').addEventListener('click', () => { this.activeCharId = 'soufiane'; this.ui.showModal(this.ui.els.charModal, false); this.paused = false; this.ui.refreshHUD(); });
    document.getElementById('btn-select-marwa').addEventListener('click', () => { this.activeCharId = 'marwa'; this.ui.showModal(this.ui.els.charModal, false); this.paused = false; this.ui.refreshHUD(); });
    document.getElementById('btn-close-char').addEventListener('click', () => { this.ui.showModal(this.ui.els.charModal, false); this.paused = false; });

    const modAct = (fn) => { this.ui.showModal(this.ui.els.charModal, false); this.paused = false; fn(); };
    document.getElementById('btn-mod-hug').addEventListener('click', () => modAct(() => this.interactions.triggerHug(this.getActiveChar(), this.getCompanion())));
    document.getElementById('btn-mod-kiss').addEventListener('click', () => modAct(() => this.interactions.triggerKiss(this.getActiveChar(), this.getCompanion())));
    document.getElementById('btn-mod-forehead').addEventListener('click', () => modAct(() => this.interactions.triggerForeheadKiss(this.getActiveChar(), this.getCompanion())));
    document.getElementById('btn-mod-blow').addEventListener('click', () => modAct(() => this.interactions.triggerBlowKiss(this.getActiveChar(), this.getCompanion())));
    document.getElementById('btn-mod-dance').addEventListener('click', () => modAct(() => this.interactions.triggerDance(this.getActiveChar(), this.getCompanion())));
    document.getElementById('btn-mod-hold').addEventListener('click', () => modAct(() => this.interactions.triggerHoldHands(this.getActiveChar(), this.getCompanion())));
    document.getElementById('btn-mod-sit').addEventListener('click', () => modAct(() => this.interactions.triggerSitTogether(this.getActiveChar(), this.getCompanion())));
    document.getElementById('btn-mod-flower').addEventListener('click', () => modAct(() => this.interactions.triggerGiveFlower(this.getActiveChar(), this.getCompanion())));

    document.getElementById('btn-pause-settings').addEventListener('click', () => { this.ui.showModal(this.ui.els.pauseModal, false); this.syncSettingsInputs(); this.ui.showModal(this.ui.els.settingsModal, true); });
    document.getElementById('btn-pause-dev').addEventListener('click', () => {
      this.settings.devMode = true;
      saveSettings(this.settings);
      this.devTools.syncHudVisibility();
      this.ui.refreshHUD();
      this.ui.showModal(this.ui.els.pauseModal, false);
      this.ui.showModal(this.ui.els.devPanel, true);
    });
    document.getElementById('btn-save-game').addEventListener('click', () => { this.saveCurrentGame(); refreshContinue(); this.ui.toast('Adventure saved! 💾'); });
    document.getElementById('btn-return-menu').addEventListener('click', () => {
      this.saveCurrentGame();
      refreshContinue();
      this.inGame = false;
      this.paused = true;
      this.engine.stop();
      this.ui.closeAllModals();
      this.ui.showScreen('menu');
    });

    document.getElementById('btn-confirm-yes').addEventListener('click', () => { const cb = this.ui.confirmCallback; this.ui.showModal(this.ui.els.confirmModal, false); if (cb) cb(); });
    document.getElementById('btn-confirm-no').addEventListener('click', () => this.ui.showModal(this.ui.els.confirmModal, false));

    this.bindSettingsInputs(refreshContinue);
  }

  syncSettingsInputs() {
    document.getElementById('set-master-vol').value = this.settings.masterVolume;
    document.getElementById('set-music-vol').value = this.settings.musicVolume;
    document.getElementById('set-sfx-vol').value = this.settings.sfxVolume;
    document.getElementById('set-ambient-vol').value = this.settings.ambientVolume ?? 0.55;
    document.getElementById('set-music-toggle').checked = this.settings.musicEnabled;
    document.getElementById('set-gfx-quality').value = this.settings.gfxQuality;
    document.getElementById('set-anim-quality').value = this.settings.animQuality;
    document.getElementById('set-joy-pos').value = this.settings.joySide;
    document.getElementById('set-joy-size').value = this.settings.joySize;
    document.getElementById('set-btn-size').value = this.settings.btnSize;
    document.getElementById('set-btn-opacity').value = this.settings.ctrlOpacity;
    document.getElementById('set-hud-vis').checked = this.settings.hudVisible;
    document.getElementById('set-dev-toggle').checked = this.settings.devMode;
    document.getElementById('set-text-speed').value = this.settings.textSpeed || 'normal';
    document.getElementById('set-ui-scale').value = String(this.settings.uiScale || 1);
    document.getElementById('set-text-size').value = this.settings.textSize || 'normal';
    document.getElementById('set-high-contrast').checked = Boolean(this.settings.highContrast);
    document.getElementById('set-reduced-motion').checked = Boolean(this.settings.reducedMotion);
    document.getElementById('set-screen-shake').checked = this.settings.screenShake !== false;
  }

  bindSettingsInputs(refreshContinue) {
    const update = () => {
      this.settings.masterVolume = parseFloat(document.getElementById('set-master-vol').value);
      this.settings.musicVolume = parseFloat(document.getElementById('set-music-vol').value);
      this.settings.sfxVolume = parseFloat(document.getElementById('set-sfx-vol').value);
      this.settings.ambientVolume = parseFloat(document.getElementById('set-ambient-vol').value);
      this.settings.musicEnabled = document.getElementById('set-music-toggle').checked;
      this.settings.gfxQuality = document.getElementById('set-gfx-quality').value;
      this.settings.animQuality = document.getElementById('set-anim-quality').value;
      this.settings.joySide = document.getElementById('set-joy-pos').value;
      this.settings.joySize = parseInt(document.getElementById('set-joy-size').value, 10);
      this.settings.btnSize = parseInt(document.getElementById('set-btn-size').value, 10);
      this.settings.ctrlOpacity = parseFloat(document.getElementById('set-btn-opacity').value);
      this.settings.hudVisible = document.getElementById('set-hud-vis').checked;
      this.settings.devMode = document.getElementById('set-dev-toggle').checked;
      this.settings.textSpeed = document.getElementById('set-text-speed').value;
      this.settings.uiScale = parseFloat(document.getElementById('set-ui-scale').value) || 1;
      this.settings.textSize = document.getElementById('set-text-size').value;
      this.settings.highContrast = document.getElementById('set-high-contrast').checked;
      this.settings.reducedMotion = document.getElementById('set-reduced-motion').checked;
      this.settings.screenShake = document.getElementById('set-screen-shake').checked;
      this.applyVisualSettings();

      saveSettings(this.settings);
      this.audio.applyVolumes();
      this.mobileControls.applySettings(this.settings);
      this.devTools.syncHudVisibility();
      this.ui.refreshHUD();
    };

    [
      'set-master-vol', 'set-music-vol', 'set-sfx-vol', 'set-ambient-vol', 'set-music-toggle',
      'set-gfx-quality', 'set-anim-quality', 'set-joy-pos', 'set-joy-size',
      'set-btn-size', 'set-btn-opacity', 'set-hud-vis', 'set-dev-toggle', 'set-text-speed', 'set-ui-scale', 'set-text-size', 'set-high-contrast', 'set-reduced-motion', 'set-screen-shake'
    ].forEach((id) => {
      document.getElementById(id).addEventListener('input', update);
      document.getElementById(id).addEventListener('change', update);
    });

    document.getElementById('btn-close-settings').addEventListener('click', () => {
      this.ui.showModal(this.ui.els.settingsModal, false);
      if (this.inGame) this.paused = false;
    });

    document.getElementById('btn-reset-save').addEventListener('click', () => {
      this.ui.confirm('Reset Save Data?', 'Are you sure you want to clear your saved adventure?', () => {
        clearSaveGame();
        refreshContinue();
        if (this.inGame) this.resetAllProgress();
        else this.ui.toast('Save data cleared');
      });
    });
  }

  applyVisualSettings() {
    document.documentElement.style.setProperty('--ui-scale', String(this.settings.uiScale || 1));
    document.body.classList.toggle('text-large', this.settings.textSize === 'large');
    document.body.classList.toggle('high-contrast', Boolean(this.settings.highContrast));
    document.body.classList.toggle('reduced-motion', Boolean(this.settings.reducedMotion));
    if (this.dialogue) this.dialogue.setTextSpeed(this.settings.textSpeed || 'normal');
  }

  update(dt) {
    if (this.paused) return;
    this.playTimeSeconds += dt;
    this.lifeSim.updateGarden(dt);

    const active = this.getActiveChar();
    const companion = this.getCompanion();
    const mapW = this.world.widthPx;
    const mapH = this.world.heightPx;

    if (this.homeSystems && typeof this.homeSystems.update === 'function') this.homeSystems.update(dt);
    const homeLocked = this.inHome && this.homeSystems && this.homeSystems.isLocked();
    if (!this.dialogue.isOpen() && !homeLocked) {
      const kb = this.keyboard.getVector();
      const mb = this.mobileControls.getVector();
      const vx = kb.x !== 0 ? kb.x : mb.x;
      const vy = kb.y !== 0 ? kb.y : mb.y;

      active.move(vx, vy, dt, this.world, this.devTools.speedMult, this.devTools.godMode);
      if (!this.mp || !this.mp.active) this.companionAI.update(companion, active, dt, this.world, this.devTools.speedMult);

      if (this.inHome) {
        if (this.doorCooldown > 0) this.doorCooldown -= dt;
        const cmap = this.world.maps[this.world.currentMap];
        if (cmap && cmap.doors && this.doorCooldown <= 0) {
          const ax = active.x + 8;
          const ay = active.y + 10;
          for (const d of cmap.doors) {
            if (ax >= d.x && ax <= d.x + d.w && ay >= d.y && ay <= d.y + d.h) {
              this.enterHome(d.target, true);
              break;
            }
          }
        }
        const locEl = document.getElementById('hud-location');
        if (locEl) {
          if (this.homeArea === 'cottage_interior') {
            const room = getCottageRoomAt(Math.floor((active.x + 8) / 16), Math.floor((active.y + 8) / 16));
            locEl.textContent = room ? `${room.icon} ${room.name}` : '🏡 Cottage';
          } else {
            locEl.textContent = '🏡 Cottage Yard';
          }
        }
      }
    }

    this.pet.update(dt, active, this.world, this.inHome, this.petData.restSpot, this);
    // Update Stage 4 Wishing Fountain restoration state machine & persist upon completion
    if (this.world.isStage4HQActive()) {
      const prevFnt = this.world.stage4HQ.fountainState;
      this.world.stage4HQ.updateFountain(dt, this.world);
      if (prevFnt !== 'FULL_IDLE' && this.world.stage4HQ.fountainState === 'FULL_IDLE') {
        this.interactions.checkStage4Progress();
        this.ui.toast('The Wishing Fountain is restored! 💧✨');
      }
    }
    // Update Stage 3 Romantic Boat Journey cinematic & lock manual movement during crossing
    if (this.world.isStage3HQActive() && this.world.stage3HQ.isBoatJourneyActive()) {
      this.world.stage3HQ.updateBoatJourney(dt, this);
      this.particles.update(dt, this.world.widthPx, this.world.heightPx, this.settings.animQuality);
      return;
    }
    this.livingWorld.update(dt, this);
    this.interactions.update(dt);

    if (!this.inHome && !this.world.currentRegion) {
      const picked = this.collectibles.checkPickup(active, this.world.currentStage);
      if (picked) {
        this.audio.playHeart(picked.kind);
        if (this.mp && this.mp.active) this.mp.reportCollect(picked);
        this.particles.spawnBurst(picked.x + 4, picked.y + 4, picked.kind === 'golden' ? 'gold' : 'heart', 8);
        if (picked.itemType === 'heart') this.inventory.add('heart_gem', 1);
        else if (picked.itemType === 'lantern_frag') this.inventory.add('lantern_frag', 1);
        else if (picked.itemType === 'wish_flower') this.inventory.add('wish_flower', 1);

        if (this.world.currentStage === 1) {
          const s1H = this.collectibles.items.filter((i) => i.stage === 1 && i.collected).length;
          this.quests.updateProgress('mq_s1', Math.min(3, s1H));
        } else if (this.world.currentStage === 2) {
          this.interactions.checkStage2Progress();
        } else if (this.world.currentStage === 3) {
          const lF = this.collectibles.items.filter((i) => i.stage === 3 && i.itemType === 'lantern_frag' && i.collected).length;
          this.quests.updateProgress('mq_s3', lF);
        }
        this.achievements.evaluate();
        this.ui.refreshHUD();
        this.saveCurrentGame();
      }
    }

    this.particles.update(dt, mapW, mapH, this.settings.animQuality);
    this.camera.follow(active.x + 8, active.y + 8, mapW, mapH, dt);
    if (this.mp) this.mp.update(dt);
    this.devTools.updateHUD(this.engine.fps);
  }

  render(ctx, time) {
    const cam = this.camera.getRenderOffset();
    this.world.draw(ctx, cam.x, cam.y, time, this.devTools.showCollision);
    if (!this.inHome && !this.world.currentRegion) {
      this.collectibles.draw(ctx, cam.x, cam.y, this.world.currentStage, time);
    }

    const depthItems = [
      ...this.world.getDepthRenderables(),
      ...((this.inHome && this.homeState && (this.homeState.showerPhase === 'closed' || this.homeState.sleepPhase === 'sleeping')) ? [] : [this.soufiane, this.marwa]).map((c) => ({
        ySort: c.y + 16,
        draw: () => {
          this.sprites.drawCharacter(ctx, c, cam.x, cam.y, time);
          if (this.devTools.showHitboxes) {
            const hb = c.getHitbox();
            ctx.strokeStyle = '#7bed9f';
            ctx.strokeRect(Math.round(hb.x - cam.x) + 0.5, Math.round(hb.y - cam.y) + 0.5, hb.w, hb.h);
          }
        }
      })),
      {
        ySort: this.pet.y + 12,
        draw: () => this.pet.draw(ctx, cam.x, cam.y, this.petData.cosmetic)
      }
    ].sort((a, b) => a.ySort - b.ySort);

    for (const item of depthItems) {
      item.draw(ctx, cam.x, cam.y, time);
    }
    this.world.drawForeground(ctx, cam.x, cam.y, time);

    this.particles.draw(ctx, cam.x, cam.y, this.world.magicUnlocked, 'island', this.settings.animQuality);

    if (!this.inHome) {
      this.livingWorld.drawAtmosphere(ctx, this.settings.gfxQuality);
    }
  }

  startMenuBackground() {
    const mc = document.getElementById('menu-bg-canvas');
    if (!mc) return;
    const mctx = mc.getContext('2d', { alpha: true });
    const petals = Array.from({ length: 24 }, (_, i) => ({
      x: (i * 37) % 384,
      y: (i * 29) % 216,
      vx: -8 - (i % 5) * 2,
      vy: 10 + (i % 4) * 3,
      sz: 2 + (i % 3)
    }));
    const drawMenuBg = (now) => {
      if (this.inGame) { requestAnimationFrame(drawMenuBg); return; }
      const t = now / 1000;
      if (document.body.classList.contains('ui-v50')) {
        mctx.imageSmoothingEnabled = false;
        const cx = Math.round(14 * 16 - 192 + Math.sin(t * 0.25) * 20);
        const cy = Math.round(12 * 16 - 108 + Math.cos(t * 0.2) * 10);
        this.world.draw(mctx, cx, cy, t, false);
        this.sprites.drawCharacter(mctx, { id: 'soufiane', x: 14 * 16, y: 13 * 16, dir: 'e', animState: 'idle', animTimer: 0 }, cx, cy, t);
        this.sprites.drawCharacter(mctx, { id: 'marwa', x: 15 * 16, y: 13 * 16, dir: 'w', animState: 'idle', animTimer: 0 }, cx, cy, t);
      } else {
        mctx.clearRect(0, 0, 384, 216);
        petals.forEach((pt, idx) => {
          const px = ((pt.x + t * pt.vx) % 384 + 384) % 384;
          const py = ((pt.y + t * pt.vy) % 216 + 216) % 216;
          mctx.fillStyle = idx % 4 === 0 ? 'rgba(255, 227, 142, 0.78)' : 'rgba(255, 182, 206, 0.8)';
          mctx.beginPath();
          mctx.ellipse(px, py, pt.sz, pt.sz * 0.6, t + idx, 0, Math.PI * 2);
          mctx.fill();
        });
      }
      requestAnimationFrame(drawMenuBg);
    };
    requestAnimationFrame(drawMenuBg);
  }

  registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  handleVisibility() {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.inGame && !this.paused) this.saveCurrentGame();
      if (!document.hidden && this.audio.ctx && this.audio.ctx.state === 'suspended') {
        this.audio.ctx.resume().catch(() => {});
      }
    });
  }

  bindMultiplayerUI() {
    const openBtn = document.getElementById('btn-play-together');
    const closeBtn = document.getElementById('btn-mp-close');
    const soloBtn = document.getElementById('btn-mp-solo');
    const urlInput = document.getElementById('mp-server-url');
    const createBtn = document.getElementById('btn-mp-create');
    const joinBtn = document.getElementById('btn-mp-join');
    const joinInput = document.getElementById('mp-join-code');
    const recBtn = document.getElementById('btn-mp-reconnect');
    const copyBtn = document.getElementById('btn-mp-copy');
    const startBtn = document.getElementById('btn-mp-start');
    const invAcc = document.getElementById('btn-mp-invite-accept');
    const invDec = document.getElementById('btn-mp-invite-decline');

    if (urlInput) {
      urlInput.value = this.mp.serverUrl;
      urlInput.addEventListener('change', () => this.mp.setServerUrl(urlInput.value));
    }
    if (openBtn) openBtn.addEventListener('click', () => { this.audio.unlock(); this.mp.openLobbyModal(); });
    if (closeBtn) closeBtn.addEventListener('click', () => this.mp.closeLobbyModal());
    if (soloBtn) soloBtn.addEventListener('click', () => { this.mp.leaveWorld(); this.mp.closeLobbyModal(); });
    if (createBtn) createBtn.addEventListener('click', async () => {
      try {
        if (urlInput) this.mp.setServerUrl(urlInput.value);
        await this.mp.createWorld('Our Little World');
        this.mp.updateLobbyUI();
      } catch (e) {
        const s = document.getElementById('mp-status-text');
        if (s) s.textContent = e.message;
      }
    });
    if (joinBtn) joinBtn.addEventListener('click', async () => {
      try {
        if (urlInput) this.mp.setServerUrl(urlInput.value);
        await this.mp.joinWorld(joinInput ? joinInput.value : '');
        this.mp.updateLobbyUI();
      } catch (e) {
        const s = document.getElementById('mp-status-text');
        if (s) s.textContent = e.message;
      }
    });
    if (recBtn) recBtn.addEventListener('click', async () => {
      try {
        if (urlInput) this.mp.setServerUrl(urlInput.value);
        await this.mp.reconnect();
        this.mp.updateLobbyUI();
      } catch (e) {
        const s = document.getElementById('mp-status-text');
        if (s) s.textContent = e.message;
      }
    });
    if (copyBtn) copyBtn.addEventListener('click', () => {
      if (this.mp.inviteCode && navigator.clipboard) {
        navigator.clipboard.writeText(this.mp.inviteCode).catch(() => {});
        const s = document.getElementById('mp-status-text');
        if (s) s.textContent = `Copied ${this.mp.inviteCode}!`;
      }
    });
    if (startBtn) startBtn.addEventListener('click', () => this.mp.enterGame());
    if (invAcc) invAcc.addEventListener('click', () => this.mp.respondInvite(true));
    if (invDec) invDec.addEventListener('click', () => this.mp.respondInvite(false));
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.heartQuest = new HeartQuestApp();
});
