# Vexora implementation

## 24-unit radius

Vexora's radius is **24 units**, down from 28. The nominal sphere has 26.5% less surface area. The five region anchors and eight landmark roles follow the approved level design. The existing projection preserves the authored east/north offsets within districts, and asset dimensions, collision footprints and terrain feature widths retain their authored values. Across all 91 pairs of village house centers on rendered terrain, none got closer. The closest pair went from 3.53 m to 3.73 m.

Adjusted the approaches between Crashlands, the village, the outpost, the industrial terrace and the basin. The village's north and west trails now skirt the grove and industrial yard. The basin keeps its eastern switchback, mine descent, rim route and southern bypass. The default zoom is 1.96× to keep assets at roughly the same size in the player view.

The fixed-step controller walked all 22 roads and tracks. Route sampling at roughly 0.15 m found clear centerlines, with maximum rise/run of 1.02 on roads and 0.97 on tracks. The marked round trip took 42.96 simulated seconds, down from 51.36 seconds at radius 28. The complete pickup, scanner, repair and Mycora departure test took 82.62 simulated seconds.

At 390 × 844 in Chromium, touch movement, pinch, Fit, orbit, legacy save recovery, repair and departure passed. Generated scene data matched the pre-change baseline for the other five planets. Performance on a physical phone remains unmeasured.

[Crashlands](screenshots/radius-24/rocket.png) · [Frontier Village](screenshots/radius-24/village.png) · [Mechanic’s Outpost](screenshots/radius-24/outpost.png) · [Old Industrial District](screenshots/radius-24/industrial.png) · [Salvage Basin](screenshots/radius-24/basin.png) · [Eastern orbit](screenshots/radius-24/ridge-orbit.png) · [Southern orbit](screenshots/radius-24/south-orbit.png)

## V3.4 restrained rim light

Added a subtle warm Fresnel-style edge tint to Vexora's existing static world mesh. The shader uses the current surface normals and view direction, adds no texture or geometry, and is disabled for the other worlds. It gives the sphere and low-poly silhouettes a little more separation from the dark teal sky while retaining the established palette. The tint is deliberately small and does not add bloom or a post-processing pass.

Reviewed portrait Chromium captures against the radius-28 V3.3 orbit views. The edge accent is visible around the silhouette without washing out the surface colors. The village, basin and rocket close views retain their established appearance. This is a desktop software-WebGL visual comparison; the change has not been profiled on a physical phone.

[Eastern ridge view](screenshots/v3.4/planet-ridge-rim.png) · [Southern view](screenshots/v3.4/planet-southern-rim.png)

## V3.3 impact bowl and backcountry

The radius is **28 units**, down from 30. The existing local plans still use their authored east/north spacing for roads, landmark clusters and structure footprints. The reduction removes about 13% of the sphere’s area. On the rendered terrain, none of the 91 house-center distances decreased. The minimum went from 3.46 m to 3.53 m and the median nearest-house spacing from 4.56 m to 4.57 m. The default portrait zoom is 2.29× for comparable metre-scale framing.

- **Backcountry.** Connected ridges break up the eastern plain, with a low saddle leading through a sheltered grove. The west side has a separate band of rock and another walkable pass. A lower escarpment near the south pole has a short spur off the basin road. Pale and dark rock seams, taller dry trees, smaller trees and patches of scrub give the terrain different silhouettes. Some ground between the ridge and settlement is still open for future exploration and challenges.
- **Crashlands.** A bent debris gouge runs downhill to a lopsided impact bowl with a dark floor and a stony pushed-up lip. The rocket’s level contact area now sits about 0.76 m below the nominal radius. The west approach remains open for repair, and the existing camp stays outside the bowl.
- **Salvage Basin.** The nominal crater footprint grows from 31.0 × 26.8 m to 33.6 × 27.7 m. The wider edge and smoother mine shelf retain access to the rim, wreck floor, eastern switchback and bypass.
- **Cast.** The nine decorative resident stand-ins have been removed. Their placement data remains available for the future cast. Rivet remains in the outpost with his existing collision and scanner interaction.

