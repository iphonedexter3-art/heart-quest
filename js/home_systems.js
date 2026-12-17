import { RECIPES, GARDEN_SEEDS } from './lifesim.js';
import { BEDDING_VARIANTS } from './maps/cottage_hq_home.js';

export const DEFAULT_HOME_MAIL = [
  {
    id: 'mail_guardian_welcome',
    from: 'Island Guardian',
    subject: 'Welcome Home',
    icon: '💌',
    body: '“Some places are not simply built. They are waiting to become home. May every morning here begin warmly.”',
    reward: { seed_rose: 2, berry_ing: 2, flour_ing: 2, milk_ing: 2 },
    read: false,
    claimed: false
  },
  {
    id: 'mail_garden_gift',
    from: 'Garden Spirit',
    subject: 'First Harvest Seeds',
    icon: '🌷',
    body: 'A little bundle of tomato, strawberry, and rose seeds for your raised garden beds outside!',
    reward: { seed_tomato: 2, seed_strawberry: 2, seed_wish: 2 },
    read: false,
    claimed: false
  }
];

export const FRIDGE_CATALOG = [
  { id: 'milk', name: 'Fresh Milk', icon: '🥛', cat: 'drink', desc: 'Cold farm milk for tea & baking.' },
  { id: 'eggs', name: 'Farm Eggs', icon: '🥚', cat: 'ingredient', desc: 'Fresh speckled eggs for omelettes.' },
  { id: 'cheese', name: 'Cheddar Cheese', icon: '🧀', cat: 'ingredient', desc: 'Warm, creamy cottage cheese.' },
  { id: 'butter', name: 'Sweet Butter', icon: '🧈', cat: 'ingredient', desc: 'Churned butter for pancakes & toast.' },
  { id: 'strawberries', name: 'Strawberries', icon: '🍓', cat: 'fruit', desc: 'Sun-ripened garden berries.' },
  { id: 'apples', name: 'Orchard Apples', icon: '🍎', cat: 'fruit', desc: 'Crisp red apples from the courtyard tree.' },
  { id: 'carrots', name: 'Sweet Carrots', icon: '🥕', cat: 'veggie', desc: 'Crunchy carrots for soup & snacks.' },
  { id: 'tomatoes', name: 'Vine Tomatoes', icon: '🍅', cat: 'veggie', desc: 'Juicy tomatoes for herb pasta.' },
  { id: 'bread', name: 'Country Bread', icon: '🍞', cat: 'food', desc: 'Soft baked sourdough loaf.' },
  { id: 'flour', name: 'Stone Flour', icon: '🌾', cat: 'ingredient', desc: 'Pantry baking flour.' },
  { id: 'juice', name: 'Peach Juice', icon: '🧃', cat: 'drink', desc: 'Chilled sparkling peach nectar.' },
  { id: 'leftover_pasta', name: 'Herb Pasta', icon: '🍝', cat: 'meal', desc: 'Homemade pasta saved for later.' }
];

export const DEFAULT_FRIDGE_INVENTORY = {
  milk: 3,
  eggs: 6,
  cheese: 2,
  butter: 2,
  strawberries: 4,
  apples: 3,
  carrots: 2,
  tomatoes: 3,
  bread: 2,
  flour: 3,
  juice: 2,
  leftover_pasta: 1
};

export const FRIDGE_RECIPES = [
  { id: 'omelette', name: 'Cozy Omelette', icon: '🍳', requires: { eggs: 2, cheese: 1 }, desc: 'Fluffy shared breakfast omelette.' },
  { id: 'pasta', name: 'Herb Pasta', icon: '🍝', requires: { tomatoes: 1, flour: 1, butter: 1 }, desc: 'Warm herbed pasta with butter.' },
  { id: 'berry_toast', name: 'Strawberry Toast', icon: '🍓', requires: { bread: 1, strawberries: 2, butter: 1 }, desc: 'Sweet morning toast for two.' },
  { id: 'apple_juice', name: 'Spiced Apple Sip', icon: '🍎', requires: { apples: 1, milk: 1 }, desc: 'Comforting warm cottage drink.' }
];

