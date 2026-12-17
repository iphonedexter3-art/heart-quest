// Verified Kenney Roguelike RPG Pack Tile Catalog
// Sheet: roguelikeSheet_transparent.png (968x526, 57 cols x 31 rows, 16x16 tiles, 1px spacing)
// Every GID below was verified directly against Sample1.png, Sample2.png, sample_map.tmx, and sample_indoor.tmx.

export const CATALOG_SHEET_COLS = 57;
export const CATALOG_TILE_SIZE = 16;
export const CATALOG_TILE_SPACING = 1;

function entry(id, gid, category, description) {
  const lid = gid - 1;
  const col = lid % CATALOG_SHEET_COLS;
  const row = Math.floor(lid / CATALOG_SHEET_COLS);
  return {
    id,
    gid,
    category,
    description,
    sx: col * (CATALOG_TILE_SIZE + CATALOG_TILE_SPACING),
    sy: row * (CATALOG_TILE_SIZE + CATALOG_TILE_SPACING),
    w: CATALOG_TILE_SIZE,
    h: CATALOG_TILE_SIZE
  };
}

export const TILE_CATALOG = {
  // Grass
  GRASS_PLAIN: entry('grass_plain', 6, 'Grass', 'Plain green meadow grass'),
  GRASS_TEXTURED: entry('grass_textured', 63, 'Grass', 'Textured meadow grass'),
  GRASS_TUFT: entry('grass_tuft', 593, 'Grass', 'Small grass tuft'),

  // Paths & Terrain
  DIRT_PLAIN: entry('dirt_plain', 7, 'Paths', 'Plain dirt ground'),
  DIRT_CENTER: entry('dirt_center', 579, 'Paths', 'Dirt patch center'),
  DIRT_EDGE_T: entry('dirt_edge_t', 522, 'Paths', 'Dirt patch top edge'),
  DIRT_EDGE_B: entry('dirt_edge_b', 636, 'Paths', 'Dirt patch bottom edge'),
  DIRT_EDGE_L: entry('dirt_edge_l', 578, 'Paths', 'Dirt patch left edge'),
  DIRT_EDGE_R: entry('dirt_edge_r', 580, 'Paths', 'Dirt patch right edge'),
  DIRT_CORNER_TL: entry('dirt_corner_tl', 521, 'Paths', 'Dirt patch top-left corner'),
  DIRT_CORNER_TR: entry('dirt_corner_tr', 523, 'Paths', 'Dirt patch top-right corner'),
  DIRT_CORNER_BL: entry('dirt_corner_bl', 635, 'Paths', 'Dirt patch bottom-left corner'),
  DIRT_CORNER_BR: entry('dirt_corner_br', 637, 'Paths', 'Dirt patch bottom-right corner'),
  PATH_V: entry('path_v', 409, 'Paths', 'Vertical dirt road'),
  PATH_H: entry('path_h', 466, 'Paths', 'Horizontal dirt road'),
  STONE_PLAZA: entry('stone_plaza', 8, 'Paths', 'Stone plaza tile'),
  COBBLE: entry('cobble', 65, 'Paths', 'Cobblestone tile'),
  SAND: entry('sand', 9, 'Paths', 'Warm sand tile'),

  // Water
  WATER_CENTER: entry('water_center', 61, 'Water', 'Water center'),
  WATER_L: entry('water_l', 60, 'Water', 'Water left shore'),
  WATER_R: entry('water_r', 62, 'Water', 'Water right shore'),
  WATER_T: entry('water_t', 4, 'Water', 'Water top shore'),
  WATER_B: entry('water_b', 118, 'Water', 'Water bottom shore'),
  WATER_TL: entry('water_tl', 3, 'Water', 'Water top-left shore'),
  WATER_TR: entry('water_tr', 5, 'Water', 'Water top-right shore'),
  WATER_BL: entry('water_bl', 117, 'Water', 'Water bottom-left shore'),
  WATER_BR: entry('water_br', 119, 'Water', 'Water bottom-right shore'),
  LILYPAD: entry('lilypad', 653, 'Water', 'Floating lilypad'),
  WATER_FLOWER: entry('water_flower', 599, 'Water', 'Floating water blossom'),
  DOCK_WOOD: entry('dock_wood', 852, 'Water', 'Wooden dock plank'),

  // Trees & Tree Trunks (1x2 vertical pairs: canopy over trunk)
  TREE_ROUND_TOP: entry('tree_round_top', 584, 'Trees', 'Round green tree canopy'),
  TREE_ROUND_TRUNK: entry('tree_round_trunk', 641, 'TreeTrunks', 'Round green tree trunk'),
  TREE_PINE_TOP: entry('tree_pine_top', 587, 'Trees', 'Pine tree canopy'),
  TREE_PINE_TRUNK: entry('tree_pine_trunk', 644, 'TreeTrunks', 'Pine tree trunk'),
  TREE_APPLE_TOP: entry('tree_apple_top', 586, 'Trees', 'Fruit tree canopy'),
  TREE_APPLE_TRUNK: entry('tree_apple_trunk', 643, 'TreeTrunks', 'Fruit tree trunk'),
  TREE_SAPLING: entry('tree_sapling', 527, 'Trees', 'Small pine sapling'),

  // Bushes, Flowers, Mushrooms, Rocks
  BUSH_ROUND: entry('bush_round', 537, 'Bushes', 'Round green bush'),
  BUSH_SMALL: entry('bush_small', 539, 'Bushes', 'Small leafy bush'),
  FLOWER_RED: entry('flower_red', 542, 'Flowers', 'Red wildflower'),
  FLOWER_BLUE: entry('flower_blue', 543, 'Flowers', 'Blue wildflower'),
  FLOWER_YELLOW: entry('flower_yellow', 544, 'Flowers', 'Yellow wildflower'),
  FLOWERBOX_L: entry('flowerbox_l', 459, 'Flowers', 'Window flowerbox left'),
  FLOWERBOX_M: entry('flowerbox_m', 460, 'Flowers', 'Window flowerbox middle'),
  FLOWERBOX_R: entry('flowerbox_r', 461, 'Flowers', 'Window flowerbox right'),
  MUSHROOM_RED: entry('mushroom_red', 277, 'Mushrooms', 'Ground red mushroom'),
  STATUE_STONE: entry('statue_stone', 668, 'Rocks', 'Stone monument'),

  // Buildings — Roofs (verified from Sample1.png)
  ROOF_GABLE_TL: entry('roof_gable_tl', 1218, 'Roofs', 'Gable roof top-left'),
  ROOF_GABLE_TM: entry('roof_gable_tm', 1223, 'Roofs', 'Gable roof top-mid'),
  ROOF_GABLE_TR: entry('roof_gable_tr', 1219, 'Roofs', 'Gable roof top-right'),
  ROOF_GABLE_ML: entry('roof_gable_ml', 1275, 'Roofs', 'Gable roof mid-left'),
  ROOF_GABLE_MM: entry('roof_gable_mm', 1280, 'Roofs', 'Gable roof mid'),
  ROOF_GABLE_MR: entry('roof_gable_mr', 1276, 'Roofs', 'Gable roof mid-right'),
  ROOF_GABLE_BL: entry('roof_gable_bl', 1332, 'Roofs', 'Gable roof eave-left'),
  ROOF_GABLE_BM: entry('roof_gable_bm', 1277, 'Roofs', 'Gable roof eave-mid'),
  ROOF_GABLE_BR: entry('roof_gable_br', 1333, 'Roofs', 'Gable roof eave-right'),
  ROOF_SIDE_T: entry('roof_side_t', 1223, 'Roofs', 'Side roof top'),
  ROOF_SIDE_TR: entry('roof_side_tr', 1224, 'Roofs', 'Side roof top-right'),
  ROOF_SIDE_B: entry('roof_side_b', 1337, 'Roofs', 'Side roof bottom'),
  ROOF_SIDE_BR: entry('roof_side_br', 1338, 'Roofs', 'Side roof bottom-right'),

  // Buildings — Walls (verified from Sample1.png & Sample2.png)
  WALL_UL: entry('wall_ul', 873, 'Walls', 'Cream wall upper-left'),
  WALL_UM: entry('wall_um', 874, 'Walls', 'Cream wall upper-mid'),
  WALL_UR: entry('wall_ur', 875, 'Walls', 'Cream wall upper-right'),
  WALL_BL: entry('wall_bl', 870, 'Walls', 'Cream wall lower-left'),
  WALL_BM: entry('wall_bm', 869, 'Walls', 'Cream wall lower-mid'),
  WALL_BR: entry('wall_br', 872, 'Walls', 'Cream wall lower-right'),
  INT_CAP_T: entry('int_cap_t', 699, 'Walls', 'Interior top wall cap'),
  INT_CAP_TL: entry('int_cap_tl', 701, 'Walls', 'Interior top-left wall cap'),
  INT_CAP_TR: entry('int_cap_tr', 702, 'Walls', 'Interior top-right wall cap'),
  INT_CAP_L: entry('int_cap_l', 757, 'Walls', 'Interior left wall cap'),
  INT_CAP_R: entry('int_cap_r', 758, 'Walls', 'Interior right wall cap'),

  // Doors & Windows
  DOOR_WOOD: entry('door_wood', 34, 'Doors', 'Wooden cottage door'),
  DOOR_PANEL: entry('door_panel', 91, 'Doors', 'Paneled wooden door'),
  WIN_SHUTTER: entry('win_shutter', 330, 'Windows', 'Shuttered cottage window'),
  WIN_PANE: entry('win_pane', 332, 'Windows', 'Grid cottage window'),
  WIN_CURTAIN: entry('win_curtain', 157, 'Windows', 'Indoor curtained window'),
  WIN_ARCH_TOP: entry('win_arch_top', 159, 'Windows', 'Indoor tall arch window top'),
  WIN_ARCH_BOT: entry('win_arch_bot', 216, 'Windows', 'Indoor tall arch window bottom'),

  // Floors & Carpets (verified from Sample2.png)
  FLOOR_WOOD: entry('floor_wood', 120, 'Floors', 'Warm wood plank floor'),
  FLOOR_STONE: entry('floor_stone', 121, 'Floors', 'Stone tile floor'),
  RUG_GREEN_TL: entry('rug_green_tl', 923, 'Floors', 'Green carpet top-left'),
  RUG_GREEN_T: entry('rug_green_t', 924, 'Floors', 'Green carpet top'),
  RUG_GREEN_TR: entry('rug_green_tr', 925, 'Floors', 'Green carpet top-right'),
  RUG_GREEN_L: entry('rug_green_l', 980, 'Floors', 'Green carpet left'),
  RUG_GREEN_C: entry('rug_green_c', 981, 'Floors', 'Green carpet center'),
  RUG_GREEN_R: entry('rug_green_r', 982, 'Floors', 'Green carpet right'),
  RUG_GREEN_BL: entry('rug_green_bl', 1037, 'Floors', 'Green carpet bottom-left'),
  RUG_GREEN_B: entry('rug_green_b', 1038, 'Floors', 'Green carpet bottom'),
  RUG_GREEN_BR: entry('rug_green_br', 1039, 'Floors', 'Green carpet bottom-right'),

  // Furniture (verified from Sample2.png)
  BED_SINGLE: entry('bed_single', 130, 'Furniture', 'Cozy wooden bed'),
  WARDROBE_TOP: entry('wardrobe_top', 312, 'Furniture', 'Wooden wardrobe top'),
  WARDROBE_BOT: entry('wardrobe_bot', 369, 'Furniture', 'Wooden wardrobe bottom'),
  MIRROR_TOP: entry('mirror_top', 202, 'Furniture', 'Vanity mirror top'),
  MIRROR_BOT: entry('mirror_bot', 259, 'Furniture', 'Vanity dresser bottom'),
  TABLE_L: entry('table_l', 198, 'Furniture', 'Dining table left'),
  TABLE_M: entry('table_m', 199, 'Furniture', 'Dining table mid'),
  SIDE_CABINET: entry('side_cabinet', 138, 'Furniture', 'Wooden side cabinet'),
  CHAIR_DOWN: entry('chair_down', 191, 'Furniture', 'Wooden chair facing down'),
  CHAIR_UP: entry('chair_up', 192, 'Furniture', 'Wooden chair facing up'),
  KITCHEN_SINK: entry('kitchen_sink', 29, 'Furniture', 'Kitchen washbasin sink'),
  KITCHEN_COUNTER: entry('kitchen_counter', 30, 'Furniture', 'Kitchen wooden counter'),
  KITCHEN_SHELF_L: entry('kitchen_shelf_l', 88, 'Furniture', 'Kitchen wall dishes left'),
  KITCHEN_SHELF_R: entry('kitchen_shelf_r', 89, 'Furniture', 'Kitchen wall dishes right'),
  PREP_TABLE: entry('prep_table', 195, 'Furniture', 'Stone prep counter'),
  BARREL: entry('barrel', 24, 'Furniture', 'Wooden barrel'),
  BUCKET: entry('bucket', 26, 'Furniture', 'Water bucket'),

  // Decorations
  CAMPFIRE: entry('campfire', 471, 'Decorations', 'Lit campfire'),
  SIGN_POST: entry('sign_post', 20, 'Decorations', 'Wooden signpost'),
  FENCE_H: entry('fence_h', 1361, 'Decorations', 'Horizontal wooden fence'),
  CUCKOO_CLOCK: entry('cuckoo_clock', 483, 'Decorations', 'Wall cuckoo clock'),
  STATUE_INDOOR: entry('statue_indoor', 678, 'Decorations', 'Indoor stone bust'),
  WALL_SCONCE: entry('wall_sconce', 283, 'Decorations', 'Wall sconce accent'),
  BOTTLES: entry('bottles', 682, 'Decorations', 'Glass bath bottles')
};