### V3.3 verification

All six roads and sixteen tracks were sampled at about 0.15 m intervals and walked with the 120 Hz player controller. All were clear. Maximum sampled rise/run was 1.12 on roads at the edge of the impact bowl and 1.03 on tracks. The eastern saddle, grove route and western pass took 8.10 s, 4.93 s and 3.67 s. The southern shelf spur took 2.77 s. The marked circuit dropped from 53.70 s to 51.36 s.

The continuous eight-part route checked Rivet’s scanner, repair and arrival at Mycora in 89.70 simulated seconds. In portrait Chromium at 390 × 844, joystick, pinch, Fit, orbit, recovery of an older four-part save, repair and the launch to Mycora passed. The other five planets’ generated terrain, scenery, shadows, pickup and collision data matched the 30-unit baseline. Vexora has 128,506 solid triangles with the same 52,272 terrain triangles. Physical-phone frame rate remains unmeasured.

### V3.3 portrait and orbit comparisons

| View | Radius 30 | Radius 28 |
| --- | --- | --- |
| Eastern ridge from orbit | [Before](screenshots/v3.3/30-ridge-orbit.png) | [After](screenshots/v3.3/28-ridge-orbit.png) |
| Southern terrain from orbit | [Before](screenshots/v3.3/30-south-orbit.png) | [After](screenshots/v3.3/28-south-orbit.png) |
| Rocket landing site | [Before](screenshots/v3.3/30-rocket.png) | [After](screenshots/v3.3/28-rocket.png) |

[Dry grove](screenshots/v3.3/28-grove.png) · [Saddle](screenshots/v3.3/28-saddle.png) · [Southern shelf](screenshots/v3.3/28-southern-shelf.png) · [Village](screenshots/v3.3/28-village.png) · [Salvage Basin](screenshots/v3.3/28-basin.png)

## V3.2 smaller sphere and regional entrances

Vexora uses a **30-unit radius**, down from 34. The nominal surface area falls by 22%. Districts retain the same angular anchors. Their authored local plans use the same east/north distances as the 34-unit build, projected onto the new sphere. Paths between those anchors take up the reduction. Structure scale, house headings, porch sizes and collision footprints use their existing dimensions.

All 91 house-center pairs were compared on the rendered terrain. None moved closer together. The closest pair increased from 3.37 m to 3.46 m, and median nearest-house spacing rounds to 4.55 m versus 4.56 m. These figures are straight-line distances between structure origins. New sessions open at 2.45× zoom to preserve comparable metre-scale framing in the player camera.

- **Mechanic’s Outpost** has a slate hardstand ringed by a low ridge. A timber gate and paired task lights mark the road from the village. Fences define the parts yard and leave the service stop, lift and workbench accessible.
- **Old Industrial District** starts in iron-red dust at an overhead pipe bridge. Low brick retaining walls edge the factory terrace, and stacked equipment and twin tanks distinguish the factory and generator apron from the nearby manor.
- **Salvage Basin** has pale rock bands above an ash-dark wreck field. The lit eastern road doubles back between two ledges before joining the basin floor. The high rim continues to a small overlook, and the western mine descent and long bypass remain walkable.
- **Frontier Village and Crashlands** retain the market, irregular residential lanes, wash and repair camp. Their approaches were checked again where the smaller sphere brings neighboring features closer.

### V3.2 route comparison

Measured with the fixed-step player controller at full walking input. Times are along the marked routes to the same destinations, including the updated approaches.

| Route | Radius 34 | Radius 30 |
| --- | ---: | ---: |
| Awakening point through village to west lane | 13.41 s | 12.32 s |
| Village south lane to the outpost yard | 10.70 s | 9.27 s |
| Village west lane through the industrial district | 10.48 s | 8.89 s |
| Outpost to the west ship approach | 9.48 s | 8.30 s |
| Factory gate to basin floor | 12.88 s | 12.28 s |
| Marked-route circuit around the planet | 60.17 s | 53.70 s |

