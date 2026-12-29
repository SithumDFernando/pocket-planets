# Mycora visible plant motion and Heartgrove glow

Wind now moves the big Bloomfields arch flower, selected lantern plants, and a handful of canopy trees, including the Heartgrove tree. The meadow flowers and basin reeds bend farther. Baked low-poly plant meshes deform more toward their tips, with their roots and the walkable surface fixed. Plants outside the visible camera area are skipped.

Heartgrove has a richer pink crown, mauve moss underfoot, and thicker golden veins along all eight roots. A soft rose and amber halo breathes around the crown while smaller lights travel along the roots. Two neighboring pink trees now carry softer rose auras and subtle root lights, framing the landmark while keeping the central tree visually dominant. Reduced motion holds the plants at rest and keeps the aura and root light steady.

The static solid batch contains 410,681 triangles. The full environmental motion pass peaked at 9,475 triangles across sampled bearings and times before viewport culling. In the sampled Bloomfields poses, animated vertices moved up to 1.72 surface units. Reduced-motion poses were time-independent. The 120 Hz checks cleared all eleven routes in both directions, recovered an existing version 1 save, and finished the eight-spore run through Aethron. The other five planets matched the prior scene hashes. Physical-phone performance remains unmeasured.

[Heartgrove at walking scale](screenshots/heartgrove-glow/heartgrove.webp) · [Heartgrove from orbit](screenshots/heartgrove-glow/heartgrove-orbit.webp) · [Bloomfields sway clip](screenshots/heartgrove-glow/bloomfields-sway.webp)

## Previous living forest pass

The Azure spring now sends directional highlights down its cascade into a lighter pool inlet with expanding foam arcs. Moving highlights also trace the other authored streams and tributaries. Small stone beds mark selected shallow fords where trails cross the water. Flow cues are visual and follow the existing water geometry. The surface remains a set of authored ribbons and pools.

Reeds sway at Azure Basin. Bloomfields has small wind-bent flowers and drifting gold pollen, and eleven large Sporewood caps carry a slow pulse on their gills. Elderwood's woven gate now has two grounded ribs connected by curved root spars. Four roots grip rocks at the sides of the existing Highland causeway. A brighter, branching sap vein on the Heartgrove tree faces the clearing. The trail center stays open through the gate and over the causeway.

The effects use the existing solid and additive batches. Reduced-motion mode holds the reeds, flowers and Azure foam in a resting pose and skips the moving water glints, pollen and gill pulses. The ambient pass retains the current eight-spore progression and save format.

The static solid batch contains **420,523 triangles**. The separate motion batch peaked at 1,167 triangles across sampled bearings and times. All eleven routes passed in both directions at 120 Hz. The continuous run gathered eight spores, refueled and reached Aethron in 93.21 simulated seconds. The Azure version 1 save recovered to walkable ground with all three pickup bits intact. Scene mesh, shadow, pickup and collision hashes for the other five planets matched the prior pass.

Portrait Chromium at 390 × 844 was used for the touch and save checks and these screenshots. Physical-phone performance remains unmeasured.

[Azure cascade](screenshots/living-forest/azure-cascade.webp) · [Elderwood passage](screenshots/living-forest/elderwood-passage.webp) · [Highland crossing](screenshots/living-forest/highland-crossing.webp) · [Bloomfields, Heartgrove and Sporewood](screenshots/living-forest/regional-details.webp) · [Whole planet](screenshots/living-forest/whole-planet.webp)

## Previous open canopy and watershed pass

The planet keeps its 25-unit reference radius. Broader meadow shoulders, a deeper Elderwood hollow and Sporewood fold, and stronger rock ledges give the sphere a more varied profile. The existing heightfield softens ledges at trail cuts and supplies the same footing to the player, shadows and surface props.

Seven terrain-following stream links join Azure Basin, the six outlying pools and the highland tarn. The Azure spring reaches the network through its existing cascade. The new links join the pool interiors and the existing carved inlets read as tributaries. Water ribbons and channel banks share the same centerlines. The cuts taper out on trails, creating shallow fords. The surface water is stylized and static. The authored links follow local relief and do not simulate downhill flow.

