# Heart Quest — Asset Validation Report

## Automated Integrity Checks
- **Missing Files:** 0
- **Duplicate IDs:** 0
- **Non-Transparent Source Sheets:** 0
- **All Extracted Static Sprites Verified:** 756/756
- **All Animation Sequences Verified:** 8/8

## Source Sheet Inspection

| Sheet | Dimensions | Mode | Alpha Range | Transparent % | Status |
|---|---|---|---|---:|---|
| `source/terrain-nature/sheet_01_terrain_nature.png` | 1024×1024 | RGBA | [0, 255] | 61.65% | VERIFIED |
| `source/architecture/sheet_02_architecture.png` | 1024×1024 | RGBA | [0, 255] | 64.03% | VERIFIED |
| `source/interiors/sheet_03_interiors.png` | 1024×1024 | RGBA | [0, 255] | 59.77% | VERIFIED |
| `source/sunset-coast/sheet_04a_sunset_coast.png` | 1024×1024 | RGBA | [0, 255] | 58.23% | VERIFIED |
| `source/whispering-forest/sheet_04b_whispering_forest.png` | 1024×1024 | RGBA | [0, 255] | 62.2% | VERIFIED |
| `source/frosted-village/sheet_04c_frosted_village.png` | 1024×1024 | RGBA | [0, 255] | 58.82% | VERIFIED |
| `source/crystal-caverns/sheet_04d_crystal_caverns.png` | 1024×1024 | RGBA | [0, 255] | 62.94% | VERIFIED |
| `source/starfall-highlands/sheet_04e_starfall_highlands.png` | 1024×1024 | RGBA | [0, 255] | 62.95% | VERIFIED |
| `source/floating-gardens/sheet_04f_floating_gardens.png` | 1024×1024 | RGBA | [0, 255] | 65.05% | VERIFIED |
| `source/interactive/sheet_05_interactive.png` | 1024×1024 | RGBA | [0, 255] | 68.09% | VERIFIED |
| `source/animations/sheet_06a_animations.png` | 1344×756 | RGBA | [0, 255] | 61.4% | VERIFIED |
| `source/animations/sheet_06b_animations.png` | 1344×756 | RGBA | [0, 255] | 85.28% | VERIFIED |

## Animation Sequence Frame-Diff Audit

| Animation ID | Frames | Frame Size | Consecutive Frame Diff % | Status |
|---|---:|---|---|---|
| `animation.campfire.sequence_01` | 6/6 | 142×150 | `[39.45, 40.92, 39.67, 34.67, 43.21]` | VERIFIED |
| `animation.water.beach_waves_01` | 6/6 | 196×196 | `[31.6, 40.69, 44.11, 46.46, 36.55]` | VERIFIED |
| `animation.water.ripple_01` | 6/6 | 187×115 | `[22.69, 35.03, 50.06, 54.34, 33.22]` | VERIFIED |
| `animation.nature.lily_pad_01` | 6/6 | 169×110 | `[29.87, 37.06, 40.5, 49.43, 50.55]` | VERIFIED |
| `animation.nature.cherry_petals_01` | 8/8 | 99×138 | `[15.01, 21.61, 29.3, 24.09, 28.86, 25.25, 19.02]` | VERIFIED |
| `animation.heartlight.glow_01` | 6/6 | 106×168 | `[36.93, 50.97, 57.36, 59.94, 48.29]` | VERIFIED |
| `animation.lighting.lantern_01` | 6/6 | 92×162 | `[38.43, 41.08, 32.76, 53.44, 28.7]` | VERIFIED |
| `animation.nature.fireflies_01` | 6/6 | 120×86 | `[38.23, 48.77, 58.5, 70.4, 41.51]` | VERIFIED |
