# Worldbuilding and geographical implementation

Use this as shared production guidance for Pocket Planets. Planet-specific identity, canon, approved layouts and explicit task constraints still come from the relevant planet documents.

## Design a place, not a prop list

- Establish a small number of legible regions. Give each a distinct silhouette, terrain profile, ground palette, landmark language and density. A player should be able to tell where they are from the surface and the whole-planet view.
- Compose each region around places and routes. A settlement has streets, yards, gathering spaces, service spots and edges. An industrial area has access, work zones and structures. Wilderness has ridges, saddles, valleys and optional loops. Do not rely on isolated landmark props to explain geography.
- Keep variation purposeful. Use authored clusters, paths and negative space as compositions instead of uniform grids or indiscriminate random scatter. Randomness can vary small details after composition is established.
- Provide quiet areas for traversal, puzzles and future encounters, but inspect every hemisphere and the orbit view for large accidental blank expanses. Add a meaningful landform, route, edge, vegetation patch or distant silhouette where that improves the reading.
- Match the world's identity. Dry worlds can use sparse groves and scrub, weathered infrastructure, dust, debris, pools or mineral colors where they fit. Avoid importing another planet's defining vegetation or materials.

## Layout and scale

- Plan region anchors, landmark footprints, routes, transitions and reserved future character or gameplay sites before adding detail props.
- When changing sphere radius, preserve local tangent-plane distances between objects inside authored clusters. Reproject the layout onto the new sphere and allow inter-region travel distance to absorb the scale change. Check footprints, collider clearances, route grades and camera framing after reprojection.
- Build soft regional transitions with blended materials and intermediate terrain. Use ridges, shallow valleys, scrub belts, walls or fences to communicate boundaries without closing open-world routes.
- Give settlements irregular but intentional spacing. Leave lots, road widths, gathering areas and clear character staging space; avoid rigid house grids and packed housing blocks.
- Shape large terrain features into traversable routes. Give craters walkable slopes, rim options and bypasses where hazards or future content may occupy the floor. Keep natural scenery and optional exploration routes alongside quest geography.
- Reserve positions in design/layout data for planned characters and landmarks. Do not instantiate decorative humanoid stand-ins without the real character interaction and collision behavior. Keep explicitly playable prototype characters intact.

## Implementation and verification

- Preserve the established engine, controls, save compatibility, other planets and existing gameplay unless the task explicitly authorizes broader changes.
- Prefer deterministic, authored procedural geometry and placements that fit existing native mesh batching. Keep terrain rendering and terrain collision sampling consistent. Avoid adding runtime dependencies for offline asset authoring.
- Verify a fresh browser session and compatible old saves. Walk marked roads, trails, slopes and bypasses using the actual movement and collision code. Test pickups and existing progression affected by the work.
- Review player-height views, each region, both hemispheres and the whole sphere. Check portrait mobile framing and touch controls. Compare non-target planets when shared code changes.
- Record actual coordinates or placement references, scale choices, route timings, checks, captures and remaining limits in the planet's implementation notes. Separate measured results from design intent.
