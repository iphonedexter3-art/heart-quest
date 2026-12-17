export const ART_ASSETS = {
  backgrounds: {
    mainMenu: 'assets/art/backgrounds/main_menu.jpg',
    worldMap: 'assets/art/backgrounds/world_map.jpg',
    scrapbook: 'assets/art/backgrounds/scrapbook_bg.jpg',
    chapter2: 'assets/art/backgrounds/chapter2_mystery.jpg',
    cottageInterior: 'assets/art/backgrounds/cottage_interior.jpg'
  },
  portraits: {
    soufiane: 'assets/art/portraits/soufiane.jpg',
    marwa: 'assets/art/portraits/marwa.jpg',
    mochi: 'assets/art/portraits/mochi.jpg'
  },
  locations: {
    heartlight_island: 'assets/art/locations/heartlight_island.jpg',
    sunset_coast: 'assets/art/locations/sunset_coast.jpg',
    frosted_village: 'assets/art/locations/frosted_village.jpg',
    crystal_caverns: 'assets/art/locations/crystal_caverns.jpg',
    starfall_highlands: 'assets/art/locations/starfall_highlands.jpg',
    floating_gardens: 'assets/art/locations/floating_gardens.jpg',
    moonlit_lake: 'assets/art/locations/moonlit_lake.jpg'
  }
};

export const UI_ICONS = {
  heart: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="#e65c8a" stroke="#3e2214" stroke-width="1.2" d="M8 14S2 9.8 2 5.4A3.2 3.2 0 0 1 8 3.6a3.2 3.2 0 0 1 6 1.8C14 9.8 8 14 8 14z"/></svg>',
  camera: '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><rect x="2" y="4.5" width="12" height="9" rx="1.5" fill="#d9b282" stroke="#3e2214" stroke-width="1.3"/><path fill="#b88854" stroke="#3e2214" stroke-width="1.2" d="M5.5 4.5L6.5 2.5h3l1 2z"/><circle cx="8" cy="9" r="2.5" fill="#fff4dd" stroke="#3e2214" stroke-width="1.2"/></svg>',
  map: '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path fill="#f3e1be" stroke="#3e2214" stroke-width="1.2" d="M2 3.5l4-1.5 4 1.5 4-1.5v10.5l-4 1.5-4-1.5-4 1.5z"/><path stroke="#7d4e31" stroke-width="1" d="M6 2v10.5M10 3.5V14"/></svg>',
  home: '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path fill="#f3e1be" stroke="#3e2214" stroke-width="1.2" d="M3 7.5L8 3l5 4.5V14H3z"/><path fill="#d87a56" stroke="#3e2214" stroke-width="1.2" d="M1.5 8L8 2l6.5 6"/><rect x="6.5" y="9.5" width="3" height="4.5" fill="#7d4e31"/></svg>',
  bag: '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><rect x="3" y="5" width="10" height="9" rx="2" fill="#b87644" stroke="#3e2214" stroke-width="1.2"/><path fill="none" stroke="#3e2214" stroke-width="1.3" d="M5.5 5V3.8a2.5 2.5 0 0 1 5 0V5"/><rect x="6.8" y="8" width="2.4" height="2" fill="#f3be46" stroke="#3e2214" stroke-width="0.9"/></svg>',
  pause: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="4" y="3" width="3" height="10" rx="0.8" fill="#5c3520"/><rect x="9" y="3" width="3" height="10" rx="0.8" fill="#5c3520"/></svg>',
  scroll: '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><rect x="3" y="2.5" width="10" height="11" rx="1.5" fill="#fdf3dc" stroke="#3e2214" stroke-width="1.2"/><path stroke="#7d4e31" stroke-width="1.1" d="M5.5 6h5M5.5 8.5h5M5.5 11h3.5"/></svg>',
  star: '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path fill="#f3be46" stroke="#3e2214" stroke-width="1.1" d="M8 1.8l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.6l-3.8 2 .7-4.3-3.1-3 4.3-.6z"/></svg>',
  music: '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path fill="#7d4e31" d="M6 12.2a1.8 1.8 0 1 1-1.2-1.7V4.2l7-1.5v7.5a1.8 1.8 0 1 1-1.2-1.7V5.1L6 6.1z"/></svg>',
  compass: '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="#fdf3dc" stroke="#3e2214" stroke-width="1.2"/><polygon points="8,3.5 9.6,8 8,12.5 6.4,8" fill="#e65c8a"/></svg>'
};

export const LOADING_TIPS = [
  'Some flowers only bloom at night.',
  'Your little companion Mochi may discover hidden things.',
  'Take your time. The world isn’t going anywhere.',
  'The best memories are sometimes unexpected.',
  'Hold hands or sit together to share a quiet moment anywhere.',
  'Check the mailbox at Our Little Home for sweet daily surprises.'
];

export const STAGE_ART_MAP = {
  1: ART_ASSETS.locations.heartlight_island,
  2: ART_ASSETS.locations.floating_gardens,
  3: ART_ASSETS.locations.moonlit_lake,
  4: ART_ASSETS.locations.starfall_highlands,
  5: ART_ASSETS.backgrounds.mainMenu
};

export function preloadCoreArt() {
  const urls = [
    ART_ASSETS.backgrounds.mainMenu,
    ART_ASSETS.backgrounds.worldMap,
    ART_ASSETS.backgrounds.cottageInterior,
    ART_ASSETS.portraits.soufiane,
    ART_ASSETS.portraits.marwa,
    ART_ASSETS.portraits.mochi
  ];
  urls.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

export function auditLoadedAssets() {
  const all = [
    ...Object.entries(ART_ASSETS.backgrounds).map(([k, v]) => ({ key: `bg.${k}`, src: v })),
    ...Object.entries(ART_ASSETS.portraits).map(([k, v]) => ({ key: `portrait.${k}`, src: v })),
    ...Object.entries(ART_ASSETS.locations).map(([k, v]) => ({ key: `location.${k}`, src: v }))
  ];
  return Promise.all(
    all.map(
      (item) =>
        new Promise((resolve) => {
          const img = new Image();
          img.onload = () => resolve({ ...item, ok: true, w: img.naturalWidth, h: img.naturalHeight });
          img.onerror = () => resolve({ ...item, ok: false, w: 0, h: 0 });
          img.src = item.src;
        })
    )
  );
}
