export const RECIPES = [
  { id: 'strawberry_cake', name: 'Strawberry Cake', icon: '🍰', ingredients: { berry_ing: 1, flour_ing: 1, milk_ing: 1 }, desc: 'Sweet layered cake for two.' },
  { id: 'warm_soup', name: 'Warm Cozy Soup', icon: '🍲', ingredients: { herb_ing: 1, milk_ing: 1 }, desc: 'Soothing soup by the fireplace.' },
  { id: 'pancakes', name: 'Fluffy Pancakes', icon: '🥞', ingredients: { flour_ing: 1, milk_ing: 1 }, desc: 'Golden morning pancakes.' },
  { id: 'berry_pie', name: 'Starlight Berry Pie', icon: '🥧', ingredients: { berry_ing: 2, flour_ing: 1 }, desc: 'Warm pie with glowing berries.' },
  { id: 'hot_chocolate', name: 'Hot Chocolate', icon: '☕', ingredients: { cocoa_ing: 1, milk_ing: 1 }, desc: 'Rich winter cocoa.' },
  { id: 'flower_cookies', name: 'Flower Cookies', icon: '🍪', ingredients: { flour_ing: 1, wish_flower: 1 }, desc: 'Delicate petal-shaped cookies.' },
  { id: 'pasta', name: 'Herb Pasta', icon: '🍝', ingredients: { flour_ing: 1, herb_ing: 1 }, desc: 'Warm homemade pasta for two.' },
  { id: 'omelette', name: 'Fluffy Omelette', icon: '🍳', ingredients: { milk_ing: 1, herb_ing: 1 }, desc: 'Sunny cottage breakfast.' },
  { id: 'pizza', name: 'Cottage Pizza', icon: '🍕', ingredients: { flour_ing: 1, berry_ing: 1 }, desc: 'Crisp oven-baked pizza.' },
  { id: 'apple_pie', name: 'Apple Pie', icon: '🥧', ingredients: { flour_ing: 1, berry_ing: 1 }, desc: 'Warm spiced orchard pie.' },
  { id: 'tea', name: 'Blossom Tea', icon: '🍵', ingredients: { wish_flower: 1 }, desc: 'Fragrant calming tea.' }
];

export const GARDEN_SEEDS = [
  { id: 'seed_wish', name: 'Wish Flower Seed', flowerId: 'wish_flower', icon: '🌷', color: '#ff7eb3' },
  { id: 'seed_whisper', name: 'Whisper Blossom Seed', flowerId: 'forest_flower', icon: '🌸', color: '#ff9ebb' },
  { id: 'seed_coastal', name: 'Coastal Lily Seed', flowerId: 'coastal_lily', icon: '🌺', color: '#ffd166' },
  { id: 'seed_sky', name: 'Sky Blossom Seed', flowerId: 'sky_blossom', icon: '🌼', color: '#a88beb' },
  { id: 'seed_rose', name: 'Rose Seed', flowerId: 'wish_flower', icon: '🌹', color: '#ff4f7e' },
  { id: 'seed_tomato', name: 'Tomato Seed', flowerId: 'berry_ing', icon: '🍅', color: '#ff5244' },
  { id: 'seed_carrot', name: 'Carrot Seed', flowerId: 'herb_ing', icon: '🥕', color: '#ff9636' },
  { id: 'seed_strawberry', name: 'Strawberry Seed', flowerId: 'berry_ing', icon: '🍓', color: '#ff476c' }
];