All six roads and twelve tracks were sampled at about 0.15 m and walked end to end. Maximum sampled rise/run was 0.71 on roads and 1.31 on the older mine descent, within the movement limit of 1.42. A continuous run collected all eight parts, used Rivet’s scanner, repaired the spacecraft and arrived at Mycora in 91.74 simulated seconds. The other five planets’ terrain, scenery, shadows, collision and pickup data matched the 34-unit build.

Portrait Chromium touch emulation passed joystick movement, pinch zoom, Fit, free orbit, recovery of a version 1 save, and the full repair and departure to Mycora.

The solid mesh contains 125,738 triangles, including the same 52,272 terrain triangles as before. Physical-phone frame rate has yet to be measured. Gate, pipes, tanks, rim walls and wreck fragments are environmental scenery.

### V3.2 portrait comparison

Each pair uses the equivalent local position and comparable framing at 390 × 844.

| View | Radius 34 | Radius 30 |
| --- | --- | --- |
| Market and village spacing | [Before](screenshots/v3.2/34-village.png) | [After](screenshots/v3.2/30-village.png) |
| Outpost entrance | [Before](screenshots/v3.2/34-outpost.png) | [After](screenshots/v3.2/30-outpost.png) |
| Factory entrance | [Before](screenshots/v3.2/34-factory.png) | [After](screenshots/v3.2/30-factory.png) |
| Salvage Basin | [Before](screenshots/v3.2/34-basin.png) | [After](screenshots/v3.2/30-basin.png) |

[Switchback](screenshots/v3.2/30-switchback.png) · [Rim overlook](screenshots/v3.2/30-basin-overlook.png) · [Whole planet](screenshots/v3.2/30-whole-planet.png)

## V3.1 settlement and landscape pass

The radius remains 34 units. The same five regional centers and 14 village houses are in use. The village footprints now occupy much more of the hillside, and the median nearest-house gap is 4.48 m from center to center. House positions and porch headings are individually authored. The market opens onto a crooked main street, with offshoots to the hillside lanes, wash crossing and western grove path.

| Area | Changes |
| --- | --- |
| Crashlands | Longer debris trail, larger rock clusters around the crash, and a separate outdoor camp 6.61 m from the parked spacecraft. Camp crates and lamps make it visible from the ship. |
| Frontier Village | Five market stalls with varied awnings, a water tower and shared trough, open standing space for residents, and benches and yards in the residential pockets. Lamps and short fences mark gates and turns. The wet wash branches off the main route with a gravel crossing, bank scrub and a small grove with a bench on the far side. |
| Mechanic’s Outpost | Garage and shed centers are now 6.32 m apart. A separate roadside service island has weathered pumps, coiled hoses, old tires and a muddy turnout. Equipment and Rivet remain in the main yard. |
| Old Industrial District | The generator has its own fenced work apron 8.82 m from the factory. The manor sits farther up the side lane. Crates, tires and an eroded drain define the service side. |
| Salvage Basin | The wreck and crane are 8.75 m apart. The delivery area moves across the floor, with a new cross-basin footpath between the western descent and eastern ramp. The outside bypass is still open. |
| Between regions | A dozen dry grove sites, more low rock formations, targeted scrub and short lookout detours fill longer gaps between landmarks. Distinct soil colors help separate the village dust, gray-green hardpack at the outpost and rusty industrial earth. |

The wash and turnout puddles are shallow terrain depressions with faceted water surfaces. The wash is static scenery with a walkable bed and no swimming, damage or water simulation. The service pumps are decorative and provide no fuel. The village keeps its five NPC reservations and the planet keeps all ten. The new assets use Vexora’s native procedural mesh and collision code.

### V3.1 playtest

