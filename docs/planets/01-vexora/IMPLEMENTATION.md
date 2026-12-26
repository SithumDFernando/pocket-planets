# Vexora V2 World Generation Prototype

Vexora expands from a 10-unit sphere to a 34-unit sphere. The player still walks at 4.9 units per second with radial gravity, a transported tangent frame, and the same slope limit. In the fixed-step game simulation at 120 Hz, the same unobstructed great-circle input took **13.10 seconds** on the previous terrain and **44.12 seconds** on V2. A 55° starting heading from spawn also completed a **43.72-second** great-circle lap with the full V2 collision set and parked ship enabled. Road journeys vary with route choice and stops.

## Surface layout

Coordinates are longitude and latitude in degrees. Zulu starts at [0, 0]. The layout, road waypoints, terrain profiles and pickup positions are editable in [vexora-layout.js](../../../src/js/worlds/vexora-layout.js).

| Region | Center | What is built |
| --- | --- | --- |
| VEX-01 Crash site | [5, −8] | Existing damaged ship on a level pad with a shallow impact scar and scattered debris |
| VEX-02 Frontier village | [−40, 32] | Six modular frontier buildings along a dusty main street with lamps, porches and fences |
| VEX-03 Repair workshop | [−85, −32] | Garage, the salvage lift and Rivet, with barrels and fenced scrap outside |
| VEX-04 Abandoned factory | [−130, 32] | Sawtooth roof, boarded opening, chimney, piping and a storage tank |
| VEX-05 Salvage crater | [175, −32] | Expanded crater with a walkable depression, boulders, wrecked machinery and the coupler on the rim approach |
| VEX-06 Forgotten mansion | [85, −32] | Raised two-storey exterior with a tower, porch, shutter-dark windows and a fenced approach |
| VEX-07 Mine entrance | [130, 32] | Timber portal against a rocky rise with a warm lamp, boarded face and remnants of a mine cart and rails |
| VEX-08 Dry wilderness | [40, 32] | Rock clusters and scattered dry alien plants where the paths split across the open terrain |

The landmarks alternate between northern and southern belts and span nearly the whole globe. Their nearest center gap is now **29.9 m** (crash site to wilderness), up from **23.0 m** in the earlier spread; most adjacent regions are 33–42 m apart. Main roads branch between regions, while backcountry trails cross the southern basin, northern ridges and western open desert. Terrain hills and salvage scatter were moved with the new geography, and all eight pickups remain on clear ground.

The village houses, garage, factory and mansion are 30% larger with matching footprint colliders. The salvage crater is wider and deeper. The spacecraft model and hull collision radius are 50% larger. Zulu, Rivet and the scattered movable salvage props keep their previous sizes. A temporary eye button enables a free orbit view that stops character movement and resets to the player view when switched off. The world picker is now an icon-only button.

## Terrain, models and compatibility

The terrain mesh, collision, bootprints and contact shadows sample the same cube-sphere triangles. Building foundations sit on graded ground, and larger structures use tangent-aligned footprint colliders. Deterministic scatter keeps the roads, settlement lots and salvage approaches clear. Muted dusty terrain, a dark teal sky, amber lanterns and warm window light set the twilight palette.

Models use the existing native WebGL mesh primitives. One imported boulder from para’s Low-poly rocks pack supplies the larger rock formations. The runtime mesh uses the CC0 model’s positions and faces with normalized coordinates and local material colors. Smaller rubble remains procedural. The Sculta proofs and tooling stay in `tools/assets/`. [Asset source](https://opengameart.org/content/low-poly-rocks) · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)

Vexora opens in a closer portrait view. Pinch still zooms in and out, and Fit shows the whole planet. The eight-bit salvage order, scanner, ship repair and Mycora departure use the existing progression. Version 1 saves retain their bearing and progress. If a saved bearing puts Zulu inside new geometry, Continue moves him to nearby clear ground. Older Vexora zoom values are mapped to the expanded view.

## Verification

- Walked all eight landmark approaches and collected all eight pickups through the fixed-step journey loop with collision enabled, then repaired the ship and reached Mycora.
- Compared the terrain and scenery buffers, contact shadows, pickups and collision data for Mycora, Aethron, Cryon, Nexaris and Lumora against the previous commit. All five matched.
- Tested in Chromium at 390 × 844 CSS pixels with mobile touch emulation. Reviewed the eight exteriors and exercised joystick movement, two-finger pinch, whole-planet Fit, save and resume, legacy save recovery, salvage pickup, repair and the flight to Mycora. The free view eye toggle, drag rotation, movement lock and return to the default player view also passed.
- The test used a desktop browser with touch emulation. Physical-phone performance and exploratory route times still need a device playtest. The mansion, garage and mine are exterior landmarks in this prototype.
- For the wider geography pass, a surface-distance check measured nearest region centers, sampled all road and trail waypoints against collision, and confirmed all eight pickups are reachable. A fresh 390 × 844 browser render could not be completed in this environment: the existing preview on port 3000 reports that WebGL is unavailable in the shared browser, and a second local preview could not bind to the occupied port. The prior mobile playtest above covers the original enlarged Vexora; the final region spread still needs a visual mobile recheck.
