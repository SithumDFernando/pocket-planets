# Lumora — Implementation

The first exterior blockout is playable from **Explore worlds → Lumora** and through the existing flight from Nexaris. Lumora has a 32-unit radius, up from 10, with a close portrait view and the existing pinch and whole-planet controls.

## Surface layout

| Region | What the player sees |
| --- | --- |
| Landing | A teal landing circle with cream markings and a warm path into town. Zulu disembarks on the town side of the pad. |
| Village | Five cottages grouped around the plaza, with three roof and wall variants, chimneys, windows and flower boxes. |
| Zulu’s house | A larger blue-roofed cottage with a gold star above the door, on the lane toward the grove. |
| Plaza | A round paved space with a tiered fountain and benches. Mira waits on the arrival side for the existing homecoming dialogue. |
| Terraces | Four angled crop beds with three colorful crop varieties, stepping up along the path behind the pond. |
| Water | A turquoise pond with shallow margins and a dry, railed causeway. A separate meadow path goes around the south bank. |
| Nature | A flowering grove west of town, a meadow below the landing area, and scattered tree stands along a trail around the planet. |
| Landmark | A gold-capped greenhouse dome with turquoise panels on a raised shelf across the pond. |

The layouts, paths, camera defaults and pickup slots live in [lumora-layout.js](../../../src/js/worlds/lumora-layout.js). [lumora.js](../../../src/js/worlds/lumora.js) builds the scenery with the existing runtime mesh primitives. The world uses the shared cube-sphere terrain and matching ground collision. Buildings use the existing obstacle footprints, and the causeway is part of the walkable terrain. The terrain, water and scenery are generated locally and batched with the existing renderer.

Lumora retains the eight optional bloom slots and the existing Mira completion flag in version 1 saves. Saved surface headings are reused, with the existing nearest-clear-ground recovery for positions now covered by scenery. The same route and movement code handles Nexaris arrival, picker visits and resumed exploration.

## Verification

- In touch-enabled Chromium at **390 × 844 CSS pixels**, device scale factor 2, the picker opened Lumora and returned to Vexora. A seeded Nexaris save launched the normal flight, landed at the pad, and continued by joystick to Mira and across the causeway. Pinch zoom and whole-planet fit worked. Portrait captures were reviewed for Zulu, paths, landmarks, and HUD visibility.
- Reload restored completion and selected zoom. A version 1 Lumora fixture kept its bloom mask and completion flag and relocated an obstructed position to clear ground. The browser run reported no page errors.
- A fixed-step check using the game’s movement code visited the plaza, crossed the pond in both directions, reached the greenhouse approach, and followed the village, home, grove and terrace routes. The scenic path around the globe took **43.2 seconds** at full input with no stops. That is simulated walking time.
- All six worlds generated successfully. Lumora generated **78,036 static triangles**, including terrain, scenery and baked shadows. This is a mesh count.

## Limitations and next pass

The houses and greenhouse are exterior shells. The pond and fountain use static facets and highlights, and the pond margins can be waded. The far hemisphere is intentionally open terrain with sparse stands. The existing Mira scene still serves as the playable ending placeholder.

Review the layout and walking pace on physical phones. Use approved concepts to refine the distant landscape, water edges and architecture. Stage the reunion and any home interior in a dedicated narrative pass.