Large trees use one level of paired forks above each scaffold branch and carry foliage at the tips. Elderwood has broad layered leaf clusters, fan trees carry folded blades, and bell trees carry small hanging lights. The Heartgrove tree uses the open crown with a pink palette and golden root veins. Tree placement leaves wider sight lines along the marked paths and preserves open approaches to pickups. In Elderwood, a second rib and diagonal bindings thicken the living arch. There are pitcher plants on wet banks and open snap traps along Sporewood’s edges.

The thick, exposed root segments reuse the existing oriented footprint collision. Segments close to a trail, landing approach or pickup omit the footprint so those approaches stay clear. Tapered tips and small fork roots sit close to the ground. The root gate remains open between its feet, and the terrain under the highland causeway still supplies the walking surface.

The solid mesh contains 419,037 triangles compared with 442,369 at `e392697`. Its outermost vertex is 34.414 units from the center, inside the existing 35-unit camera depth. In three alternating Node runs, median first scene activation was about 4.8 seconds for both versions on the Cloud machine. This measures CPU generation and excludes the WebGL upload. The 120 Hz movement controller traversed all eleven routes in both directions with the ship parked and scenery colliders enabled. The highest sampled rise/run was 1.32. The continuous story run collected eight spores, refueled and completed the flight to Aethron in 93.21 simulated seconds. A version 1 save seeded in Azure Basin recovered to a walkable position with all three pickup bits intact. Mesh, shadow, pickup and collision data for the other five planets matched the baseline.

## Captures

Portrait Chromium with software WebGL at 390 × 844 passed world selection, touch joystick, pinch zoom, Fit, free orbit and version 1 resume. The orbit views cover four orientations. Gameplay shots show the normal walking camera at controlled player bearings. Performance on physical phones remains unmeasured.

[Four orbit views](screenshots/watersheds/orbit-views.webp) · [Elderwood root gate](screenshots/watersheds/elderwood-root-gate.webp) · [Azure shore](screenshots/watersheds/azure-shore.webp) · [Highland crossing](screenshots/watersheds/highland-crossing.webp) · [Heartgrove](screenshots/watersheds/heartgrove.webp) · [Sporewood](screenshots/watersheds/sporewood.webp)

## Previous landscape and canopy pass

The 25-unit sphere has six new freshwater basins beyond Azure Basin. Their inlets follow carved channels and short cascades. Moss shelves, stony escarpments and wet banks give the planet stronger contours at Fit zoom.

Thirty authored grove sites place silhouettes around both hemispheres. Twisted trees have braided trunks and forked buttresses. Fan trees carry folded, ribbed leaves and bell trees carry hanging luminous pods. Giant flowers, layered rosettes and lantern plants add detail at walking distance. Larger solid assets stay outside the route and landing clearings. The most detailed leaves and roots are used on prominent plants, with simpler geometry for scattered growth.

The static mesh is built in typed chunks before uploading the normal WebGL batch. The renderer uses its existing additive pass for the lantern halos. The updated landscape retains the existing spore indices and progression.

The solid batch contains 442,369 triangles. The tallest generated vertex is 33.80 units from the center, within the 35-unit camera depth range. The final route run cleared all eleven routes and finished all eight spores, refueling and flight to Aethron in 84.73 simulated seconds. A version 1 save kept its pickup bits when resuming near the lake. The five other planets matched the existing scene hashes. Portrait captures used Chromium with software WebGL. Physical phone performance remains unmeasured.

[Four orbit views](screenshots/landscape/orbit-views.png) · [Root canopy](screenshots/landscape/06-root-canopy.png) · [Bell grove](screenshots/landscape/07-bell-grove.png)

## Initial radius 25 pass