- Sampled 17 marked routes at roughly 0.15 m intervals, then followed every route with the 120 Hz player controller. All route centerlines were clear. Maximum sampled rise/run was 0.54 on roads and 1.14 on tracks, below the 1.42 movement limit.
- The market hillside lane took 4.75 s. The wash loop link took 5.76 s, the western grove link 2.86 s, and the new cross-basin footpath 2.57 s at full input. A marked-route circuit through all five regions wrapped 360° in 60.17 s.
- A continuous playthrough collected all eight parts, used Rivet’s scanner, repaired the ship, and completed the flight to Mycora in 98.46 simulated seconds. Pickup indices and version 1 saves still use the existing format.
- Compared the other five planets’ generated terrain, scenery, shadows, pickups and collision data against the earlier baseline. All hashes matched.
- In 390 × 844 Chromium touch emulation, tested joystick movement, pinch zoom, Fit, free orbit, collision recovery from an older save, ship repair and the complete trip to Mycora. Reviewed all five regions and both hemispheres.
- Vexora’s solid mesh is 123,402 triangles, up from 92,418 in V3. Terrain resolution remains 52,272 triangles. The added geometry stays in the existing WebGL batches. Physical-phone frame rate remains unmeasured.

### V3.1 portrait captures

[Crashlands](screenshots/v3.1/01-crashlands.png) · [Market](screenshots/v3.1/02-frontier-village.png) · [Outpost](screenshots/v3.1/03-mechanics-outpost.png) · [Industrial district](screenshots/v3.1/04-old-industrial-district.png) · [Salvage Basin](screenshots/v3.1/05-salvage-basin.png)

[Whole planet](screenshots/v3.1/06-whole-planet.png) · [Far side](screenshots/v3.1/07-whole-planet-far-side.png) · [Wash](screenshots/v3.1/08-wash.png) · [Hillside](screenshots/v3.1/09-hillside.png) · [Dry grove](screenshots/v3.1/10-dry-grove.png) · [Service stop](screenshots/v3.1/11-service-stop.png)

## V3 geographical prototype history

Vexora now has five surface regions. The layout uses spherical longitude/latitude anchors and metre offsets around each site. Region terrain, roads, landmark placements, pickup positions and NPC reservations are defined in [vexora-layout.js](../../../src/js/worlds/vexora-layout.js). The material boundaries blend across ridges, scrub belts and valleys. Fences and banks frame selected approaches and leave open routes across the surface.

### V3 regions and retained landmarks

Coordinates below are longitude and latitude in degrees, rounded for this overview. The approximate shares use the strongest regional material weight at 30,000 equal-area samples of the sphere, including transitional land. They describe visual catchments with soft boundaries.

| Region | Anchor | Approx. share | V2 landmark mapping and V3 changes |
| --- | --- | ---: | --- |
| Crashlands | [5, −8] | 19.4% | **VEX-01 Crash site** retains the active ship pad. Zulu wakes at [0, 0] with a low rise, impact scar and debris trail between him and the ship. An outdoor repair camp sits east of the pad. **VEX-08 Dry wilderness** continues through the antenna at [24, 21] to the dry rock ridge and explorer trail near [44, 31]. |
| Frontier Village | [−43, 29] | 24.1% | **VEX-02 Frontier village** grows from six buildings on one street to fourteen houses across four blocks. An east gate opens onto the main street and market court. Side streets connect the rear lanes, supplies stall, benches, water tower and warm lamps. Five NPCs occupy the entrance, court, stall and streets. |
| Mechanic’s Outpost | [−65, −31] | 10.8% | **VEX-03 Repair workshop** becomes a compact gravel yard with the garage, existing salvage lift, shed, workbench, parts rack, battery and cable reel. Rivet and the assistant stand on the yard approach. The six tutorial tools are visible as inert props. |
| Old Industrial District | [−126, 24] | 19.7% | **VEX-04 Abandoned factory** retains its sawtooth roof, chimney, pipes and tank. The new generator and panel stand off the access road. **VEX-06 Forgotten mansion** moves to the raised neighboring lot near [−144, 34], reached by a fenced side lane. |
| Salvage Basin | [155, −25] | 26.0% | **VEX-05 Salvage crater** expands from a nominal 20.2 × 16.6 m ellipse to 31.0 × 26.8 m, about 2.5 times the projected footprint. The sampled center is about 3.3 m below the north rim. A broken spacecraft near [157, −24], crane at [166, −20] and marked delivery pad occupy the working floor. **VEX-07 Mine entrance** moves to the north rim near [158, −6]. |

