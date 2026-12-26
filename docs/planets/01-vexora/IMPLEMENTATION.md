# Vexora V2 World Generation Prototype

Vexora expands from a 10-unit sphere to a 34-unit sphere. The player still walks at 4.9 units per second with radial gravity, a transported tangent frame, and the same slope limit. In the fixed-step game simulation at 120 Hz, the same unobstructed great-circle input took **13.10 seconds** on the previous terrain and **44.12 seconds** on V2. A 55° starting heading from spawn also completed a **43.72-second** great-circle lap with the full V2 collision set and parked ship enabled. Road journeys vary with route choice and stops.

## Surface layout

Coordinates are longitude and latitude in degrees. Zulu starts at [0, 0]. The layout, road waypoints, terrain profiles and pickup positions are editable in [vexora-layout.js](../../../src/js/worlds/vexora-layout.js).

| Region | Center | What is built |
| --- | --- | --- |
| VEX-01 Crash site | [5, −4] | Existing damaged ship on a level pad with a shallow impact scar and scattered debris |
| VEX-02 Frontier village | [−18, −6] | Six modular frontier buildings along a dusty main street with lamps, porches and fences |
| VEX-03 Repair workshop | [−29, 16] | Garage, the salvage lift and Rivet, with barrels and fenced scrap outside |
| VEX-04 Abandoned factory | [−62, −15] | Sawtooth roof, boarded opening, chimney, piping and a storage tank |
| VEX-05 Salvage crater | [−104, −22] | Expanded crater profile with a walkable depression, boulders, wrecked machinery and the coupler on the rim approach |
| VEX-06 Forgotten mansion | [151, −5] | Raised two-storey exterior with a tower, porch, shutter-dark windows and a fenced approach |
| VEX-07 Mine entrance | [−155, −11] | Timber portal against a rocky rise with a warm lamp, boarded face and remnants of a mine cart and rails |
| VEX-08 Dry wilderness | [76, 18] | Rock clusters and scattered dry alien plants where the paths split across the open terrain |

The main street branches toward the workshop and the factory. The factory road leads around the crater rim toward the mine, while a thinner track cuts through the crater floor and rejoins it. The mine road passes around to the mansion, then through the wilderness to the crash site. Backcountry trails connect the village to the mine across the southern basin, the workshop to the mansion across the northern ridge, and both sides of the wilderness loop.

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
