import { TILE_SIZE } from './world.js';

export const REGION_DEFS = [
  {
    id: 'heartlight_island',
    name: 'Heartlight Island',
    icon: '🏝️',
    subtitle: 'Central Hub · Warm meadows & Our Little Home',
    desc: 'Where Soufiane and Marwa first restored the Heartlight. Home to five cozy stages, the Flower Festival, and Our Little Home.',
    unlockHint: 'Always unlocked',
    mapPos: { x: 23, y: 45 },
    theme: 'meadow',
    musicProfile: 'island',
    spawn: { soufiane: { x: 6 * 16, y: 13 * 16 }, marwa: { x: 4 * 16, y: 13 * 16 } },
    mystery: null
  },
  {
    id: 'sunset_coast',
    name: 'The Sunset Coast',
    icon: '🌅',
    subtitle: 'Golden beaches, ocean piers & coastal secrets',
    desc: 'A warm seaside bay with palm trees, seashells, wooden piers, and a quiet mat for watching the sunset together.',
    unlockHint: 'Unlocks after Stage 1 or Chapter 1',
    mapPos: { x: 28, y: 71 },
    theme: 'coast',
    musicProfile: 'coast',
    spawn: { soufiane: { x: 10.2 * 16, y: 9.2 * 16 }, marwa: { x: 8.9 * 16, y: 9.2 * 16 } },
    mystery: {
      id: 'mystery_coast',
      title: 'Star I — The Tide’s Echo',
      starName: 'Amber Star',
      clue: 'Search the hidden treasure chest on the eastern cove after gathering 3 seashells.',
      rewardItem: 'star_amber',
      narrative: 'Inside the drifted chest rests an Amber Star Shard—pulsing in rhythm with the Heartlight.'
    }
  },
  {
    id: 'frosted_village',
    name: 'The Frosted Village',
    icon: '❄️',
    subtitle: 'Snowy pines, warm lanterns & cozy snowmen',
    desc: 'A peaceful winter hamlet with glowing windows, frozen ponds, a hidden cabin, and a spot to build a custom snowman together.',
    unlockHint: 'Unlocks after Stage 2 or Sunset Coast Mystery',
    mapPos: { x: 44, y: 23 },
    theme: 'snow',
    musicProfile: 'snow',
    spawn: { soufiane: { x: 14.6 * 16, y: 9.2 * 16 }, marwa: { x: 13.3 * 16, y: 9.2 * 16 } },
    mystery: {
      id: 'mystery_snow',
      title: 'Star II — Frostbound Lantern',
      starName: 'Frost Star',
      clue: 'Build a snowman together and inspect the hidden cabin in the northern pines.',
      rewardItem: 'star_frost',
      narrative: 'Beneath the cabin eaves, a Frost Star Shard hums softly—warm to the touch despite the snow.'
    }
  },
  {
    id: 'crystal_caverns',
    name: 'The Crystal Caverns',
    icon: '💎',
    subtitle: 'Glowing underground lakes & light-reflection puzzles',
    desc: 'Luminous subterranean ruins where ancient crystal mirrors channel beams of light across underground lakes.',
    unlockHint: 'Unlocks after Stage 3 or Frosted Village Mystery',
    mapPos: { x: 56, y: 66 },
    theme: 'cavern',
    musicProfile: 'cavern',
    spawn: { soufiane: { x: 17.0 * 16, y: 16.5 * 16 }, marwa: { x: 15.5 * 16, y: 16.5 * 16 } },
    mystery: {
      id: 'mystery_cavern',
      title: 'Star III — Prismatic Vault',
      starName: 'Prism Star',
      clue: 'Align all 3 crystal mirrors to unlock the secret chamber.',
      rewardItem: 'star_prism',
      narrative: 'The aligned beams open the vault, revealing the Prism Star Shard suspended over still water.'
    }
  },
  {
    id: 'starfall_highlands',
    name: 'The Starfall Highlands',
    icon: '🌌',
    subtitle: 'Mountain viewpoints, starry skies & ancient observatory',
    desc: 'High mountain trails leading to an ancient observatory where Soufiane and Marwa can trace constellations.',
    unlockHint: 'Unlocks after Stage 4 or Crystal Caverns Mystery',
    mapPos: { x: 76, y: 29 },
    theme: 'starfall',
    musicProfile: 'starfall',
    spawn: { soufiane: { x: 12.2 * 16, y: 11.8 * 16 }, marwa: { x: 11.0 * 16, y: 11.8 * 16 } },
    mystery: {
      id: 'mystery_starfall',
      title: 'Star IV — The Observatory Lens',
      starName: 'Zenith Star',
      clue: 'Restore the observatory telescope and solve a constellation puzzle.',
      rewardItem: 'star_zenith',
      narrative: 'Through the restored lens, five moving stars align above Heartlight Island.'
    }
  },
  {
    id: 'floating_gardens',
    name: 'The Floating Gardens',
    icon: '🌸',
    subtitle: 'Cloud islands, sky waterfalls & giant blossoms',
    desc: 'Ethereal islands suspended above the clouds with suspended bridges, wind chimes, and ancient sky blossoms.',
    unlockHint: 'Unlocks after Chapter 1 completion',
    mapPos: { x: 82, y: 52 },
    theme: 'sky',
    musicProfile: 'sky',
    spawn: { soufiane: { x: 5.0 * 16, y: 9.8 * 16 }, marwa: { x: 3.9 * 16, y: 9.8 * 16 } },
    mystery: {
      id: 'mystery_sky',
      title: 'Star V — Crown of the Clouds',
      starName: 'Aether Star',
      clue: 'Ring all 3 ancient wind chimes to awaken the Sky Sanctuary.',
      rewardItem: 'star_aether',
      narrative: 'All five stars resonate as one—pointing toward a distant silhouette beyond the horizon.'
    }
  }
];

