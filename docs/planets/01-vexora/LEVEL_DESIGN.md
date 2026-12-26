# Vexora — Surface blockout V0.1

Status: working prototype proposal, authorized for rapid experimentation; exact layout and asset designs remain reviewable. Read WORLD_DESIGN.md and the narrative bible. Focus on geography, environmental assets and placements, not new quests.

## Scale and camera
Measure existing lap time and inspect radius, movement, terrain sampling, collisions and camera dependencies. Experiment with a Vexora-only scale targeting roughly 40–50 seconds for an unobstructed lap at normal walking speed; adjust for mobile comfort and density. Preserve radial movement, curved horizon, pinch zoom and readable character scale. Do not resize the other worlds. Keep existing progression and save behavior compatible or explicitly migrate/test if necessary.

## Surface regions
| ID | Region | Blockout content |
|---|---|---|
| VEX-01 | Crash site | Existing damaged rocket, impact marks, scattered debris; recognizable start |
| VEX-02 | Frontier village | 5–7 simple modular houses, dusty main street, lamps, fences; inhabited feeling |
| VEX-03 | Repair workshop | Garage, outdoor scrap and mechanical props near village |
| VEX-04 | Abandoned factory | Compact industrial ruins, tanks, pipes, chimney |
| VEX-05 | Salvage crater | Rocky depression, wrecks, scattered salvage; reuse current crater where practical |
| VEX-06 | Forgotten mansion | Distinctive exterior, future locked interior |
| VEX-07 | Mine entrance | Rock portal, old mining props, future underground level |
| VEX-08 | Dry wilderness | Sparse alien vegetation, rock formations, quiet trails |

Conceptual connections: crash site to village; village to workshop and factory; factory to salvage crater; crater to mine; mine to mansion; mansion to village and crash site via wilderness. Add alternate routes and shortcuts, not one compulsory circular road. Spread existing collectibles across regions without breaking the repair objective. Keep actual spherical coordinates data-driven and record chosen placements.

## Visual direction
Dark Western frontier, rusty industrial remnants, dry terrain, muted browns and teal sky, warm lights; no lush or active farms. Use low-poly original modular assets, procedural variations, coherent scale, silhouettes and sparse decoration. Suggested palette: sky #192630, teal #354A50, earth #806451, rust #A46B49, sand #C2AD90, lantern #EBC17B. Keep contrast on phone.

## First playable milestone
Build the enlarged terrain and recognizable exterior blockout using existing procedural mesh runtime and reusable models first. Use Sculta for a small number of useful assets only if integration is already supported or separately approved; keep tool outputs outside runtime per AGENTS.md. Keep existing NPCs and quest mechanics functional. Interiors, additional NPCs, combat, new quest system and audio are deferred. No external runtime dependencies.

## Acceptance
- Vexora launches and is comfortably traversable in portrait; camera and movement remain smooth.
- Eight landmarks identifiable, routes connected, no blockers or floating/clipping buildings; terrain and collision agree.
- Existing salvage/repair/launch flow still works; other worlds, title, saves and touch controls remain intact.
- Test phone-sized viewport and report measured lap time, screenshots if available, changed files, limitations and next step. Update IMPLEMENTATION.md with actual results.
