# Lumora — Surface blockout V0.1

Working prototype scope: enlarge Lumora only, create recognizable exterior regions and a coherent spherical composition. Preserve existing traversal, radial gravity, camera, pinch zoom and the six-world journey. Target comfortable traversal rather than empty acreage; the earlier narrative bible's 40–60 second surface lap is an experimental range, not a requirement. Measure and report.

| ID | Region | Purpose |
|---|---|---|
| LUM-01 | Landing / arrival area | Ship landing, clear path into town |
| LUM-02 | Main village | Cozy cluster of modular homes |
| LUM-03 | Zulu's house | Distinct personal landmark, optionally near a garden |
| LUM-04 | Central plaza | Gathering and future reunion |
| LUM-05 | Gardens / farm terraces | Cultivated greenery, alien crops |
| LUM-06 | Water feature | River, stream, pond or coastline |
| LUM-07 | Nature zone | Grove, orchard, rolling hills or park |
| LUM-08 | Scenic landmark | Greenhouse, giant tree, observatory or other peaceful feature |

Connect arrival to village/plaza, make Zulu's house easily identifiable, place gardens and water together where practical, connect paths across water with a bridge or other readable crossing, and provide alternate scenic routes. Keep landmarks spaced yet visually rich. Exact spherical coordinates and landmark choice are left to reversible prototype experimentation. Reference art may refine layout later.

Prioritize terrain, paths, landmarks, buildings, water and gardens; defer detailed interiors, final reunion scripting, complex interactions and new NPC systems. No compulsory new challenge. Preserve current completion/save behavior until a dedicated narrative integration pass.

Acceptance: all eight regions recognizable; terrain and collisions agree; water crossings and routes traversable; bright readable portrait view; stable mobile movement and camera; other planets unaffected.

## V0.2 — Compact surface composition (27 December 2026)

This refinement supersedes the earlier enlargement target and eight-region acceptance criterion for Lumora only. Target radius **26 units** (current documented/source radius 32). Treat the earlier eight landmarks and later eight districts as places within no more than five major surface regions, not separate required regions. Proposed grouping:

| Major region | Landmarks and environmental content |
| --- | --- |
| Home village and arrival | Landing pad, welcoming lane, plaza/fountain, cottages with gardens, Zulu's distinctive house; reserve clear reunion staging and future home interior entrance. |
| Agricultural countryside | Rolling cultivated terraces, irregular crop plots, orchard, a windmill, farm sheds, hedges and connecting lanes; avoid giant uniform field grids. |
| Lakeside and gardens | One coherent main lake/pond system, readable banks, bridge or causeway, flowering gardens, greenhouse, benches and optional shoreline trail. Secondary water only if composition benefits. |
| Woodland and meadow | Layered groves, open flower meadows, winding paths, gentle hills, occasional picnic/rest spots; transition naturally into farmland and village. |
| Scenic ridge / outer hamlet | Distinct raised terrain, lookout or existing lighthouse, small hamlet if space permits, scenic trail and distant views; consolidate redundant cottages or landmarks. |

Composition: establish region anchors, terrain silhouettes, clear routes and open gathering spaces first. Maintain a readable arrival-to-plaza-to-home route and optional scenic loops; use slopes, vegetation belts, fences, banks and field edges to soften transitions. Review all hemispheres; quiet fields/meadows should be intentional rather than bare stretches. Avoid overcrowding by removing redundant assets, varying cluster spacing and maintaining road and collider clearances. Keep local authored cluster distances where possible when reprojecting to smaller radius; compress inter-region travel, not every individual object. Do not retain all existing districts/props merely to meet an asset count.

Implementation scope: Lumora exterior only; inspect all radius-dependent coordinates (including regional helpers, terrain, roads, water, collision, camera, pickups and saved headings). Keep existing named NPCs, dialogue, eight bloom slots, completion flag and Nexaris arrival functional; reserve future story locations without creating new quests or changing dialogue. Follow shared worldbuilding/low-poly specs. No renderer overhaul, new dependencies or unrelated planet edits.

Acceptance: radius 26 in authoritative configuration; coherent all-angle sphere and readable portrait gameplay; clear routes and water crossings; no overlapping/floating props or blocked NPCs/pickups; compare traversal times, static triangles and screenshots before/after; test existing save recovery, picker, arrival and ending. Record actual results and physical-phone limitations in IMPLEMENTATION.md. Prioritize fewer well-placed assets over increased triangle count.