Mycora now has a **25-unit radius**, with the existing explorer scale and 4.9-unit-per-second walking speed. Normal play opens at **2.35×** zoom for readable terrain and character framing. Fit returns to a whole-planet view. The six biome anchors and the eight spore indices carry forward. The landing site, Sedge and Wisp sit near the starting bearing, and the launch approach reaches the ship interaction at walking distance.

The extra space holds a rolling meadow ridge, an Elderwood hollow, the Azure banks, a second highland ridge, a broad fold in Sporewood, and a shoulder above Heartgrove. Rock bands follow these landforms. A canopy loop and a southern ridge path branch from the main walking circuit. Azure Basin and the highland watershed use a wider local footprint, including the shore path and crossing. Authored groves and more ground cover frame the routes, with simpler canopies on scattered trees.

The final world uses 286,537 solid triangles and 3,204 static shadow triangles. The 120 Hz controller cleared all eleven routes with the parked ship and colliders enabled. The steepest sampled rise/run was 1.32. A continuous run collected all eight spores, refueled, and arrived on Aethron in 84.43 simulated seconds. A version 1 save with three collected spores resumed on clear ground with the pickup mask intact. Generated scene data for the other five worlds matched the previous baseline. Physical phone performance remains unmeasured.

The original 10-unit prototype and its captures are documented below.

## Original Mycora geographical prototype V1

Mycora has five major regions on one continuous exterior. Heartgrove is a smaller destination on the outer edge of Elderwood. The prototype keeps the original **10-unit radius**, **4.9 units per second** walking speed and radial surface movement. The default player view opens at **1.22×** zoom. Fit shows the whole world and the eye button unlocks free orbit.

## Geography

Longitude starts at the original spawn bearing and increases toward +X. Latitude increases toward +Y. Shares are the strongest material weight over 30,000 equal-area samples and are rounded independently. Transition zones blend from the neighboring palettes.

| Region | Longitude, latitude | Surface share | Built landmarks and routes |
| --- | --- | ---: | --- |
| M01 Bloomfields | 0°, −9° | 18.1% | A rolling open meadow with a graded ship apron, a branching pale footpath, a large flower arch and the two pink caps below the crown spore. |
| M02 Elderwood | −70°, 30° | 17.0% | Exposed root systems and layered green canopies frame a walk through the root arch to an encounter clearing. The south branch goes to Sporewood. |
| M03 Azure Basin | 76°, 23° | 19.1% | A shallow-edged turquoise lake and rock-studded shore path wrap around lily pads and reeds. A raised spring feeds a stepped inlet into the lake. |
| M04 Verdant Highlands | 154°, −12° | 22.1% | Moss shelves rise toward an overlook. The main route crosses a low, terrain-backed root causeway, takes a switchback onto the overlook or skirts the ridge toward the lake. A short runnel ends in a tarn. |
| M05 Sporewood | −100°, −46° | 18.0% | Violet and cyan brackets and toadstools line a winding southern trail and a smaller clearing. A forest connector closes a second walking loop. |
| M06 Heartgrove | −119°, 32° | 5.8% | A pink-canopied tree with golden veins and exposed roots overlooks a flower-edged clearing on the way from Elderwood toward the Highlands. |

[Layout data](../../../src/js/worlds/mycora-layout.js) owns the anchors, routes, pickup bearings, and stable landmark and clearing IDs. The terrain profiles use authored basins, a raised crown-spore approach, and softened grades where paths cut across the highland terraces. Rendered terrain and character footing use the same cube-sphere triangles. The bridge is a broad root laid across a terrain saddle, with its ends and walking surface following the ground. Water is radially aligned and the deep center of the main lake uses the existing obstacle system.

## Playable scope

Sedge, Wisp and the eight-spore goal are retained. The pickup bearings spread across the surface, and the existing save-mask order and crown-spore index remain compatible with version 1 saves. The landing site is retained and the disembark point is slightly farther from the hull for a clear arrival. The same ship interactions refuel Mycora’s ship and continue to Aethron. Explore worlds supports a direct sightseeing visit. Begin a journey through Vexora to bring the ship to Mycora.

