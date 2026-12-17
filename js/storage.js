const SAVE_KEY = 'heart_quest_save_v5';
const OLD_V4_KEY = 'heart_quest_save_v4';
const OLD_V3_KEY = 'heart_quest_save_v3';
const OLD_V2_KEY = 'heart_quest_save_v2';
const SETTINGS_KEY = 'heart_quest_settings_v5';

export const DEFAULT_SETTINGS = {
  masterVolume: 0.8,
  musicVolume: 0.5,
  sfxVolume: 0.8,
  ambientVolume: 0.55,
  musicEnabled: true,
  muted: false,
  gfxQuality: 'high',
  animQuality: 'high',
  joySide: 'left',
  joySize: 110,
  btnSize: 50,
  ctrlOpacity: 0.85,
  hudVisible: true,
  devMode: false,
  textSpeed: 'normal',
  uiScale: 1,
  textSize: 'normal',
  highContrast: false,
  reducedMotion: false,
  screenShake: true,
  uiVersion: '5.1'
};

export function createDefaultCustomization() {
  return {
    soufiane: {
      hairStyle: 'spiky',
      hairColor: '#3d2820',
      topColor: '#2b8a88',
      pantsColor: '#32384d',
      shoeColor: '#221c28',
      accessory: 'none',
      hat: 'none',
      outfitSet: 'default'
    },
    marwa: {
      hairStyle: 'long',
      hairColor: '#2a1b18',
      topColor: '#ff7eb3',
      pantsColor: '#cdb4db',
      shoeColor: '#43281f',
      accessory: 'ribbon',
      hat: 'none',
      outfitSet: 'default'
    }
  };
}

export function createDefaultHome() {
  return {
    unlocked: false,
    furniture: [
      { id: 'bed_cozy', cat: 'Beds', name: 'Cozy Double Bed', icon: '🛏️', x: 2 * 16, y: 2 * 16, rot: 0 },
      { id: 'sofa_pink', cat: 'Sofas', name: 'Pastel Sofa', icon: '🛋️', x: 10 * 16, y: 6 * 16, rot: 0 },
      { id: 'table_tea', cat: 'Tables', name: 'Oak Tea Table', icon: '🪑', x: 7 * 16, y: 6 * 16, rot: 0 },
      { id: 'rug_heart', cat: 'Rugs', name: 'Warm Heart Rug', icon: '🧶', x: 6 * 16, y: 7 * 16, rot: 0 },
      { id: 'plant_fern', cat: 'Plants', name: 'Potted Fern', icon: '🪴', x: 13 * 16, y: 3 * 16, rot: 0 }
    ],
    unlockedFurniture: [
      'bed_cozy', 'sofa_pink', 'table_tea', 'rug_heart', 'plant_fern',
      'lamp_warm', 'chair_wood', 'bookshelf', 'wall_art', 'crystal_mini'
    ]
  };
}

export function createDefaultPet() {
  return {
    name: 'Mochi',
    cosmetic: 'none',
    unlockedCosmetics: ['none', 'ribbon'],
    toy: 'yarn',
    unlockedToys: ['yarn'],
    restSpot: 'fireplace',
    happiness: 3
  };
}

export function createDefaultGarden() {
  return Array.from({ length: 6 }, (_, i) => ({
    slot: i,
    seedId: null,
    watered: false,
    stage: 0,
    progress: 0
  }));
}

