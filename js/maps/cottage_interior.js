import { K, createTiledMap, fillLayerRect, setTile, stampTree, stampPond, stampGreenRug } from './tile_ids.js';

export const COTTAGE_ROOMS = [
  { id: 'bedroom', name: 'Cozy Bedroom', icon: '🛏️', x1: 1, y1: 1, x2: 8, y2: 11 },
  { id: 'living', name: 'Living Room', icon: '🔥', x1: 9, y1: 1, x2: 20, y2: 12 },
  { id: 'kitchen', name: 'Sunlit Kitchen', icon: '🍳', x1: 21, y1: 1, x2: 30, y2: 11 },
  { id: 'bathroom', name: 'Spa Bathroom', icon: '🛁', x1: 21, y1: 12, x2: 30, y2: 22 },
  { id: 'garden', name: 'Cottage Garden', icon: '🌷', x1: 1, y1: 12, x2: 12, y2: 22 },
  { id: 'foyer', name: 'Entryway', icon: '🚪', x1: 13, y1: 13, x2: 20, y2: 22 }
];

export function getCottageRoomAt(tx, ty) {
  return COTTAGE_ROOMS.find((r) => tx >= r.x1 && tx <= r.x2 && ty >= r.y1 && ty <= r.y2) || COTTAGE_ROOMS[1];
}

