# Lumora — Implementation

The expanded exterior is playable from **Explore worlds → Lumora** and through the existing flight from Nexaris. Lumora has a 32-unit radius, up from 10, with a close portrait view and the existing pinch and whole-planet controls.

## Home village and arrival

| Region | What the player sees |
| --- | --- |
| Landing | A teal landing circle with cream markings and a warm path into town. Zulu disembarks on the town side of the pad. |
| Village | Five cottages grouped around the plaza, with three roof and wall variants, chimneys, windows and flower boxes. |
| Zulu’s house | A larger blue-roofed cottage with a gold star above the door, on the lane toward the grove. |
| Plaza | A round paved space with a tiered fountain and benches. Mira waits on the arrival side for the existing homecoming dialogue. |
| Terraces | Four angled crop beds with three colorful crop varieties, stepping up along the path behind the pond. |
| Water | A turquoise pond with shallow margins and a dry, railed causeway. A separate meadow path goes around the south bank. |
| Nature | A flowering grove west of town and a meadow below the landing area. |
| Landmark | A gold-capped greenhouse dome with turquoise panels on a raised shelf across the pond. |

## Around the globe

The cottages, greenhouse and nearby trees are twice their original model size. The village layout gives the larger buildings room around the paths. The original village acts as the arrival hub. Roads lead to eight districts spread around the sphere, with links between their perimeter paths.

- The lake below the landing area and the lake on the far side have sandy banks and shore cottages.
- The orchard has planted rows of pink and green trees. The woodland has denser stands of taller evergreens.
- The farm and flower districts have planted rows and windmills. The stony ridge has a lighthouse and outcrops. The field rows, windmills, and lighthouse are about 30% larger, with openings through the fields where the paths cross.
- The far hamlet has six cottages around a small common. Smaller groves fill gaps between districts. Five residents offer optional dialogue at rest spots near the landing area, orchard, paddies, ridge, and hamlet.

The layouts, paths, camera defaults and pickup slots live in [lumora-layout.js](../../../src/js/worlds/lumora-layout.js). [lumora.js](../../../src/js/worlds/lumora.js) builds the scenery with the existing runtime mesh primitives. The world uses the shared cube-sphere terrain and matching ground collision. Buildings use the existing obstacle footprints, and the causeway is part of the walkable terrain. The terrain, water and scenery are generated locally and batched with the existing renderer.

Lumora retains the eight optional bloom slots and the existing Mira completion flag in version 1 saves. Saved surface headings are reused, with the existing nearest-clear-ground recovery for positions now covered by scenery. The same route and movement code handles Nexaris arrival, picker visits and resumed exploration.

## Verification

- Reviewed five whole-planet views at **390 × 844 CSS pixels**, including the side opposite the arrival hub. The world selector and whole-planet zoom worked in Chromium. A later portrait check reviewed the larger cottages, greenhouse and paddies, and opened Pip’s dialogue while Mira’s objective was active.
- The fixed-step movement check visited the original plaza, greenhouse, village, home, grove and terraces, and crossed the original pond in both directions. It also walked all 25 regional roads end to end and checked 3,242 points for obstructions.
- All six worlds generated successfully. Lumora generated **99,768 static triangles**, including terrain, scenery and baked shadows.

## Limitations and next pass

The buildings are exterior shells. Lakes, windmills and fountains use static geometry. The existing Mira scene serves as the playable ending placeholder.

Review the layout and walking pace on physical phones. Use approved concepts to refine the distant landscape, water edges and architecture. Stage the reunion and any home interior in a dedicated narrative pass.