export const FISH_SPECIES = [
  { id: 'silver_minnow', name: 'Silver Minnow', icon: '🐟', region: 'all', rarity: 'Common' },
  { id: 'moonlight_koi', name: 'Moonlight Koi', icon: '🐠', region: 'heartlight_island', rarity: 'Rare' },
  { id: 'sunset_snapper', name: 'Sunset Snapper', icon: '🐡', region: 'sunset_coast', rarity: 'Uncommon' },
  { id: 'coral_angelfish', name: 'Coral Angelfish', icon: '🐠', region: 'sunset_coast', rarity: 'Rare' },
  { id: 'frost_trout', name: 'Frost Trout', icon: '🐟', region: 'frosted_village', rarity: 'Uncommon' },
  { id: 'crystal_tetra', name: 'Crystal Tetra', icon: '💎', region: 'crystal_caverns', rarity: 'Rare' },
  { id: 'cloud_carp', name: 'Cloud Carp', icon: '☁️', region: 'floating_gardens', rarity: 'Legendary' },
  { id: 'star_jelly', name: 'Starlight Jelly', icon: '✨', region: 'all', rarity: 'Legendary' }
];

export const FESTIVAL_EVENTS = [
  {
    id: 'flower_festival',
    name: 'Flower Festival',
    icon: '🌸',
    location: 'Heartlight Island',
    desc: 'Cherry blossoms fill the air with festive petals and a special flower gift exchange.',
    reward: 'spring_garden'
  },
  {
    id: 'fireworks_night',
    name: 'Fireworks Night',
    icon: '🎆',
    location: 'The Sunset Coast',
    desc: 'Colorful fireworks light up the ocean sky for Soufiane and Marwa.',
    reward: 'moonlight'
  },
  {
    id: 'snowfall_celebration',
    name: 'Snowfall Celebration',
    icon: '❄️',
    location: 'The Frosted Village',
    desc: 'Warm lanterns, hot chocolate, and cheerful winter snowmen.',
    reward: 'winter_together'
  },
  {
    id: 'starlight_night',
    name: 'Starlight Night',
    icon: '🌌',
    location: 'The Starfall Highlands',
    desc: 'Shooting stars streak above the ancient observatory.',
    reward: 'heartlight_royal'
  },
  {
    id: 'pet_birthday',
    name: "Mochi's Birthday",
    icon: '🎂',
    location: 'Our Little Home',
    desc: 'Cake, party hats, and a commemorative celebration for Mochi!',
    reward: 'crown'
  }
];

export class LifeSimManager {
  constructor(app) {
    this.app = app;
  }

  updateGarden(dt) {
    for (const plot of this.app.gardenPlots) {
      if (plot.seedId && plot.watered && plot.stage < 3) {
        plot.progress += dt;
        if (plot.progress >= 12) {
          plot.progress = 0;
          plot.stage++;
          plot.watered = false;
        }
      }
    }
  }

  canCook(recipe) {
    return Object.entries(recipe.ingredients).every(([id, qty]) => (this.app.inventory.items[id] || 0) >= qty);
  }

  cook(recipeId) {
    const recipe = RECIPES.find((r) => r.id === recipeId);
    if (!recipe || !this.canCook(recipe)) return false;
    Object.entries(recipe.ingredients).forEach(([id, qty]) => this.app.inventory.remove(id, qty));
    this.app.cookedDishes[recipe.id] = (this.app.cookedDishes[recipe.id] || 0) + 1;
    this.app.inventory.add(recipe.id, 1);
    this.app.stats.mealsCooked = (this.app.stats.mealsCooked || 0) + 1;
    this.app.dailyTasks.cooked = true;
    this.app.audio.playCooking();
    this.app.achievements.evaluate();
    this.app.saveCurrentGame();
    return true;
  }

  activateEvent(eventId) {
    const ev = FESTIVAL_EVENTS.find((e) => e.id === eventId);
    if (!ev) return;
    this.app.activeEvent = eventId;
    if (!this.app.completedEvents.includes(eventId)) {
      this.app.completedEvents.push(eventId);
    }
    if (ev.id === 'pet_birthday') {
      if (!this.app.petData.unlockedCosmetics.includes('crown')) {
        this.app.petData.unlockedCosmetics.push('crown');
      }
    } else {
      this.app.unlockOutfit(ev.reward);
    }
    this.app.audio.playMemoryUnlock();
    this.app.saveCurrentGame();
    this.app.ui.toast(`${ev.icon} Festival Active: ${ev.name}!`);
  }
}
