# Lumora — Compact exterior

Lumora is playable from **Explore worlds → Lumora** and through the existing flight from Nexaris. The compact layout uses the final **25-unit radius** requested for this pass. The earlier 26-unit figure in the V0.2 design notes was the planning target. The comparison below uses the 32-unit V0.10 exterior at `762e8a9`. The deployed V0.10 modules used for the portrait inspection matched that checkout.

## Geography and scale

| Region | Placement and changes |
| --- | --- |
| Home village and arrival | The arrival pad, plaza and Mira keep their immediate relationship. The welcome lane ends at the open plaza edge. A path along the west rim skirts the fountain and branches toward the blue-roofed home and onto the woodland road. Four cottages and Zulu’s house have separate lots. Their original model sizes were retained. |
| Agricultural countryside | The mill and shed sit in the rolling east countryside around 91° E, 15° S. Three irregular crop plots flank the lanes. The orchard sits south of the mill around 97° E, 39° S. Smaller planted strips and a windbreak carry the farm into the far-side pasture around 150° E, 22° S. |
| Lakeside gardens | The original 5.6 × 4.5-unit pond half-extents, water level and railed causeway are retained as the single main water feature. The crossing follows the basin’s own tangent axis. A dry path rounds the south bank. Four stepped beds sit north of the crossing. The full-size greenhouse moved to a shelf around 59° E, 26° N, with a garden approach on one side and the ridge trail on the other. |
| Woodland and meadows | Groves form an irregular edge around the western glade at 96° W, 17° N. Flower drifts, mixed tree stands and low swells mark the southern commons and far-side meadow. Broad meadow interiors leave room for walking and keep the tree edges visible from the globe view. |
| Scenic highlands | A chain of summits and saddles extends from the northeast to the opposite hemisphere. The full-size lighthouse sits at 80° E, 47° N. Layered exposed rock and a few outcrops mark the crest. An optional route climbs past the lighthouse, crosses the saddles and descends through the far-side pasture. |

The layout replaces the repeated district rings, duplicate lakes, second mill, shore housing and far hamlet with six connected roads and six secondary trails. Five blended ground palettes carry the regions into one another. Local lots and clusters are authored in tangent-plane units before projection onto the new sphere. Retained model, collider and bed dimensions use their existing scales. The terrain grid remains 58 per cube face. Lumora’s default zoom is 2.75 (previously 3.35), which keeps the portrait view close to the previous on-screen character scale. The renderer, camera controls and save format use the existing runtime.

[Layout, roads and gameplay anchors](../../../src/js/worlds/lumora-layout.js) · [Geographic relief and color](../../../src/js/worlds/lumora-regions.js) · [Procedural scenery](../../../src/js/worlds/lumora.js)

## Before and after

| Measure | V0.10 exterior | Compact exterior |
| --- | ---: | ---: |
| Base radius | 32 units | 25 units |
| Base circumference | 201.06 units | 157.08 units |
| Static triangles, including contact shadows | 99,768 | 64,036 |
| Obstacle entries, including resident footprints | 346 | 131 |
| Lowest and highest terrain vertices relative to base radius | −0.84 to +5.46 units | −0.66 to +6.20 units |
| Authored route polylines | 32 | 12 |
| Disembark to Mira’s action range | 0.96 s | 0.96 s |
| Plaza west lane to Zulu’s approach | 1.36 s | 1.52 s |
| Causeway bank to bank, either direction | 2.31 s | 2.58 s |

Times use the actual player and terrain collision code at 120 steps per second with full directional input, stopping at the listed endpoint or action range. They exclude conversation, hesitation and sightseeing. The revised optional south-bank bypass took **4.93 s**. The woodland glade → far saddle → outer pasture → woodland glade loop took **26.25 s**. The greenhouse approach → lighthouse trail → far saddle → south farm road took **19.67 s**. Those routes follow the compact layout.

## Verification

- Walked all 12 road and trail centerlines in both directions at the fixed step. Checked 4,782 points spaced up to 0.12 units apart against scenery and resident colliders. All centerlines cleared with the landing pad vacant. Separately timed the arrival route with the ship parked. The sampled inner causeway centerline stayed at least 0.02 units above the nominal water level, and the bypass cleared in both directions.
- Verified clear ground at all eight bloom slots and access to each of the six NPCs from the trail network. Generated all six worlds, compared static meshes, shadows, obstacle data and pickups against the baseline, and obtained identical results for the five other planets.
- In Chromium at **390 × 844 CSS pixels**, verified the world picker, touch joystick, two-finger pinch and whole-planet fit. Launched from an aligned Nexaris save, watched the existing flight land, completed both Mira lines, opened all five neighbor dialogues, collected all eight blooms and reloaded with the completion flag and bloom mask intact. A version-1 Lumora save whose old standing spot now lies inside the greenhouse recovered onto clear ground and retained its bloom mask, home flag and relative zoom.
- Inspected the updated planet with the gameplay camera in all five regions and with the globe centered from six directions, including the opposite hemisphere and both poles.

[Before and after](captures/before-and-after.webp) · [Six globe views](captures/compact-globe.webp) · [Portrait gameplay and Nexaris arrival](captures/compact-portrait.webp)

## Limitations

Water remains decorative over walkable terrain. Buildings are exterior shells, and the fountain and windmill are static. Mira’s existing dialogue is the playable homecoming. Chromium used software WebGL and emulated touch. Physical-phone frame rate, memory use and walking comfort remain unmeasured.