export const WARDROBE_OUTFITS = [
  { id: 'cozy_teal', name: 'Cozy Meadow', soufiane: '#2f8f83', marwa: '#f48fb1' },
  { id: 'sunset_knit', name: 'Sunset Knit', soufiane: '#c87058', marwa: '#f6bd60' },
  { id: 'sage_cottage', name: 'Sage Cottage', soufiane: '#6b9080', marwa: '#a4c3b2' },
  { id: 'starlight_pj', name: 'Starlight PJs', soufiane: '#5c6bc0', marwa: '#b39ddb' }
];

export const BOOK_EXCERPTS = [
  { title: 'The Quiet Meadow Almanac', text: '“Plant wish flowers after a gentle rain, and keep warm tea ready for whoever arrives tired.”' },
  { title: 'Recipes for Two', text: '“The secret to a fluffy omelette is two farm eggs, a little patience, and sharing the warmest half.”' },
  { title: 'Notes from the Shrine', text: '“Every hearth stays brightest when two hearts tend it together.”' }
];

export class HomeSystems {
  constructor(app) {
    this.app = app;
    this.showerCooldown = 0;
    this._showerTimer = null;
    this._fridgeTimer = null;
    this.activeInteraction = null; // null | 'fridge' | 'shower' | 'dining' | 'sofa' | 'sleep' | 'wardrobe' | 'kettle'
    this.ensureState();
  }

  ensureState() {
    const a = this.app;
    if (!a.homeState) {
      a.homeState = {
        sleepPhase: 'awake', // awake | sleeping
        lampsOn: true,
        bedding: 'blush',
        cooking: false,
        washing: false,
        kettleOn: false,
        fridgeOpen: false,
        fridgeOpenAnim: 0, // 0..1
        wardrobeOpen: false,
        outfitId: 'cozy_teal',
        musicPlaying: true,
        servedDish: null,
        sofaScene: false,
        sofaVariation: 'tea', // tea | book | blanket | fire
        diningScene: false,
        showerPhase: 'idle', // idle | closed
        showerSteam: 0
      };
    }
    if (!a.fridgeInventory || typeof a.fridgeInventory !== 'object') {
      a.fridgeInventory = { ...DEFAULT_FRIDGE_INVENTORY };
    }
    if (!a.homeMail || !Array.isArray(a.homeMail) || a.homeMail.length === 0) {
      a.homeMail = DEFAULT_HOME_MAIL.map((m) => ({ ...m }));
    }
    if (a.inventory && a.inventory.items) {
      const starters = {
        flour_ing: 2, milk_ing: 2, berry_ing: 2, cocoa_ing: 1,
        herb_ing: 2, wish_flower: 2
      };
      Object.entries(starters).forEach(([k, v]) => {
        if ((a.inventory.items[k] || 0) === 0) a.inventory.items[k] = v;
      });
    }
  }

  isLocked() {
    return this.activeInteraction !== null && this.activeInteraction !== 'sleep';
  }

  setShowerCurtainCollision(closed) {
    const w = this.app.world;
    if (!w || !w.solidBoxes) return;
    const box = w.solidBoxes.find((b) => b.id === 'shower_curtain');
    if (box) box.closed = Boolean(closed);
  }

  toggleLamps() {
    this.ensureState();
    this.app.homeState.lampsOn = !this.app.homeState.lampsOn;
    this.app.audio.playClick();
    this.app.ui.toast(this.app.homeState.lampsOn ? 'Bedside lamps turned on 💡' : 'Bedside lamps dimmed 🌙');
    this.app.saveCurrentGame();
  }

  cycleBedding() {
    this.ensureState();
    const cur = this.app.homeState.bedding || 'blush';
    const idx = BEDDING_VARIANTS.findIndex((b) => b.id === cur);
    const next = BEDDING_VARIANTS[(idx + 1) % BEDDING_VARIANTS.length];
    this.app.homeState.bedding = next.id;
    this.app.audio.playClick();
    this.app.ui.toast(`Bedding changed to ${next.name} 🛏️`);
    this.app.saveCurrentGame();
  }