The encounter, lake shore, overlook, fungal clearing, Heartgrove clearing and landing all have stable positions for future content. Final creatures, NPC behavior, puzzles, Lumin Sap, story sequences, dialogue and audio are deferred. The pools and streams have static surfaces and stylized foam, with no swimming simulation. The root crossing is terrain-backed and does not offer a second walking level below it.

## Runtime and playtest

Mycora uses the native WebGL solid and contact-shadow batches. Static plant and water geometry uses material and unlit vertex colors. The terrain contains **49,152 triangles**. Sparse motes share the existing glow pass and are disabled in reduced-motion mode. See the [asset manifest](ASSET_MANIFEST.md).

The generated solid batch contains **139,609 triangles**, including terrain, plus **1,080 static contact-shadow triangles**. The dynamic motes add at most 128 triangles to the existing glow batch. The five other planets' generated terrain, meshes, shadows, pickup data and collision data match the latest-main baseline at `8c50400`. Physical-device performance remains unmeasured.

The routes below were sampled at roughly 0.085-unit intervals and driven end to end using the 120 Hz movement controller with the parked ship and colliders present. Timings are at full input, including acceleration and waypoint turns. Every route centerline was clear, and the highest sampled rise/run was **1.21**, below the controller's **1.42** limit.

| Route | Time |
| --- | ---: |
| Meadow and flower arch to Elderwood | 3.72 s |
| Elderwood to Heartgrove | 1.96 s |
| Heartgrove to Highlands across the root crossing | 6.24 s |
| Highland switchback to the overlook | 2.19 s |
| Highland saddle to Azure Basin along the shore | 6.61 s |
| Shore to Bloomfields | 3.57 s |
| Bloomfields via Sporewood to the Highlands | 7.91 s |
| Sporewood to Elderwood | 3.38 s |
| Meadow fork to the ship interaction zone | 0.44 s |

The continuous fixed-step run spoke to Sedge, collected eight spores, refueled at the ship and completed the flight to Aethron in **43.42 simulated seconds**. A version 1 save with three pickup bits and a position inside the new lake collider resumed at a clear bearing with its mask intact.

A fresh portrait Chromium session passed Explore worlds, keyboard movement, touch joystick, two-finger pinch, Fit, and a full touch orbit with no player movement in free view. The picker opened each of the other five worlds. Continue recovered the legacy lake bearing. A saved 8/8 session passed the touch refuel action, full animated flight and arrival save on Aethron. The session reported no browser console or page errors.

## Portrait captures

Captured at 390 × 844 in Chromium with software WebGL. The regional shots use controlled player bearings and the in-game camera. The overviews show opposing sides of the same sphere with Fit and free view.

| Region | Capture |
| --- | --- |
| Bloomfields | [Flower arch and ship clearing](screenshots/v1/01-bloomfields.png) |
| Elderwood | [Forest path and root arch](screenshots/v1/02-elderwood.png) |
| Azure Basin | [Lily pads, shoreline and inlet](screenshots/v1/03-azure-basin.png) |
| Verdant Highlands | [Root crossing and tarn](screenshots/v1/04-verdant-highlands.png) · [Overlook](screenshots/v1/09-highland-overlook.png) |
| Sporewood | [Fungal trail](screenshots/v1/05-sporewood.png) |
| Heartgrove | [Ancient tree and flower clearing](screenshots/v1/06-heartgrove.png) |
| Overviews | [Bloomfields and basin side](screenshots/v1/07-overview-nearside.png) · [Heartgrove and southern trail side](screenshots/v1/08-overview-farside.png) |

At this scale the reference silhouettes read most clearly as the flower gate, stepped lake inlet, layered woodland crowns, violet and cyan caps, and the pink Heartgrove crown. The terrain-backed crossing, short cascades and modest terraces fit the current walking controller. The six supplied concept images were visible in the task conversation, and their original files were unavailable in the workspace.
