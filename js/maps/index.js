import { buildStage1TiledMap } from './stage1_meadow.js';
import { buildStage2TiledMap } from './stage2_forest.js';
import { buildStage3TiledMap } from './stage3_lake.js';
import { buildStage4TiledMap } from './stage4_garden.js';
import { buildStage5TiledMap } from './stage5_shrine.js';
import { buildCottageExteriorMap } from './cottage_exterior.js';
import { buildCottageInteriorMap, COTTAGE_ROOMS, getCottageRoomAt } from './cottage_interior.js';

export function buildStageTiledMap(stageNum) {
  switch (stageNum) {
    case 1: return buildStage1TiledMap();
    case 2: return buildStage2TiledMap();
    case 3: return buildStage3TiledMap();
    case 4: return buildStage4TiledMap();
    case 5: return buildStage5TiledMap();
    default: return buildStage1TiledMap();
  }
}

export {
  buildCottageExteriorMap,
  buildCottageInteriorMap,
  COTTAGE_ROOMS,
  getCottageRoomAt
};
