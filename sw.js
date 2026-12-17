const CACHE_NAME = 'heart-quest-v5.2.0.0';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './css/menu.css',
  './css/game.css',
  './css/mobile.css',
  './js/main.js',
  './js/engine.js',
  './js/stages.js',
  './js/regions.js',
  './js/dialogue.js',
  './js/inventory.js',
  './js/player.js',
  './js/companion.js',
  './js/world.js',
  './js/tileset.js',
  './js/maps/index.js',
  './js/maps/tile_ids.js',
  './js/maps/stage1_meadow.js',
  './js/maps/stage2_forest.js',
  './js/maps/stage3_lake.js',
  './js/maps/stage4_garden.js',
  './js/maps/stage5_shrine.js',
  './js/maps/cottage_exterior.js',
  './js/maps/cottage_interior.js',
  './js/camera.js',
  './js/collision.js',
  './js/animations.js',
  './js/particles.js',
  './js/interactions.js',
  './js/quests.js',
  './js/collectibles.js',
  './js/art_assets.js',
  './js/ui.js',
  './js/controls.js',
  './js/mobile-controls.js',
  './js/audio.js',
  './js/storage.js',
  './js/developer.js',
  './js/customization.js',
  './js/memories.js',
  './js/pet.js',
  './js/world_life.js',
  './js/home.js',
  './js/minigames.js',
  './js/photography.js',
  './js/lifesim.js',
  './js/achievements.js',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/art/backgrounds/main_menu.jpg',
  './assets/art/backgrounds/world_map.jpg',
  './assets/art/backgrounds/cottage_interior.jpg',
  './assets/art/backgrounds/scrapbook_bg.jpg',
  './assets/art/backgrounds/chapter2_mystery.jpg',
  './assets/art/portraits/soufiane.jpg',
  './assets/art/portraits/marwa.jpg',
  './assets/art/portraits/mochi.jpg',
  './assets/art/locations/heartlight_island.jpg',
  './assets/art/locations/sunset_coast.jpg',
  './assets/art/locations/frosted_village.jpg',
  './assets/art/locations/crystal_caverns.jpg',
  './assets/art/locations/starfall_highlands.jpg',
  './assets/art/locations/floating_gardens.jpg',
  './assets/art/locations/moonlit_lake.jpg',
  './assets/icons/apple-touch-icon.png',
  './assets/kenney/roguelikeSheet_transparent.png',
  './assets/kenney/maps/sample_map.json',
  './assets/kenney/maps/sample_indoor.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
