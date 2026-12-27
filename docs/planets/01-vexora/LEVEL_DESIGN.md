# Vexora — Five-region surface design V0.2

Status: creator-approved design direction, 27 December 2026. Quantities, coordinates and terrain tuning below are working blockout targets, not measured results. Supersedes the eight-major-region V0.1 plan; retain its eight landmarks and the existing V2 implementation where useful. No full quest implementation authorized by this document.

## Scale and density
Existing V2 radius 34, walk speed 4.9 units/s, measured simulated unobstructed lap 44.12 s. First improve density and geography at this scale, then compare a modest Vexora-only reduction (e.g. radius 30–32, roughly 38–41 s ideal flat lap) if travel still feels too empty or long. These are candidate values, not mandates. Prefer meaningful routes, visual variety and phone comfort to a fixed lap time. Preserve character/object proportions, radial gravity, slope limits, pinch zoom, curved horizon and save compatibility. Do not resize other worlds.

## Major surface regions
Illustrative area budget across the whole sphere, including transitional land; not exact quotas. Measure spherical area, not rectangular map area if reporting percentages.

| ID | Region | Working area share | Identity and landmarks |
|---|---|---:|---|
| R1 | Crashlands | 20% | Open dusty soil, impact scar, awakening point separated from ship by a small hill, wreckage trail, ship pad, temporary outdoor repair camp, rocky wilderness ridge, calibration antenna |
| R2 | Frontier Village | 25% | Larger inhabited settlement, compact dusty streets, clustered modular houses, village entrance, square, supplies stall, water tower, benches, fences, warm lamps; five NPC positions |
| R3 | Mechanic's Outpost | 12% | Compact gravel/hardpack yard, garage exterior, outdoor workbench, tool racks, lift, spare-parts yard, shed, two NPC positions |
| R4 | Old Industrial District | 20% | Rust-stained hardpack/rock, abandoned factory, outdoor generator and control panel, tanks, pipes, forgotten mansion exterior, retired worker position |
| R5 | Salvage Basin | 23% | Much larger walkable crater with terraced/sloped approaches, wrecked spacecraft, crane and delivery pad, scrap clusters, closed mine entrance, creature territory, safe bypass, salvage keeper position |

Dry wilderness is a landscape/transition feature, not a sixth region; retain a traveller position around Crashlands. Existing VEX-01 through VEX-08 are landmark IDs in IMPLEMENTATION.md, not new region IDs. Preserve or relocate them as required by coherent layout, with data-driven coordinates and an explicit old-to-new mapping.

## Terrain and connections
- Main route: awakening -> wreckage -> ship -> village -> workshop -> ship. Branches connect the industrial district and salvage basin; ridge antenna accessible from Crashlands. Include village-to-industrial, basin-to-workshop/crashlands and cross-country shortcuts as appropriate. No single compulsory circular road.
- Use gentle rolling ridges, shallow gullies, raised shelves, small dry alien groves and scattered rocks to fill otherwise empty transitions. Different terrain and prop clusters should reveal each region as the player rounds the sphere.
- Use material gradients at soft boundaries; ridges, fences, retaining walls, vegetation belts or rocky banks at selected hard-looking boundaries. Never surround major regions with impassable walls. Provide visible passes, safe slopes and alternative routes.
- Enlarge village through additional modular buildings and street blocks, outdoor gathering areas and props rather than uniform scaling. Enlarge crater substantially with meaningful traversable floor, rim, ramps and sightlines; avoid making it a collision trap. Keep workshop smaller and legible.
- Separate creature encounter space from peaceful bypass; no combat implementation now. Reserve machine approach/interaction spaces, camera clearance, NPC positions and pickup locations. Decorative structures must have clear closed entrances; no playable interiors.
- Balance visual density with deliberate quiet pockets. Avoid excessive random salvage scatter or lush Mycora-like vegetation. Distinct regional palettes within shared dusty twilight art direction; suggested baseline sky #192630, teal #354A50, earth #806451, rust #A46B49, sand #C2AD90, lantern #EBC17B.

## Prototype acceptance
- Five recognizable major regions with old landmarks retained, visible natural transitions, bigger village and crater, compact outpost, reduced barren travel, readable spherical horizon.
- Reach every region and required landmark by walkable routes; collision/terrain/contact shadows agree; no floating or clipping props, trapped crater paths, blocked pickups or camera problems.
- Preserve current eight-pickup/repair/launch flow until separate quest implementation. New quest equipment and NPC roles may be inert placeholders, not duplicate active pickups. Keep title, saves, touch and all other planets working.
- Compare scale/density options, test portrait 390 x 844 where possible, report actual lap/route timings, screenshots and limitations. Record actual implementation in IMPLEMENTATION.md. Use native runtime; Sculta only under AGENTS.md, tooling outputs outside src unless separately authorized.