export function createDefaultSave() {
  return {
    version: 5,
    timestamp: Date.now(),
    chapter: 1,
    currentStage: 1,
    currentRegion: null, // null = Chapter 1 stage on Heartlight Island; otherwise region id
    unlockedStage: 1,
    completedStages: [],
    chapter1Completed: false,
    inHome: false,
    activeChar: 'soufiane',
    soufiane: { x: 6 * 16, y: 13 * 16, dir: 's' },
    marwa: { x: 4 * 16, y: 13 * 16, dir: 's' },
    collectedHearts: [],
    inventory: {
      keeper_letter: 1,
      pet_treat: 2,
      berry_ing: 2,
      flour_ing: 2,
      milk_ing: 2,
      seed_wish: 2
    },
    memories: [],
    memoryDates: {},
    favoriteMemories: [],
    stickers: [],
    discoveredSecrets: [],
    discoveredRegions: ['heartlight_island'],
    fastTravelUnlocked: ['heartlight_island'],
    regionMysteriesSolved: [],
    regionFlags: {},
    constellationsSolved: [],
    snowmanConfig: { hat: 'tophat', scarf: '#ff5c8d', nose: 'carrot' },
    unlockedOutfits: ['default', 'cozy_couple'],
    unlockedAccessories: ['none', 'ribbon'],
    customization: createDefaultCustomization(),
    home: createDefaultHome(),
    pet: createDefaultPet(),
    gardenPlots: createDefaultGarden(),
    unlockedRecipes: ['strawberry_cake', 'warm_soup', 'pancakes', 'hot_chocolate'],
    cookedDishes: {},
    fishJournal: {},
    photos: [],
    achievements: [],
    activeEvent: null,
    completedEvents: [],
    dailyTasks: {
      dateKey: new Date().toISOString().slice(0, 10),
      watered: false,
      fedPet: false,
      mailbox: false,
      cooked: false,
      visited: false
    },
    minigameRecords: {
      fishingBest: 0,
      flowerBest: 0,
      hideSeekWins: 0,
      memoryMatchWins: 0,
      butterflyBest: 0,
      butterfliesCaught: []
    },
    playTimeSeconds: 0,
    stageFlags: {},
    quests: {},
    stats: { hugs: 0, kisses: 0, blowKisses: 0, dances: 0, photosTaken: 0, mealsCooked: 0 }
  };
}

export function loadSettings() {
  try {
    const raw =
      localStorage.getItem(SETTINGS_KEY) ||
      localStorage.getItem('heart_quest_settings_v4') ||
      localStorage.getItem('heart_quest_settings_v2');
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors
  }
}

export function hasSaveGame() {
  try {
    return Boolean(
      localStorage.getItem(SAVE_KEY) ||
      localStorage.getItem(OLD_V4_KEY) ||
      localStorage.getItem(OLD_V3_KEY) ||
      localStorage.getItem(OLD_V2_KEY)
    );
  } catch {
    return false;
  }
}

function migrateLegacySave(rawData) {
  const base = createDefaultSave();
  if (!rawData || typeof rawData !== 'object') return base;
  const oldMale = rawData.soufiane || rawData.dexter || base.soufiane;
  const activeChar =
    rawData.activeChar === 'marwa'
      ? 'marwa'
      : rawData.activeChar === 'dexter' || rawData.activeChar === 'soufiane'
      ? 'soufiane'
      : 'soufiane';

  return {
    ...base,
    ...rawData,
    version: 5,
    activeChar,
    soufiane: { ...base.soufiane, ...oldMale },
    marwa: { ...base.marwa, ...(rawData.marwa || {}) },
    inventory: { ...base.inventory, ...(rawData.inventory || {}) },
    customization: {
      soufiane: { ...base.customization.soufiane, ...(rawData.customization?.soufiane || {}) },
      marwa: { ...base.customization.marwa, ...(rawData.customization?.marwa || {}) }
    },
    home: { ...base.home, ...(rawData.home || {}) },
    pet: { ...base.pet, ...(rawData.pet || {}) },
    gardenPlots: Array.isArray(rawData.gardenPlots) ? rawData.gardenPlots : base.gardenPlots,
    stats: { ...base.stats, ...(rawData.stats || {}) }
  };
}

export function loadSaveGame() {
  const fallback = createDefaultSave();
  try {
    const raw5 = localStorage.getItem(SAVE_KEY);
    if (raw5) {
      const parsed = JSON.parse(raw5);
      if (parsed && typeof parsed === 'object') {
        return migrateLegacySave(parsed);
      }
    }
    const rawOld =
      localStorage.getItem(OLD_V4_KEY) ||
      localStorage.getItem(OLD_V3_KEY) ||
      localStorage.getItem(OLD_V2_KEY);
    if (rawOld) {
      const migrated = migrateLegacySave(JSON.parse(rawOld));
      saveGame(migrated);
      return migrated;
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function saveGame(data) {
  try {
    const payload = { ...data, version: 5, timestamp: Date.now() };
    localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearSaveGame() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    // Ignore
  }
}
