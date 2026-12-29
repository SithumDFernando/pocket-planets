# Mycora — Surface geography prototype V0.1

## Scope
Build a playable geographical prototype only. Preserve existing Mycora progression, pickups, controls, saves and other planets. No final NPCs, quests, dialogue, audio, interiors, new traversal systems or narrative changes. Inspect existing implementation before changes.

## Original placement brief
- Use deterministic region anchors distributed around the full sphere (unit direction vectors / angular distances or existing equivalent). Derive irregular boundaries with blended terrain and palettes; avoid planar hub-and-spoke topology or six independent spheres.
- Initial illustrative surface shares including transitional terrain: Bloomfields 20%, Elderwood 20%, Azure Basin 17%, Highlands 20%, Sporewood 18%, Heartgrove 5% (within the Elderwood major region). These are composition guidance, not exact quotas. Inspect the opposite side and poles.
- Keep current radius initially unless profiling and route checks justify adjustment. Preserve local prop spacing and player scale. Keep elevation modest relative to radius; radial up, terrain and collision must agree.
- Connect landing clearing to Elderwood and provide a connected walking loop through the remaining regions, with at least one alternate route. Heartgrove is an ordinary surface destination. Use actual walkable grades and clear widths, not decorative impassable stairs or roots across mandatory routes.
- Reserve a ground-level encounter clearing in Elderwood, a safe lakeshore site, a highland overlook, a fungal clearing and a sap-tree interaction site in Heartgrove. Use stable placement IDs where existing architecture supports them.
- Water stays in local depressions or streams flowing between terrain levels; no water spilling into space. Use simple local tangent or curved meshes, shoreline blending and safe walkable bypasses. Lily pads and bridges decorative unless existing movement supports them safely.
- Keep player visibility under canopies, especially in orbit and close view. Use small reusable assets, deterministic clusters, existing batching, restrained emissive accents, and optional cheap motion only if supported. No runtime dependency or broad renderer rewrite.

For the built layout, measured routes and playtest captures, see [Implementation V1](IMPLEMENTATION.md).

## Verification
Run existing checks, then serve src/ over HTTP. Test fresh and existing saves, Explore worlds, Mycora movement and existing pickups/progression, portrait touch controls, rotation and pinch zoom. Inspect whole sphere from several opposing angles and player-scale views of all six named environments. Record actual region anchors, shares or estimates, radius, route timings, counts/performance evidence, screenshots and limitations in IMPLEMENTATION.md. Do not claim physical mobile performance without testing a device. Keep unrelated planet/audio work untouched.