  // === SHARED BED SLEEPING & WAKE-UP SEQUENCE ===
  startSleep() {
    this.ensureState();
    const hs = this.app.homeState;
    if (hs.sleepPhase === 'sleeping') return this.wakeUp();
    if (this.activeInteraction && this.activeInteraction !== 'sofa' && this.activeInteraction !== 'dining') return false;
    hs.sleepPhase = 'sleeping';
    hs.sofaScene = false;
    hs.diningScene = false;
    this.activeInteraction = 'sleep';

    // Align characters neatly beside bed & move Mochi to lavender pet bed
    this.app.soufiane.x = 34; this.app.soufiane.y = 98; this.app.soufiane.dir = 'n';
    this.app.marwa.x = 68; this.app.marwa.y = 98; this.app.marwa.dir = 'n';
    if (this.app.pet) {
      this.app.pet.sleepAt(98, 110);
    }
    if (this.app.worldLife) {
      this.app.worldLife.timeOfDay = 'night';
    }
    const petName = (this.app.petData && this.app.petData.name) || 'Mochi';
    this.app.audio.playHeart('soft');
    this.app.ui.toast(`Sweet dreams, Soufiane, Marwa & ${petName}... 💤 (Press ACT to wake)`);
    this.app.saveCurrentGame();
    return true;
  }

  wakeUp() {
    this.ensureState();
    const hs = this.app.homeState;
    hs.sleepPhase = 'awake';
    this.activeInteraction = null;
    this.app.soufiane.x = 50; this.app.soufiane.y = 104; this.app.soufiane.dir = 's';
    this.app.marwa.x = 68; this.app.marwa.y = 104; this.app.marwa.dir = 's';
    if (this.app.pet) {
      this.app.pet.homeBehavior = 'follow';
      this.app.pet.reactStretch();
    }
    if (this.app.worldLife) {
      this.app.worldLife.timeOfDay = 'morning';
    }
    (this.app.gardenPlots || []).forEach((p) => {
      if (p.seedId && p.watered && p.stage < 3) {
        p.stage += 1;
        p.progress = 0;
        p.watered = false;
      }
    });
    this.app.audio.playHeart('magical');
    this.app.ui.toast('Good morning! The garden grew overnight ☀️🌷');
    this.app.saveCurrentGame();
    return true;
  }

  // === WHOLESOME PRIVATE SHARED SHOWER EASTER EGG ===
  startSharedShower(skipCooldown = false) {
    this.ensureState();
    const hs = this.app.homeState;
    if (this.activeInteraction && this.activeInteraction !== null) {
      if (this.activeInteraction === 'shower') return false;
      this.app.ui.toast('Finish your current activity first!');
      return false;
    }
    if (!skipCooldown && this.showerCooldown > 0) {
      this.app.ui.toast('Fresh and cozy already! Try again in a moment 🫧');
      return false;
    }

    this.activeInteraction = 'shower';
    hs.showerPhase = 'closed';
    this.setShowerCurtainCollision(true);

    // Move characters behind opaque closed curtain (never rendered exposed!)
    this.app.soufiane.x = 452; this.app.soufiane.y = 282; this.app.soufiane.dir = 'n';
    this.app.marwa.x = 466; this.app.marwa.y = 282; this.app.marwa.dir = 'n';
    if (this.app.pet) this.app.pet.restAt(416, 304, 'sit');

    this.app.audio.playHeart('soft');
    this.app.ui.toast('Warm water & steam... 🚿🫧');

    if (this._showerTimer) clearTimeout(this._showerTimer);
    this._showerTimer = setTimeout(() => {
      this.finishSharedShower();
    }, 3400);

    this.app.dialogue.start([
      { speaker: 'Marwa', expr: 'blush', text: 'Okay this warm water feels amazing after a long day.' },
      { speaker: 'Soufiane', expr: 'happy', text: 'Told you installing the cozy shower corner was a great idea!' }
    ], () => {
      if (hs.showerPhase === 'closed') this.finishSharedShower();
    });
    return true;
  }