export function buildCottageInteriorMap() {
  const cols = 32, rows = 24;
  const map = createTiledMap(cols, rows, ['floors', 'walls', 'furniture', 'collision', 'decoration', 'foreground']);

  // 1. FLOORS (tile metadata kept in sync for room queries)
  fillLayerRect(map, 'floors', 1, 1, 30, 22, K.FLOOR_WOOD);
  fillLayerRect(map, 'floors', 21, 1, 10, 11, K.FLOOR_STONE);
  fillLayerRect(map, 'floors', 21, 12, 10, 11, K.FLOOR_STONE);
  fillLayerRect(map, 'floors', 1, 13, 12, 10, (x, y) => ((x + y) % 3 === 0 ? K.GRASS_TEXTURED : K.GRASS_PLAIN));
  fillLayerRect(map, 'floors', 4, 15, 8, 2, K.COBBLE);

  // Walkable rugs on decoration layer (zero collision!)
  stampGreenRug(map, 13, 6, 4, 4, 'decoration');
  stampGreenRug(map, 3, 6, 4, 3, 'decoration');

  // 2. WALL COLLISION LAYER — matches cottage_hq_home.js visual walls & doorways 1-to-1
  fillLayerRect(map, 'collision', 0, 0, cols, 3, 1);         // Outer north wall (y=0..2 -> y:0..48px)
  fillLayerRect(map, 'collision', 0, rows - 1, cols, 1, 1);  // Outer south wall (y=23 -> y:368..384px)
  fillLayerRect(map, 'collision', 0, 0, 1, rows, 1);         // Outer west wall (x=0 -> x:0..16px)
  fillLayerRect(map, 'collision', cols - 1, 0, 1, rows, 1);  // Outer east wall (x=31 -> x:496..512px)

  const addDividerWall = (x1, y1, x2, y2) => {
    for (let y = y1; y <= y2; y++) {
      for (let x = x1; x <= x2; x++) {
        setTile(map, 'walls', x, y, y === y2 ? K.WALL_BM : K.WALL_UM);
        setTile(map, 'collision', x, y, 1);
      }
    }
  };

  // Bedroom <-> Living Room divider (x=9 -> x:144..160px, open doorway y=6..8 -> 96..144px)
  addDividerWall(9, 3, 9, 5);
  addDividerWall(9, 9, 9, 12);

  // Living Room <-> Kitchen divider (x=20 -> x:320..336px, open doorway y=6..8 -> 96..144px)
  addDividerWall(20, 3, 20, 5);
  addDividerWall(20, 9, 20, 11);

  // Kitchen <-> Bathroom divider (y=12 -> y:192..208px, open doorway x=25..26 -> 400..432px)
  addDividerWall(21, 12, 24, 12);
  addDividerWall(27, 12, 30, 12);

  // Entryway <-> Bathroom divider (x=20 -> x:320..336px, open doorway y=16..18 -> 256..304px)
  addDividerWall(20, 12, 20, 15);
  addDividerWall(20, 19, 20, 22);

  // Bedroom <-> Garden divider (y=12 -> y:192..208px, open doorway x=5..6 -> 80..112px)
  addDividerWall(1, 12, 4, 12);
  addDividerWall(7, 12, 12, 12);

  // Garden <-> Entryway hedges (x=12 -> x:192..208px, open gate y=15..16 -> 240..272px)
  for (let y = 13; y <= 22; y++) {
    if (y !== 15 && y !== 16) {
      setTile(map, 'furniture', 12, y, K.BUSH_ROUND);
      setTile(map, 'collision', 12, y, 1);
    }
  }

  // Front Exit Door in Entryway (x: 15..16, y: 23 -> open threshold)
  setTile(map, 'collision', 15, 23, 0);
  setTile(map, 'collision', 16, 23, 0);

  // 3. EXACT FOOTPRINT-MATCHED FURNITURE & PROP COLLISION BOXES
  // Categories: 'solid' | 'special' | 'walkable' | 'curtain' | 'door'
  const solidBoxes = [
    // --- COZY BEDROOM (x: 16..144, y: 48..192) ---
    { id: 'bedside_l', category: 'solid', x: 22, y: 54, w: 12, h: 15 },
    { id: 'bedside_r', category: 'solid', x: 82, y: 54, w: 12, h: 15 },
    { id: 'bed', category: 'special', x: 38, y: 52, w: 39, h: 46 },         // Shared Double Bed
    { id: 'wardrobe', category: 'solid', x: 98, y: 38, w: 20, h: 24 },
    { id: 'vanity_mirror', category: 'solid', x: 123, y: 42, w: 14, h: 15 },
    { id: 'bookshelf', category: 'solid', x: 19, y: 136, w: 16, h: 26 },
    { id: 'bed_plant_1', category: 'solid', x: 123, y: 165, w: 10, h: 8 },
    { id: 'bed_plant_2', category: 'solid', x: 21, y: 177, w: 10, h: 8 },

    // --- LIVING ROOM (x: 160..320, y: 48..192) ---
    { id: 'music_box', category: 'solid', x: 170, y: 52, w: 16, h: 13 },
    { id: 'living_plant_l', category: 'solid', x: 193, y: 53, w: 10, h: 8 },
    { id: 'fireplace', category: 'solid', x: 208, y: 38, w: 56, h: 29 },
    { id: 'living_plant_r', category: 'solid', x: 271, y: 57, w: 10, h: 8 },
    { id: 'sofa', category: 'special', x: 209, y: 99, w: 54, h: 25 },       // Dusty-Rose Tufted Sofa
    { id: 'coffee_table', category: 'solid', x: 218, y: 139, w: 36, h: 13 },
    { id: 'armchair', category: 'special', x: 172, y: 141, w: 20, h: 14 },
    { id: 'blanket_basket', category: 'solid', x: 294, y: 143, w: 14, h: 11 },
    { id: 'living_plant_se', category: 'solid', x: 299, y: 171, w: 10, h: 8 },

    // --- SUNLIT KITCHEN & DINING (x: 336..496, y: 48..192) ---
    { id: 'kitchen_counter', category: 'solid', x: 342, y: 36, w: 116, h: 33 },
    { id: 'fridge', category: 'special', x: 464, y: 36, w: 24, h: 30 },     // Animated Refrigerator
    { id: 'dining_table', category: 'special', x: 392, y: 108, w: 48, h: 32 }, // Oak Dining Table (chairs accessible!)
    { id: 'fruit_crate', category: 'solid', x: 464, y: 150, w: 18, h: 12 },
    { id: 'kitchen_plant', category: 'solid', x: 345, y: 161, w: 10, h: 8 },

    // --- SPA BATHROOM (x: 336..496, y: 208..368) ---
    { id: 'bathtub', category: 'solid', x: 349, y: 229, w: 46, h: 34 },
    { id: 'shower_curtain', category: 'curtain', closed: false, x: 438, y: 274, w: 46, h: 28 }, // Enclosed Corner Shower (blocks when closed!)
    { id: 'vanity_sink', category: 'solid', x: 448, y: 226, w: 36, h: 16 },
    { id: 'bath_stool', category: 'solid', x: 351, y: 295, w: 14, h: 9 },
    { id: 'laundry_basket', category: 'solid', x: 458, y: 328, w: 20, h: 16 },
    { id: 'bath_plant_sw', category: 'solid', x: 351, y: 347, w: 10, h: 8 },
    { id: 'bath_plant_s', category: 'solid', x: 423, y: 347, w: 10, h: 8 },

    // --- ENTRYWAY / HALLWAY (x: 208..320, y: 208..368) ---
    { id: 'coat_rack', category: 'solid', x: 214, y: 224, w: 12, h: 14 },
    { id: 'shoe_bench', category: 'solid', x: 284, y: 225, w: 24, h: 14 },
    { id: 'entry_plant_w', category: 'solid', x: 213, y: 343, w: 10, h: 8 },
    { id: 'entry_plant_e', category: 'solid', x: 293, y: 343, w: 10, h: 8 },

    // --- COURTYARD GARDEN (x: 16..208, y: 208..368) ---
    { id: 'garden_pond', category: 'solid', x: 32, y: 294, w: 64, h: 40 },
    { id: 'apple_tree_trunk', category: 'solid', x: 156, y: 238, w: 8, h: 11 } // Canopy non-solid!
  ];

  // Note: ALL rugs, floor mats, Mochi's pet bed cushion, plush bear, flowers, and open doorway arches
  // are intentionally walkable (NO solidBoxes)!

  return {
    tiledMap: map,
    cols,
    rows,
    solidBoxes,
    spawn: { x: 15 * 16 + 8, y: 20 * 16 },
    doors: [
      { id: 'cottage_exit_door', x: 15 * 16, y: 22 * 16 + 8, w: 32, h: 16, target: 'cottage_exterior', label: 'Step Outside' }
    ],
    interactives: [
      { id: 'cottage_fireplace', x: 208, y: 42, w: 56, h: 32, label: 'Warm by Hearth' },
      { id: 'cottage_bed', x: 34, y: 48, w: 46, h: 52, label: 'Shared Bed' },
      { id: 'cottage_fridge', x: 460, y: 32, w: 32, h: 38, label: 'Open Fridge' },
      { id: 'cottage_kitchen', x: 342, y: 36, w: 116, h: 38, label: 'Cook & Kettle' },
      { id: 'cottage_dining', x: 386, y: 104, w: 60, h: 40, label: 'Eat Together' },
      { id: 'cottage_sofa', x: 206, y: 94, w: 60, h: 34, label: 'Sit on Sofa' },
      { id: 'cottage_bath', x: 346, y: 226, w: 52, h: 40, label: 'Warm Bath' },
      { id: 'cottage_shower', x: 436, y: 270, w: 50, h: 36, label: 'Shared Shower' },
      { id: 'cottage_wardrobe', x: 96, y: 34, w: 24, h: 30, label: 'Wardrobe' },
      { id: 'cottage_mirror', x: 122, y: 36, w: 18, h: 24, label: 'Mirror' },
      { id: 'cottage_bookshelf', x: 18, y: 132, w: 20, h: 32, label: 'Read Book' },
      { id: 'cottage_musicbox', x: 168, y: 48, w: 20, h: 20, label: 'Music Box' },
      { id: 'cottage_garden', x: 30, y: 234, w: 150, h: 66, label: 'Tend Garden' }
    ]
  };
}
