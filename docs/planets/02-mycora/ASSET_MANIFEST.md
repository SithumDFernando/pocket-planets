# Mycora environmental assets

The static environment is original, material-colored procedural geometry. The runtime meshes live in [Mycora scenery](../../../src/js/worlds/mycora.js), [plant geometry](../../../src/js/geometry/mycora.js), and [terrain profiles](../../../src/js/worlds/mycora-terrain.js). All references informed asset shapes and colors at the scale of Zulu and the ship.

| Asset family | Runtime geometry | Placement and collision |
| --- | --- | --- |
| Flower arch and meadow flora | Tapered live arch, folded-petal blossoms, broad-leaf rosettes, wind-bent stems, a swaying arch blossom and pollen | Arch feet have small colliders. The center and landing apron are kept open. |
| Elderwood trees and root gate | Forked crowns with open undersides, visible wind sway on select trees, root buttresses, and a short living passage with paired ribs and curved root spars | Trunks, gate feet, and thick exposed roots have footprints. Root tips and ferns are decorative. The trail has wider canopy setbacks. |
| Azure freshwater | Radial lake and pools, a connected stream network, faceted cascades, moving glints, foam, stone ford beds, lily pads and swaying reeds | The central lake is blocked by a simple collider. The shallow fringe and shore loop are walkable. Pads and reeds are scenery. |
| Moss cliffs and crossing | Terrain terraces, moss-capped stones, root crossing, runnel and tarn | The switchback and crossing use the cube-sphere terrain for footing. Large highland rocks have footprint colliders. |
| Fungal flora | Three cap profiles, gently pulsing gills on larger Sporewood caps, pale cap markings, paired crown-spore markers, ground clusters | Large stalks have footprint colliders. Small mushrooms and fern clusters are decorative. |
| Carnivorous plants | Upright pitcher cups with warm rims, and low snap traps with paired jaws and pale teeth | Decorative growth on basin banks and Sporewood edges. |
| Heartgrove tree | Swaying pink crown with a rose and amber halo, eight exposed roots, and broad golden veins with traveling lights | The trunk and thick root sections have footprints. A reserved clearing faces the tree. |
| Atmospheric motes | Sparse cyan spores, pink motes and gold meadow pollen with deterministic drift | Uses the existing additive mesh batch. Respects reduced-motion settings. |
| Reused game assets | Zulu, spacecraft, Sedge, Wisp, fuel spores, crown spore, contact shadows and pickup glows | Existing game models, rendering paths and interactions. |

References and gameplay screenshots live in the documentation tree. V1 uses geometry and vertex colors for the environment, with no imported models or texture assets. Source and status for the six supplied concepts are indexed in [Visual references](references/README.md).