  finishSharedShower() {
    const hs = this.app.homeState;
    if (this._showerTimer) { clearTimeout(this._showerTimer); this._showerTimer = null; }
    hs.showerPhase = 'idle';
    this.setShowerCurtainCollision(false);
    this.activeInteraction = null;
    this.showerCooldown = 12;
    this.app.soufiane.x = 420; this.app.soufiane.y = 286; this.app.soufiane.dir = 'w';
    this.app.marwa.x = 420; this.app.marwa.y = 302; this.app.marwa.dir = 'w';
    if (this.app.pet) { this.app.pet.homeBehavior = 'follow'; this.app.pet.reactHappy(); }
    this.app.ui.toast('Warm, cozy & refreshed! ✨');
    this.app.saveCurrentGame();
  }

  // === REFRIGERATOR ANIMATION & PERSISTENT "OUR FRIDGE" INVENTORY ===
  openFridge() {
    this.ensureState();
    const hs = this.app.homeState;
    if (this.activeInteraction && this.activeInteraction !== 'fridge') return false;
    this.activeInteraction = 'fridge';
    hs.fridgeOpen = true;
    hs.fridgeOpenAnim = 1;
    this.app.soufiane.dir = 'n';
    this.app.audio.playClick();
    this.renderFridgeModal();
    const modal = document.getElementById('modal-fridge');
    if (modal) modal.classList.remove('hidden');
    return true;
  }

  closeFridge() {
    this.ensureState();
    const hs = this.app.homeState;
    hs.fridgeOpen = false;
    hs.fridgeOpenAnim = 0;
    if (this.activeInteraction === 'fridge') this.activeInteraction = null;
    const modal = document.getElementById('modal-fridge');
    if (modal) modal.classList.add('hidden');
    this.app.audio.playClick();
    this.app.saveCurrentGame();
  }

  adjustFridgeItem(itemId, delta) {
    this.ensureState();
    const cur = this.app.fridgeInventory[itemId] || 0;
    const next = Math.max(0, Math.min(99, cur + delta));
    this.app.fridgeInventory[itemId] = next;
    this.app.audio.playClick();
    this.renderFridgeModal();
    this.app.saveCurrentGame();
    return next;
  }

  cookFromFridge(recipeId) {
    this.ensureState();
    const recipe = FRIDGE_RECIPES.find((r) => r.id === recipeId);
    if (!recipe) return false;
    const inv = this.app.fridgeInventory;
    for (const [k, qty] of Object.entries(recipe.requires)) {
      if ((inv[k] || 0) < qty) {
        const meta = FRIDGE_CATALOG.find((c) => c.id === k);
        this.app.ui.toast(`Need ${qty}× ${meta ? meta.name : k} in fridge!`);
        return false;
      }
    }
    // Consume real ingredient quantities from persistent fridgeInventory!
    for (const [k, qty] of Object.entries(recipe.requires)) {
      inv[k] = Math.max(0, (inv[k] || 0) - qty);
    }
    const hs = this.app.homeState;
    hs.cooking = true;
    hs.servedDish = { id: recipe.id, name: recipe.name, icon: recipe.icon };
    this.app.cookedDishes[recipe.id] = (this.app.cookedDishes[recipe.id] || 0) + 1;
    this.app.stats.mealsCooked = (this.app.stats.mealsCooked || 0) + 1;
    if (this.app.audio && this.app.audio.playCooking) this.app.audio.playCooking();
    this.app.ui.toast(`Cooked ${recipe.icon} ${recipe.name}! Served on the dining table.`);
    setTimeout(() => { hs.cooking = false; }, 1800);
    this.renderFridgeModal();
    this.app.saveCurrentGame();
    return true;
  }

