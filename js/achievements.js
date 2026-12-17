export const ACHIEVEMENT_DEFS = [
  {
    id: 'ach_explorer',
    icon: '🧭',
    title: 'The Explorer',
    desc: 'Discover Heartlight Island and all 5 regions beyond.',
    reward: 'Explorer Title & 2 Glowing Hearts',
    check: (app) => app.discoveredRegions.size >= 6
  },
  {
    id: 'ach_memories',
    icon: '📸',
    title: 'A Thousand Memories',
    desc: 'Unlock all 5 pages in Our Little Memories.',
    reward: 'Golden Scrapbook Sticker',
    check: (app) => app.memories.size >= 5
  },
  {
    id: 'ach_photographer',
    icon: '📷',
    title: 'Little Photographer',
    desc: 'Capture 20 photographs in Photo Mode.',
    reward: 'Vintage Polaroid Frame',
    check: (app) => (app.stats.photosTaken || 0) >= 20 || app.photos.length >= 20
  },
  {
    id: 'ach_fisher',
    icon: '🎣',
    title: 'Master Fisher',
    desc: 'Catch at least 6 different fish species.',
    reward: 'Starlight Lure',
    check: (app) => Object.keys(app.fishJournal || {}).length >= 6
  },
  {
    id: 'ach_home',
    icon: '🏡',
    title: 'Home Sweet Home',
    desc: 'Decorate Our Little Home with 20 placed objects.',
    reward: 'Mini Heartlight Lamp',
    check: (app) => (app.homeData.furniture || []).length >= 20
  },
  {
    id: 'ach_pet',
    icon: '🐾',
    title: 'Best Pet Parent',
    desc: 'Unlock all 5 pet cosmetics for Mochi.',
    reward: 'Starlight Berry Basket',
    check: (app) => (app.petData.unlockedCosmetics || []).length >= 5
  },
  {
    id: 'ach_stars',
    icon: '🌌',
    title: 'Under the Stars',
    desc: 'Discover every constellation in the Starfall Highlands.',
    reward: 'Observatory Medal',
    check: (app) => app.constellationsSolved.size >= 2
  },
  {
    id: 'ach_flowers',
    icon: '🌸',
    title: 'Flower Collector',
    desc: 'Collect Whisper Blossoms, Wish Flowers, and Sky Blossoms.',
    reward: 'Spring Garden Crown',
    check: (app) =>
      app.inventory.has('forest_flower') &&
      app.inventory.has('wish_flower') &&
      app.inventory.has('sky_blossom')
  },
  {
    id: 'ach_curious',
    icon: '💎',
    title: 'The Curious Two',
    desc: 'Solve all 5 regional mysteries in The World Beyond.',
    reward: 'Preview of Chapter 2',
    check: (app) => app.regionMysteriesSolved.size >= 5
  },
  {
    id: 'ach_chef',
    icon: '🍰',
    title: 'Cozy Kitchen',
    desc: 'Cook 3 delicious dishes in Our Little Home.',
    reward: 'Chef Apron Ribbon',
    check: (app) => (app.stats.mealsCooked || 0) >= 3
  }
];

export class AchievementManager {
  constructor(app) {
    this.app = app;
    this.unlocked = new Set();
  }

  reset(savedList = []) {
    this.unlocked = new Set(savedList || []);
  }

  evaluate() {
    let newlyUnlocked = false;
    for (const def of ACHIEVEMENT_DEFS) {
      if (this.unlocked.has(def.id)) continue;
      if (def.check(this.app)) {
        this.unlocked.add(def.id);
        newlyUnlocked = true;
        this.app.audio.playAchievement();
        this.app.ui.toast(`🏆 Achievement Unlocked: ${def.title}!`);
        this.app.inventory.add('heart_gem', 1);
      }
    }
    if (newlyUnlocked) this.app.saveCurrentGame();
  }
}