export const CONSTELLATION_PUZZLES = [
  {
    id: 'const_heart',
    name: 'The Twin Hearts',
    desc: 'Connect the 4 glowing stars in order to trace the Twin Hearts.',
    stars: [
      { id: 1, x: 50, y: 35, label: '1' },
      { id: 2, x: 30, y: 60, label: '2' },
      { id: 3, x: 50, y: 82, label: '3' },
      { id: 4, x: 70, y: 60, label: '4' }
    ],
    reward: 'memory_constellation'
  },
  {
    id: 'const_lantern',
    name: 'The Drift Lantern',
    desc: 'Trace the 4 stars of the Moonlit Lantern.',
    stars: [
      { id: 1, x: 40, y: 28, label: '1' },
      { id: 2, x: 65, y: 40, label: '2' },
      { id: 3, x: 60, y: 74, label: '3' },
      { id: 4, x: 35, y: 68, label: '4' }
    ],
    reward: 'star_frag'
  }
];

export function getRegionDef(id) {
  return REGION_DEFS.find((r) => r.id === id) || REGION_DEFS[0];
}

export function buildRegionMap(regionId) {
  const cols = 34;
  const rows = 24;
  const solidBoxes = [];
  const objects = [];
  const benches = [];

  if (regionId === 'sunset_coast') {
    const scCols = 34;
    const scRows = 19;
    const tiles = Array.from({ length: scRows }, (_, y) =>
      Array.from({ length: scCols }, (_, x) => {
        // Outer top tree edge & eastern ocean border
        if (y === 0 && x < 24) return 7;
        if (x >= 30 && y <= 4) return 1;
        if (x >= 31 && y >= 5 && y <= 10) return 1;
        if (x >= 29 && y >= 11) return 1;

        // T-shaped wooden harbor pier carved out of ocean (walkable!)
        if (x >= 9 && x <= 10 && y >= 12 && y <= 15) return 3;
        if (x >= 9 && x <= 14 && y >= 16 && y <= 17) return 3;

        // Curved southern ocean shoreline matching sunset_coast_map_hq.jpg
        if (x <= 2 && y >= 15) return 1;
        if (x >= 3 && x <= 8 && y >= 14) return 1;
        if (x >= 9 && x <= 11 && y >= 13) return 1;
        if (x >= 12 && x <= 14 && y >= 13) return 1;
        if (x >= 15 && x <= 17 && y >= 12) return 1;
        if (x >= 18 && x <= 21 && y >= 11) return 1;
        if (x >= 22 && x <= 25 && y >= 10) return 1;
        if (x >= 26 && x <= 28 && y >= 11) return 1;

        // Steep cliff faces between upper promenade & beach
        // (Left sandy ramp x=6..9 and right stone stairs x=23..25 stay walkable!)
        if (x <= 5 && y >= 6 && y <= 7) return 7;
        if (x >= 11 && x <= 22 && y === 5) return 7;
        if (x >= 12 && x <= 21 && y === 6 && x >= 12 && x <= 15) return 7;
        // Headland rocky cliff south face below lighthouse
        if (x >= 25 && x <= 30 && y >= 9 && y <= 11) return 7;

        // Walkable terrain types
        if (y >= 8 || (x >= 26 && y <= 4)) return 4; // sand
        if (y === 4 || y === 3) return 2; // promenade path
        return 0; // meadow grass
      })
    );

    // Exact footprint-matched solidBoxes aligned 1:1 to sunset_coast_map_hq.jpg
    solidBoxes.push(
      // Tide pool basin
      { x: 16.5 * TILE_SIZE, y: 7.0 * TILE_SIZE, w: 3.4 * TILE_SIZE, h: 1.4 * TILE_SIZE },
      { x: 19.6 * TILE_SIZE, y: 6.9 * TILE_SIZE, w: 1.4 * TILE_SIZE, h: 1.2 * TILE_SIZE },
      // Lighthouse tower & keeper shed
      { x: 28.6 * TILE_SIZE, y: 7.1 * TILE_SIZE, w: 2.0 * TILE_SIZE, h: 2.0 * TILE_SIZE },
      { x: 27.6 * TILE_SIZE, y: 6.5 * TILE_SIZE, w: 1.1 * TILE_SIZE, h: 1.2 * TILE_SIZE },
      // Moored sailboat beside pier
      { x: 11.7 * TILE_SIZE, y: 14.3 * TILE_SIZE, w: 2.9 * TILE_SIZE, h: 1.5 * TILE_SIZE },
      // West beach boulders
      { x: 1.7 * TILE_SIZE, y: 12.6 * TILE_SIZE, w: 2.1 * TILE_SIZE, h: 1.2 * TILE_SIZE },
      // Pier barrels
      { x: 9.2 * TILE_SIZE, y: 16.1 * TILE_SIZE, w: 0.9 * TILE_SIZE, h: 1.0 * TILE_SIZE },
      { x: 14.1 * TILE_SIZE, y: 16.2 * TILE_SIZE, w: 0.7 * TILE_SIZE, h: 0.9 * TILE_SIZE },
      // Palm tree trunks (narrow footboxes only so fronds can be walked behind!)
      { x: 0.7 * TILE_SIZE, y: 11.7 * TILE_SIZE, w: 10, h: 10 },
      { x: 2.8 * TILE_SIZE, y: 9.7 * TILE_SIZE, w: 10, h: 10 },
      { x: 6.1 * TILE_SIZE, y: 7.6 * TILE_SIZE, w: 10, h: 10 },
      { x: 12.2 * TILE_SIZE, y: 7.2 * TILE_SIZE, w: 12, h: 10 },
      { x: 13.4 * TILE_SIZE, y: 7.2 * TILE_SIZE, w: 12, h: 10 },
      { x: 20.9 * TILE_SIZE, y: 5.7 * TILE_SIZE, w: 12, h: 10 },
      { x: 27.4 * TILE_SIZE, y: 4.9 * TILE_SIZE, w: 12, h: 10 },
      // Upper promenade benches
      { x: 4.1 * TILE_SIZE, y: 4.3 * TILE_SIZE, w: 22, h: 10 },
      { x: 17.3 * TILE_SIZE, y: 1.3 * TILE_SIZE, w: 22, h: 10 },
      { x: 19.6 * TILE_SIZE, y: 2.9 * TILE_SIZE, w: 22, h: 10 }
    );

    // Interactive objects mapped precisely to painted landmarks
    objects.push({ type: 'beach_mat', id: 'coast_sunset_mat', x: 12.6 * TILE_SIZE, y: 9.7 * TILE_SIZE, w: 24, h: 14 });
    benches.push({ x: 12.6 * TILE_SIZE, y: 9.7 * TILE_SIZE });
    objects.push({ type: 'fishing_spot', id: 'fish_coast', region: 'sunset_coast', x: 12 * TILE_SIZE, y: 16 * TILE_SIZE, w: 16, h: 16 });
    objects.push({ type: 'seashell', id: 'shell_1', x: 5.8 * TILE_SIZE, y: 11.4 * TILE_SIZE, w: 16, h: 16 });
    objects.push({ type: 'seashell', id: 'shell_2', x: 17.5 * TILE_SIZE, y: 10.2 * TILE_SIZE, w: 16, h: 16 });
    objects.push({ type: 'seashell', id: 'shell_3', x: 22.6 * TILE_SIZE, y: 8.6 * TILE_SIZE, w: 16, h: 16 });
    objects.push({ type: 'secret_chest', id: 'coast_chest', region: 'sunset_coast', x: 26.8 * TILE_SIZE, y: 1.8 * TILE_SIZE, w: 16, h: 16 });
    objects.push({ type: 'fast_travel_stone', id: 'ft_coast', region: 'sunset_coast', x: 8.2 * TILE_SIZE, y: 3.6 * TILE_SIZE, w: 16, h: 16 });
    return { cols: scCols, rows: scRows, tiles, solidBoxes, objects, benches, theme: 'coast' };
  }

  if (regionId === 'frosted_village') {
    const fvCols = 34;
    const fvRows = 19;
    const tiles = Array.from({ length: fvRows }, (_, y) =>
      Array.from({ length: fvCols }, (_, x) => {
        // Outer borders
        if (x === 0 || x === fvCols - 1 || y === fvRows - 1) return 7;
        // Northern cliff ridge & forest (carve out center cabin entry & upper-right hidden alcove!)
        if (y <= 1 && (x <= 9 || x >= 15)) return 7;
        if (y === 2 && (x <= 8 || (x >= 15 && x <= 23))) return 7;
        // East cliff wall below hidden alcove (wooden staircase x=26..28, y=5..8 stays walkable!)
        if (y >= 6 && y <= 7 && x >= 23 && x <= 25) return 7;
        if (y >= 7 && y <= 9 && x >= 29 && x <= 33) return 7;

        // Walkable wooden fishing dock extending onto frozen pond (x=18..20, y=14)
        if (y === 14 && x >= 18 && x <= 20) return 3;

        // Frozen turquoise pond (solid ice edge so players fish from the dock!)
        if (y >= 12 && y <= 16 && x >= 19 && x <= 29) {
          if (y === 12 && (x <= 20 || x >= 28)) return 11;
          if (y === 16 && (x <= 19 || x >= 28)) return 11;
          return 1;
        }
        if (y === 17 && x >= 20 && x <= 26) return 1;

        return 11; // snow walkable
      })
    );

    // Exact footprint-matched solidBoxes aligned 1:1 to frosted_village_map_hq.jpg
    solidBoxes.push(
      // 3 snow-covered log cabins
      { x: 3.3 * TILE_SIZE, y: 3.8 * TILE_SIZE, w: 4.5 * TILE_SIZE, h: 3.4 * TILE_SIZE },
      { x: 9.2 * TILE_SIZE, y: 2.0 * TILE_SIZE, w: 4.9 * TILE_SIZE, h: 2.8 * TILE_SIZE },
      { x: 16.8 * TILE_SIZE, y: 4.0 * TILE_SIZE, w: 4.6 * TILE_SIZE, h: 3.1 * TILE_SIZE },
      // Cabin garden fences
      { x: 8.1 * TILE_SIZE, y: 5.5 * TILE_SIZE, w: 3.0 * TILE_SIZE, h: 2.1 * TILE_SIZE },
      { x: 14.5 * TILE_SIZE, y: 5.5 * TILE_SIZE, w: 2.2 * TILE_SIZE, h: 2.1 * TILE_SIZE },
      // Plaza well & 4 wooden benches around snowman clearing
      { x: 4.6 * TILE_SIZE, y: 11.2 * TILE_SIZE, w: 1.3 * TILE_SIZE, h: 1.5 * TILE_SIZE },
      { x: 5.9 * TILE_SIZE, y: 10.6 * TILE_SIZE, w: 1.8 * TILE_SIZE, h: 1.2 * TILE_SIZE },
      { x: 11.3 * TILE_SIZE, y: 10.6 * TILE_SIZE, w: 1.8 * TILE_SIZE, h: 1.2 * TILE_SIZE },
      { x: 5.9 * TILE_SIZE, y: 14.6 * TILE_SIZE, w: 1.8 * TILE_SIZE, h: 1.2 * TILE_SIZE },
      { x: 12.0 * TILE_SIZE, y: 14.6 * TILE_SIZE, w: 1.8 * TILE_SIZE, h: 1.2 * TILE_SIZE },
      // Lower plaza wooden fences
      { x: 1.9 * TILE_SIZE, y: 16.0 * TILE_SIZE, w: 6.4 * TILE_SIZE, h: 0.7 * TILE_SIZE },
      { x: 10.2 * TILE_SIZE, y: 16.0 * TILE_SIZE, w: 3.8 * TILE_SIZE, h: 0.7 * TILE_SIZE },
      // Pond boulders
      { x: 18.0 * TILE_SIZE, y: 11.4 * TILE_SIZE, w: 2.2 * TILE_SIZE, h: 1.2 * TILE_SIZE },
      { x: 27.2 * TILE_SIZE, y: 11.4 * TILE_SIZE, w: 2.4 * TILE_SIZE, h: 1.3 * TILE_SIZE }
    );

    // Interactive objects mapped precisely to painted landmarks
    objects.push({ type: 'snowman', id: 'village_snowman', x: 8.9 * TILE_SIZE, y: 12.6 * TILE_SIZE, w: 16, h: 20 });
    objects.push({ type: 'secret_chest', id: 'snow_cabin_clue', region: 'frosted_village', x: 29.2 * TILE_SIZE, y: 2.9 * TILE_SIZE, w: 16, h: 16 });
    objects.push({ type: 'fishing_spot', id: 'fish_snow', region: 'frosted_village', x: 20.4 * TILE_SIZE, y: 14.2 * TILE_SIZE, w: 16, h: 16 });
    objects.push({ type: 'fast_travel_stone', id: 'ft_snow', region: 'frosted_village', x: 1.5 * TILE_SIZE, y: 8.6 * TILE_SIZE, w: 16, h: 16 });
    benches.push({ x: 6.4 * TILE_SIZE, y: 10.9 * TILE_SIZE });
    benches.push({ x: 11.8 * TILE_SIZE, y: 10.9 * TILE_SIZE });
    return { cols: fvCols, rows: fvRows, tiles, solidBoxes, objects, benches, theme: 'snow' };
  }

  if (regionId === 'crystal_caverns') {
    const ccCols = 34;
    const ccRows = 19;
    const tiles = Array.from({ length: ccRows }, (_, y) =>
      Array.from({ length: ccCols }, (_, x) => {
        // Outer rock cavern walls
        if (x <= 1 || x >= ccCols - 2 || y === 0 || y >= ccRows - 1) return 14;
        if (y <= 4 && x >= 11 && x <= 22) return 14; // northern giant crystal sanctuary rock wall
        if (y <= 4 && x >= 23 && x <= 27) return 14; // deep chasm rock above vault bridge
        if (y >= 9 && y <= 11 && x >= 24 && x <= 25) return 1; // vertical stream chasm below bridge

        // Wooden pier extending onto underground lake (walkable!)
        if (y >= 14 && y <= 16 && x >= 16 && x <= 17) return 3;

        // Glowing underground lake (solid water boundary!)
        if (y >= 12 && y <= 15 && x >= 11 && x <= 22) return 1;

        // Cliff wall directly between terrace & underground lake (leave left/right stairs walkable!)
        if (y === 10 && x >= 13 && x <= 20) return 14;

        // Eastern bridge to Prismatic Vault (walkable!)
        if (y >= 7 && y <= 8 && x >= 24 && x <= 26) return 3;

        return 13; // cavern walkable floor
      })
    );

    // Solid boxes for pillars, rock outcrops, and crystal formations
    solidBoxes.push(
      { x: 14.5 * TILE_SIZE, y: 3.8 * TILE_SIZE, w: 4.8 * TILE_SIZE, h: 1.5 * TILE_SIZE },
      { x: 28.0 * TILE_SIZE, y: 4.5 * TILE_SIZE, w: 2.5 * TILE_SIZE, h: 1.2 * TILE_SIZE },
      { x: 5.5 * TILE_SIZE, y: 9.8 * TILE_SIZE, w: 2.2 * TILE_SIZE, h: 2.2 * TILE_SIZE },
      { x: 26.2 * TILE_SIZE, y: 10.2 * TILE_SIZE, w: 2.2 * TILE_SIZE, h: 2.2 * TILE_SIZE }
    );

    // Interactive objects aligned 1:1 to painted circular pedestals, vault & pier
    [[11.8, 7.6], [16.4, 8.6], [21.0, 7.6]].forEach(([mx, my], idx) => {
      objects.push({ type: 'crystal_mirror', id: `mirror_${idx + 1}`, x: mx * TILE_SIZE, y: my * TILE_SIZE, w: 16, h: 18 });
    });
    [[12.6, 5.8], [20.6, 5.8], [5.6, 13.0], [28.8, 15.8]].forEach(([cx, cy], idx) => {
      objects.push({ type: 'crystal_node', id: `crys_${idx + 1}`, x: cx * TILE_SIZE, y: cy * TILE_SIZE, w: 16, h: 16 });
    });
    objects.push({ type: 'secret_chest', id: 'cavern_vault', region: 'crystal_caverns', x: 28.7 * TILE_SIZE, y: 6.6 * TILE_SIZE, w: 16, h: 16 });
    objects.push({ type: 'fishing_spot', id: 'fish_cavern', region: 'crystal_caverns', x: 16.5 * TILE_SIZE, y: 14.3 * TILE_SIZE, w: 16, h: 16 });
    objects.push({ type: 'fast_travel_stone', id: 'ft_cavern', region: 'crystal_caverns', x: 13.2 * TILE_SIZE, y: 16.5 * TILE_SIZE, w: 16, h: 16 });
    return { cols: ccCols, rows: ccRows, tiles, solidBoxes, objects, benches, theme: 'cavern' };
  }

  if (regionId === 'starfall_highlands') {
    const sfCols = 34;
    const sfRows = 19;
    const tiles = Array.from({ length: sfRows }, (_, y) =>
      Array.from({ length: sfCols }, (_, x) => {
        // Outer mountain sky & abyss borders
        if (x === 0 || x === sfCols - 1 || y === 0 || y >= sfRows - 1) return 7;
        // Upper starry sky flanks around the observatory dome
        if (y <= 3 && (x >= 22 || (x >= 10 && x <= 11))) return 7;
        if (y <= 4 && x >= 29) return 7;
        // Right sky void off the eastern balcony & cliffs
        if (x >= 29 && y >= 5 && y <= 14) return 7;
        // Misty cloud abyss below the viewpoint ledge (bottom-right)
        if (y >= 16 && x >= 22) return 7;
        if (y >= 13 && x >= 26) return 7;

        // Steep cliff face between upper observatory courtyard and middle/lower terraces
        // (Left stone staircase x=11..13, y=8..10 stays cleanly walkable!)
        if (y >= 9 && y <= 10 && x >= 15 && x <= 22) return 7;
        // Cliff wall directly beneath eastern telescope balcony
        if (y >= 7 && y <= 9 && x >= 23 && x <= 28) return 7;

        return 15; // starfall walkable highland grass/stone
      })
    );

    // Exact footprint-matched solidBoxes aligned 1:1 to starfall_highlands_map_hq.jpg
    solidBoxes.push(
      // Ancient observatory building base (arched door at x=16.8, y=6.2 stays accessible!)
      { x: 14.4 * TILE_SIZE, y: 1.6 * TILE_SIZE, w: 4.9 * TILE_SIZE, h: 4.2 * TILE_SIZE },
      // Balcony crates & brass telescope tripod
      { x: 23.6 * TILE_SIZE, y: 4.4 * TILE_SIZE, w: 1.8 * TILE_SIZE, h: 1.4 * TILE_SIZE },
      { x: 26.8 * TILE_SIZE, y: 5.5 * TILE_SIZE, w: 1.2 * TILE_SIZE, h: 1.0 * TILE_SIZE },
      { x: 25.5 * TILE_SIZE, y: 5.9 * TILE_SIZE, w: 1.1 * TILE_SIZE, h: 0.7 * TILE_SIZE },
      // Starlight meteor pools
      { x: 1.5 * TILE_SIZE, y: 5.5 * TILE_SIZE, w: 2.3 * TILE_SIZE, h: 1.0 * TILE_SIZE },
      { x: 7.7 * TILE_SIZE, y: 10.4 * TILE_SIZE, w: 2.3 * TILE_SIZE, h: 1.2 * TILE_SIZE },
      { x: 21.8 * TILE_SIZE, y: 11.7 * TILE_SIZE, w: 2.6 * TILE_SIZE, h: 1.3 * TILE_SIZE },
      // Courtyard front stone balustrade rail segments (gap at x=11..13 for stairs!)
      { x: 14.2 * TILE_SIZE, y: 8.2 * TILE_SIZE, w: 6.5 * TILE_SIZE, h: 0.7 * TILE_SIZE }
    );

    // Interactive objects aligned 1:1 to painted landmarks
    objects.push({ type: 'observatory', id: 'star_observatory', x: 15.8 * TILE_SIZE, y: 4.5 * TILE_SIZE, w: 40, h: 28 });
    objects.push({ type: 'telescope', id: 'star_telescope', x: 26.8 * TILE_SIZE, y: 5.2 * TILE_SIZE, w: 16, h: 18 });
    [[13.2, 6.5], [19.5, 6.6], [6.4, 15.2], [16.4, 13.4]].forEach(([sx, sy], idx) => {
      objects.push({ type: 'star_fragment', id: `star_frag_${idx + 1}`, x: sx * TILE_SIZE, y: sy * TILE_SIZE, w: 16, h: 16 });
    });
    objects.push({ type: 'beach_mat', id: 'star_viewpoint', x: 17.8 * TILE_SIZE, y: 14.8 * TILE_SIZE, w: 28, h: 18 });
    benches.push({ x: 17.8 * TILE_SIZE, y: 14.8 * TILE_SIZE });
    objects.push({ type: 'fast_travel_stone', id: 'ft_starfall', region: 'starfall_highlands', x: 12.6 * TILE_SIZE, y: 10.6 * TILE_SIZE, w: 16, h: 16 });
    return { cols: sfCols, rows: sfRows, tiles, solidBoxes, objects, benches, theme: 'starfall' };
  }

  // floating_gardens
  const fgCols = 34;
  const fgRows = 19;
  const tiles = Array.from({ length: fgRows }, (_, y) =>
    Array.from({ length: fgCols }, (_, x) => {
      // Two horizontal wooden rope sky bridges (walkable!)
      const onBridge1 = y === 10 && x >= 7 && x <= 12;
      const onBridge2 = y === 11 && x >= 21 && x <= 26;
      // Small wooden plank bridge over center stream
      const onStreamBridge = y === 11 && x >= 17 && x <= 19;
      if (onBridge1 || onBridge2 || onStreamBridge) return 3;

      // Three suspended sky islands matching floating_gardens_map_hq.jpg
      const inIsland1 = x >= 2 && x <= 7 && y >= 7 && y <= 12;
      const inIsland2 = x >= 12 && x <= 21 && y >= 7 && y <= 13;
      const inIsland3 = x >= 26 && x <= 32 && y >= 6 && y <= 12;

      // Turquoise sky pond & waterfall channel on center island (solid water!)
      if (inIsland2 && x >= 17 && x <= 20 && y >= 8 && y <= 10) return 1;
      if (inIsland2 && x >= 18 && x <= 19 && y >= 12 && y <= 13) return 1;

      if (inIsland1 || inIsland2 || inIsland3) return 17;
      return 16; // open sky void (solid boundary!)
    })
  );

  // Footprint-matched solidBoxes for tree trunks, benches & sanctuary pillars
  solidBoxes.push(
    // Giant celestial tree trunk on center island
    { x: 15.6 * TILE_SIZE, y: 6.8 * TILE_SIZE, w: 1.8 * TILE_SIZE, h: 1.0 * TILE_SIZE },
    // West island stone benches
    { x: 2.8 * TILE_SIZE, y: 8.3 * TILE_SIZE, w: 1.2 * TILE_SIZE, h: 0.7 * TILE_SIZE },
    { x: 5.9 * TILE_SIZE, y: 8.3 * TILE_SIZE, w: 1.2 * TILE_SIZE, h: 0.7 * TILE_SIZE },
    { x: 3.9 * TILE_SIZE, y: 11.7 * TILE_SIZE, w: 1.6 * TILE_SIZE, h: 0.7 * TILE_SIZE }
  );

  // Interactive objects aligned 1:1 to painted landmarks
  [[4.8, 6.9], [16.2, 8.2], [28.4, 9.6]].forEach(([wx, wy], idx) => {
    objects.push({ type: 'wind_chime', id: `chime_${idx + 1}`, x: wx * TILE_SIZE, y: wy * TILE_SIZE, w: 16, h: 18 });
  });
  [[3.2, 10.2], [14.2, 10.8], [29.4, 11.2]].forEach(([fx, fy], idx) => {
    objects.push({ type: 'floating_flower', id: `sky_fl_${idx + 1}`, x: fx * TILE_SIZE, y: fy * TILE_SIZE, w: 16, h: 16 });
  });
  objects.push({ type: 'secret_chest', id: 'sky_sanctuary', region: 'floating_gardens', x: 28.4 * TILE_SIZE, y: 6.4 * TILE_SIZE, w: 16, h: 16 });
  objects.push({ type: 'fishing_spot', id: 'fish_sky', region: 'floating_gardens', x: 18.2 * TILE_SIZE, y: 9.2 * TILE_SIZE, w: 16, h: 16 });
  objects.push({ type: 'fast_travel_stone', id: 'ft_sky', region: 'floating_gardens', x: 5.6 * TILE_SIZE, y: 10.6 * TILE_SIZE, w: 16, h: 16 });
  return { cols: fgCols, rows: fgRows, tiles, solidBoxes, objects, benches, theme: 'sky' };
}