  renderFridgeModal() {
    const grid = document.getElementById('fridge-items-grid');
    const recipesEl = document.getElementById('fridge-recipes-list');
    if (!grid) return;
    const inv = this.app.fridgeInventory || {};
    grid.innerHTML = FRIDGE_CATALOG.map((item) => {
      const qty = inv[item.id] || 0;
      const dim = qty === 0 ? 'opacity:0.45;' : '';
      return `
        <div class="fridge-item" style="${dim}">
          <div class="fridge-item-top">
            <span class="fridge-icon">${item.icon}</span>
            <span class="fridge-qty">×${qty}</span>
          </div>
          <div class="fridge-name">${item.name}</div>
          <div class="fridge-desc">${item.desc}</div>
          <div class="fridge-actions">
            <button type="button" class="pixel-btn small" data-fridge-dec="${item.id}">-</button>
            <button type="button" class="pixel-btn small" data-fridge-inc="${item.id}">+</button>
          </div>
        </div>
      `;
    }).join('');
    grid.querySelectorAll('[data-fridge-inc]').forEach((b) => {
      b.onclick = () => this.adjustFridgeItem(b.dataset.fridgeInc, 1);
    });
    grid.querySelectorAll('[data-fridge-dec]').forEach((b) => {
      b.onclick = () => this.adjustFridgeItem(b.dataset.fridgeDec, -1);
    });

    if (recipesEl) {
      recipesEl.innerHTML = FRIDGE_RECIPES.map((r) => {
        const can = Object.entries(r.requires).every(([k, q]) => (inv[k] || 0) >= q);
        const reqText = Object.entries(r.requires).map(([k, q]) => {
          const m = FRIDGE_CATALOG.find((c) => c.id === k);
          return `${q}${m ? m.icon : k}`;
        }).join(' ');
        return `
          <button type="button" class="pixel-btn small ${can ? 'primary' : ''}" data-fridge-cook="${r.id}" ${can ? '' : 'disabled'}>
            ${r.icon} ${r.name} (${reqText})
          </button>
        `;
      }).join('');
      recipesEl.querySelectorAll('[data-fridge-cook]').forEach((b) => {
        b.onclick = () => this.cookFromFridge(b.dataset.fridgeCook);
      });
    }
  }

  // === SHARED DINING TABLE INTERACTION ===
  startSharedDining() {
    this.ensureState();
    const hs = this.app.homeState;
    if (!hs.servedDish) {
      if ((this.app.fridgeInventory.leftover_pasta || 0) > 0) {
        this.app.fridgeInventory.leftover_pasta -= 1;
        hs.servedDish = { id: 'leftover_pasta', name: 'Herb Pasta', icon: '🍝' };
      } else {
        this.app.ui.toast('Cook a meal from the fridge or stove first! 🍳');
        return false;
      }
    }
    this.activeInteraction = 'dining';
    hs.diningScene = true;
    // Seat Soufiane & Marwa at opposite chairs around oak dining table (x:386..446, y:104..144)
    this.app.soufiane.x = 382; this.app.soufiane.y = 114; this.app.soufiane.dir = 'e';
    this.app.marwa.x = 436; this.app.marwa.y = 114; this.app.marwa.dir = 'w';
    if (this.app.pet) this.app.pet.restAt(408, 148, 'sit');

    const dish = hs.servedDish;
    this.app.audio.playHeart('magical');
    this.app.dialogue.start([
      { speaker: 'Soufiane', expr: 'happy', text: `Wait, try this bite of ${dish.name} — I think it's our best one yet.` },
      { speaker: 'Marwa', expr: 'blush', text: 'Mmm! It really is delicious. Look at Mochi waiting hopefully right there!' },
      { speaker: 'Soufiane', expr: 'happy', text: 'Happy table, happy home.' }
    ], () => {
      hs.servedDish = null;
      hs.diningScene = false;
      this.activeInteraction = null;
      if (this.app.pet) { this.app.pet.homeBehavior = 'follow'; this.app.pet.reactHappy(); }
      this.app.saveCurrentGame();
    });
    return true;
  }