The basin has an eastern road ramp, a western mine-to-floor descent and an eastern rim track. The south bypass follows lamps around the outside of the rocky creature territory centered near [147, −33] and joins the eastern ramp. The territory is reserved by rock clusters and short fences. The optional northern ridge walk and southern dry gullies are independent of salvage progression.

All ten [documented character positions](CHARACTERS.md) are reserved in layout data. Nine use static low-poly silhouettes, and Rivet retains the existing character and scanner interaction. NPC-06 also has a future destination at the crash repair camp. The calibration dish, generator, tools, crane, shipwreck and delivery pad are scenery. The mine, mansion and other buildings are closed surface exteriors.

### V3 scale and traversal

Radius stays at **34 units** with the existing **4.9 units/s** walking speed, camera and portrait zoom. A fixed-heading lap from spawn took **44.73 s** with terrain and collision enabled, compared with **43.72 s** in the V2 collision run. The denser scenery and alternate routes made a 30–32 unit experiment unnecessary for this pass.

Times are simulated at 120 Hz with full movement input, stopping within 0.2 m of the authored waypoints. They exclude exploration pauses and dialogue.

| Route | Time |
| --- | ---: |
| Awakening point to west ship approach | 1.18 s |
| Awakening point to ridge antenna approach | 4.78 s |
| Awakening point through village to west gate | 12.18 s |
| Village street circuit | 11.43 s |
| Village south lane to outpost | 8.03 s |
| Outpost to west ship approach | 9.46 s |
| Village west gate through industrial district | 10.66 s |
| Factory gate to eastern basin floor | 12.88 s |
| Eastern ramp alone | 1.54 s |
| Mine approach to basin floor | 3.35 s |
| Mine approach along east rim to ramp | 5.24 s |
| South bypass to the eastern ramp | 7.67 s |

### V3 verification and limits

- Sampled all six roads and eight tracks at roughly 0.15 m intervals and followed each with the fixed-step controller. The highest sampled rise/run was 0.81 on roads and 1.14 on tracks, below the 1.42 controller limit. Verified an attempted crossing into a village house stops at its collider.
- Walked a continuous route through all five regions, collected all eight active pickups, received Rivet’s scanner and used its hint, repaired the spacecraft and completed the flight to Mycora. The scripted run took 100.41 simulated seconds, including the 5.22 s flight. Pickup bit indices, including the coupler at index 1, and the version 1 save format retain their existing meaning.
- Compared mesh, terrain, shadow, pickup and collision buffers for all five other planets against the V2 checkout. Their hashes matched.
- Reviewed the player camera and both hemispheres in Chromium at 390 × 844 CSS pixels. Exercised touch joystick, pinch, Fit, free-view drag and movement lock. Continue recovered a legacy bearing inside a house and preserved its pickup mask. A saved 8/8 run passed touch-button repair and the full departure to Mycora.
- The V3 solid mesh has 92,418 triangles, including the same 52,272 terrain triangles as V2. It uses the existing batched WebGL mesh, locally generated low-poly scenery and V2’s CC0 boulder. The portrait check used desktop Chromium and software WebGL. Frame rate and sustained responsiveness on a physical phone remain unmeasured.
- The original [Sculta toolbox](../../../tools/assets/models/vexora-toolbox.sculta) generated in strict mode. Three.js verified the [GLB](../../../tools/assets/exports/vexora-toolbox.glb) at seven meshes, 164 triangles and two materials. The [studio preview](../../../tools/assets/previews/vexora-toolbox.png) and GLB stay in the asset tools. The game draws a matching primitive toolbox through its native geometry code.
- NPC staging, terrain scale and scenery composition are prototype decisions. The future creature, calibration, crane, generator and workshop equipment have no quest or puzzle behavior.

