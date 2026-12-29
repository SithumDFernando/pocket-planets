# Mycora V1 environmental assets

The static environment is original, material-colored procedural geometry. The runtime meshes live in [Mycora scenery](../../../src/js/worlds/mycora.js), [plant geometry](../../../src/js/geometry/mycora.js), and [terrain profiles](../../../src/js/worlds/mycora-terrain.js). All references informed asset shapes and colors at the scale of Zulu and the ship.

| Asset family | Built for V1 | Placement and collision |
| --- | --- | --- |
| Flower arch and meadow flora | Tapered live arch, folded-petal blossoms, broad-leaf rosettes, small flowering drifts | Arch feet have small colliders. The center and landing apron are kept open. |
| Elderwood trees and root gate | Branched trunks, layered faceted crowns, terrain-following roots, ferns, broad-leaf undergrowth | Solid trunks and arch feet have colliders. Root tips and ferns are decorative. Tall growth stays off the main path. |
| Azure freshwater | Radial lake and pools, faceted cascade ribbons, shoreline stones, cutout lily-pad meshes, aquatic blossoms and reeds | The central lake is blocked by a simple collider. The shallow fringe and shore loop are walkable. Pads and reeds are scenery. |
| Moss cliffs and crossing | Terrain terraces, moss-capped stones, root crossing, runnel and tarn | The switchback and crossing use the cube-sphere terrain for footing. Large highland rocks have footprint colliders. |
| Fungal flora | Three cap profiles, tinted radial gills, pale cap markings, paired crown-spore markers, ground clusters | Large stalks have footprint colliders. Small mushrooms and fern clusters are decorative. |
| Heartgrove tree | Pink, coral and lavender crown, eight exposed roots and a warm luminous vein treatment | The trunk has a collider. A reserved clearing faces the tree. |
| Atmospheric motes | Sparse cyan spores and pink pollen with deterministic drift | Uses the existing additive mesh batch. Respects reduced-motion settings. |
| Reused game assets | Zulu, spacecraft, Sedge, Wisp, fuel spores, crown spore, contact shadows and pickup glows | Existing game models, rendering paths and interactions. |

References and gameplay screenshots live in the documentation tree. V1 uses geometry and vertex colors for the environment, with no imported models or texture assets. Source and status for the six supplied concepts are indexed in [Visual references](references/README.md).