  cookRecipe(recipeId) {
    this.ensureState();
    const recipe = RECIPES.find((r) => r.id === recipeId) || RECIPES[0];
    if (!recipe) return false;
    const hs = this.app.homeState;
    hs.cooking = true;
    hs.servedDish = { id: recipe.id, name: recipe.name, icon: recipe.icon };
    this.app.cookedDishes[recipe.id] = (this.app.cookedDishes[recipe.id] || 0) + 1;
    this.app.inventory.add(recipe.id, 1);
    this.app.stats.mealsCooked = (this.app.stats.mealsCooked || 0) + 1;
    if (this.app.audio && this.app.audio.playCooking) this.app.audio.playCooking();
    this.app.ui.toast(`Cooking ${recipe.icon} ${recipe.name}! Served on the table.`);
    setTimeout(() => { hs.cooking = false; }, 1800);
    this.app.saveCurrentGame();
    return true;
  }

  eatServedDish() {
    return this.startSharedDining();
  }

  brewKettleTea() {
    this.ensureState();
    const hs = this.app.homeState;
    hs.kettleOn = true;
    this.app.audio.playClick();
    this.app.ui.toast('Boiling the copper kettle for cozy tea... 🫖');
    setTimeout(() => {
      hs.kettleOn = false;
      this.app.ui.toast('Warm tea is ready! Sit on the sofa to enjoy 🍵');
    }, 2400);
  }

  washDishes() {
    this.ensureState();
    this.app.homeState.washing = true;
    this.app.audio.playClick();
    this.app.ui.toast('Washing dishes with warm bubbles... 🫧');
    setTimeout(() => { this.app.homeState.washing = false; }, 1600);
  }

  // === LIVING ROOM SOFA SITTING & FIREPLACE ===
  relaxOnSofa(variation = null) {
    this.ensureState();
    const hs = this.app.homeState;
    const vars = ['tea', 'book', 'blanket', 'fire'];
    hs.sofaVariation = variation || vars[(vars.indexOf(hs.sofaVariation) + 1) % vars.length];
    hs.sofaScene = true;
    this.activeInteraction = 'sofa';

    // Seat Soufiane & Marwa neatly together on the dusty-rose tufted sofa (x:207..265, y:92..126)
    this.app.soufiane.x = 219; this.app.soufiane.y = 98; this.app.soufiane.dir = 's';
    this.app.marwa.x = 237; this.app.marwa.y = 98; this.app.marwa.dir = 's';
    if (this.app.pet) this.app.pet.sleepAt(236, 74); // Mochi curls up cozy in front of the fireplace!

    const lines = {
      tea: 'Nothing beats warm tea on this sofa while the fireplace crackles.',
      book: 'Reading together here feels like our own quiet little chapter.',
      blanket: 'Come a little closer under the blanket — Mochi already claimed the warmest spot!',
      fire: 'The fireplace sounds so peaceful tonight... I love our little home.'
    };
    this.app.audio.playHeart('soft');
    this.app.dialogue.start([
      { speaker: 'Marwa', expr: 'blush', text: lines[hs.sofaVariation] },
      { speaker: 'Soufiane', expr: 'happy', text: 'Me too. Right here with you and Mochi is my favorite place in the world.' }
    ], () => {
      hs.sofaScene = false;
      this.activeInteraction = null;
      this.app.soufiane.x = 218; this.app.soufiane.y = 128; this.app.soufiane.dir = 's';
      this.app.marwa.x = 236; this.app.marwa.y = 128; this.app.marwa.dir = 's';
      if (this.app.pet) { this.app.pet.homeBehavior = 'follow'; this.app.pet.reactHappy(); }
    });
    return true;
  }

  // === ADDITIONAL CONNECTED HOME OBJECTS ===
  openWardrobe() {
    this.ensureState();
    const hs = this.app.homeState;
    hs.wardrobeOpen = true;
    const idx = WARDROBE_OUTFITS.findIndex((o) => o.id === (hs.outfitId || 'cozy_teal'));
    const next = WARDROBE_OUTFITS[(idx + 1) % WARDROBE_OUTFITS.length];
    hs.outfitId = next.id;
    this.app.audio.playClick();
    this.app.ui.toast(`👕 Wardrobe: Changed into ${next.name}!`);
    setTimeout(() => { hs.wardrobeOpen = false; }, 1400);
    this.app.saveCurrentGame();
    return next;
  }