### Portrait captures

- [Crashlands](screenshots/v3/01-crashlands.png)
- [Frontier Village](screenshots/v3/02-frontier-village.png)
- [Mechanic’s Outpost](screenshots/v3/03-mechanics-outpost.png)
- [Old Industrial District](screenshots/v3/04-old-industrial-district.png)
- [Salvage Basin](screenshots/v3/05-salvage-basin.png)
- Whole planet, [village and Crashlands side](screenshots/v3/06-whole-planet.png) and [basin side](screenshots/v3/07-whole-planet-far-side.png)

## V2 world generation history

Vexora expands from a 10-unit sphere to a 34-unit sphere. The player still walks at 4.9 units per second with radial gravity, a transported tangent frame, and the same slope limit. In the fixed-step game simulation at 120 Hz, the same unobstructed great-circle input took **13.10 seconds** on the previous terrain and **44.12 seconds** on V2. A 55° starting heading from spawn also completed a **43.72-second** great-circle lap with the full V2 collision set and parked ship enabled. Road journeys vary with route choice and stops.

### V2 surface layout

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

### V2 terrain, models and compatibility

The terrain mesh, collision, bootprints and contact shadows sample the same cube-sphere triangles. Building foundations sit on graded ground, and larger structures use tangent-aligned footprint colliders. Deterministic scatter keeps the roads, settlement lots and salvage approaches clear. Muted dusty terrain, a dark teal sky, amber lanterns and warm window light set the twilight palette.

Models use the existing native WebGL mesh primitives. One imported boulder from para’s Low-poly rocks pack supplies the larger rock formations. The runtime mesh uses the CC0 model’s positions and faces with normalized coordinates and local material colors. Smaller rubble remains procedural. The Sculta proofs and tooling stay in `tools/assets/`. [Asset source](https://opengameart.org/content/low-poly-rocks) · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)

Vexora opens in a closer portrait view. Pinch still zooms in and out, and Fit shows the whole planet. The eight-bit salvage order, scanner, ship repair and Mycora departure use the existing progression. Version 1 saves retain their bearing and progress. If a saved bearing puts Zulu inside new geometry, Continue moves him to nearby clear ground. Older Vexora zoom values are mapped to the expanded view.

### V2 verification

- Walked all eight landmark approaches and collected all eight pickups through the fixed-step journey loop with collision enabled, then repaired the ship and reached Mycora.
- Compared the terrain and scenery buffers, contact shadows, pickups and collision data for Mycora, Aethron, Cryon, Nexaris and Lumora against the previous commit. All five matched.
- Tested in Chromium at 390 × 844 CSS pixels with mobile touch emulation. Reviewed the eight exteriors and exercised joystick movement, two-finger pinch, whole-planet Fit, save and resume, legacy save recovery, salvage pickup, repair and the flight to Mycora. The free view eye toggle, drag rotation, movement lock and return to the default player view also passed.
- The test used a desktop browser with touch emulation. Physical-phone performance and exploratory route times still need a device playtest. The mansion, garage and mine are exterior landmarks in this prototype.
- For the wider geography pass, a surface-distance check measured nearest region centers, sampled all road and trail waypoints against collision, and confirmed all eight pickups are reachable. A fresh 390 × 844 browser render could not be completed in this environment: the existing preview on port 3000 reports that WebGL is unavailable in the shared browser, and a second local preview could not bind to the occupied port. The prior mobile playtest above covers the original enlarged Vexora; the final region spread still needs a visual mobile recheck.