  readBookshelf() {
    this.ensureState();
    this._bookIdx = ((this._bookIdx || 0) + 1) % BOOK_EXCERPTS.length;
    const book = BOOK_EXCERPTS[this._bookIdx];
    this.app.audio.playClick();
    this.app.dialogue.start([
      { speaker: 'Narrator', expr: 'happy', text: `📖 ${book.title}: ${book.text}` }
    ]);
  }

  lookInMirror() {
    this.app.audio.playHeart('soft');
    this.app.ui.toast('✨ Looking cozy and ready for a wonderful day!');
  }

  throwPetToy() {
    if (!this.app.pet) return;
    this.app.pet.playFetch(this.app.soufiane);
    this.app.audio.playClick();
    this.app.ui.toast(`🧶 Tossed yarn ball for ${(this.app.petData && this.app.petData.name) || 'Mochi'}!`);
  }

  waterAllPlots() {
    this.ensureState();
    let count = 0;
    (this.app.gardenPlots || []).forEach((p) => {
      if (p.seedId && !p.watered) {
        p.watered = true;
        count++;
      }
    });
    this.app.audio.playClick();
    this.app.ui.toast(count > 0 ? `Watered ${count} garden plots! 💧🌱` : 'All planted plots are already watered! 🌷');
    this.app.saveCurrentGame();
    return count;
  }

  plantPlot(slot, seedId = 'seed_wish') {
    this.ensureState();
    const plots = this.app.gardenPlots || [];
    const p = plots[slot];
    if (!p) return false;
    const seed = GARDEN_SEEDS.find((s) => s.id === seedId) || GARDEN_SEEDS[0];
    p.seedId = seed.id;
    p.stage = 0;
    p.progress = 0;
    p.watered = false;
    this.app.audio.playClick();
    this.app.ui.toast(`Planted ${seed.icon} ${seed.name}!`);
    this.app.saveCurrentGame();
    return true;
  }

  harvestPlot(slot) {
    this.ensureState();
    const plots = this.app.gardenPlots || [];
    const p = plots[slot];
    if (!p || !p.seedId || p.stage < 3) return false;
    const seed = GARDEN_SEEDS.find((s) => s.id === p.seedId) || GARDEN_SEEDS[0];
    const rewardId = seed.flowerId || 'wish_flower';
    this.app.inventory.add(rewardId, 2);
    p.seedId = null; p.stage = 0; p.progress = 0; p.watered = false;
    this.app.audio.playHeart('magical');
    this.app.ui.toast(`Harvested ${seed.icon} ${seed.name.replace(' Seed', '')}!`);
    this.app.saveCurrentGame();
    return true;
  }

  openMailbox() {
    this.ensureState();
    const unread = this.app.homeMail.find((m) => !m.read) || this.app.homeMail[0];
    if (!unread) {
      this.app.ui.toast('Mailbox is empty for now 💌');
      return;
    }
    unread.read = true;
    if (!unread.claimed && unread.reward) {
      unread.claimed = true;
      Object.entries(unread.reward).forEach(([k, v]) => this.app.inventory.add(k, v));
    }
    this.app.audio.playMemoryUnlock();
    this.app.dialogue.start([
      { speaker: unread.from, expr: 'happy', text: `${unread.icon} ${unread.subject}: ${unread.body}` },
      { speaker: 'Narrator', expr: 'happy', text: 'Gifts added to your cottage inventory!' }
    ]);
    this.app.saveCurrentGame();
  }

  cycleMusic() {
    this.ensureState();
    const tracks = ['Quiet Meadow', 'Whispering Forest', 'Moonlit Lake', 'Garden of Wishes', 'Heartlight Lullaby'];
    this._musicIdx = ((this._musicIdx || 0) + 1) % tracks.length;
    this.app.audio.playClick();
    this.app.ui.toast(`♪ Music Box: ${tracks[this._musicIdx]}`);
  }

  update(dt) {
    if (this.showerCooldown > 0) this.showerCooldown = Math.max(0, this.showerCooldown - dt);
  }
}
