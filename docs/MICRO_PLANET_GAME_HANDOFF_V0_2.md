# Micro-Planet Adventure — Creative & Prototype Handoff V0.2

**Date:** 25 December 2026
**Status:** Core design agreed; initial prototyping authorized, not yet implemented.
**Working title at V0.2:** Gravity Odyssey / Lost Among Worlds (neither finalized). The project is now called Pocket Planets.
**Project:** Independent mobile game experiment within The Chaos Lab; unrelated to Rave Explorer, RoboGames or their characters.

## 1. Instructions for the next session

Begin a small playable prototype and refine creative design through experimentation. Treat **AGREED** decisions as the current baseline, **PROPOSED** ideas as discussion candidates, and **OPEN** questions as unresolved. Do not silently turn suggestions into canon. Keep responses concise, direct and visual; use diagrams and examples where useful. Discuss one bounded design topic at a time. The creator wants to understand game design through experimentation, not produce a large specification prematurely. The immediate focus is Phase 1; retain Phase 2 as a future direction only.

## 2. Design motivation

The project emerged from studying simple successful mobile games, especially Butcher Hero. The creator particularly enjoyed movement-only controls, automatic attacks, cooldown-based hit-and-run strategies, healing zones, hidden treasures accessible through indirect routes, distinct island environments and soundtracks, probabilistic abilities, upgrades and smooth transitions.

Other references include Angry Birds (physics and feedback), Flappy Bird (simple input and mastery), Hill Climb Racing and launch-and-upgrade games (distance and progression), and Plants vs. Zombies (readable systems and unusual characters). These are design references, not templates to copy. The strange lifeforms of the Quantum Realm in *Ant-Man and the Wasp: Quantumania* inspire biological diversity, not replication of protected character designs.

**Design goal:** Simple controls, meaningful decisions, satisfying repeatable actions, curiosity and visible progress. Commercial and viral potential are untested. Aim for enjoyment rather than compulsory grinding or manipulative retention.

## 3. Agreed concept

- Independent mobile adventure with miniature spherical/dwarf planets, each with a coherent landscape and atmosphere.
- Genuinely 3D gameplay with a stylized low-poly / faceted, miniature-diorama visual direction, inspired by the user-supplied screenshot of a colorful faceted planet with a small spacecraft and luminous trails. No hyperrealistic production requirement.
- Living, non-human extraterrestrial astronaut protagonist; cute/baby-like proportions are preferred. Not a robot, not a human returning to Earth. Working name: Zulu (creator-selected); species, appearance and final name remain open.
- During a space mission, the protagonist enters a wormhole and crash-lands on a lonely, haunted-looking scrapyard world. A signal from its home planet motivates the journey back.
- Each intermediate planet contributes something necessary to the journey home.
- Baseline: five explorable planets followed by the sixth, the home planet. A possible expansion to seven planets total was mentioned; do not expand without a reason and creator approval.
- Original alien organisms, wildlife and NPCs inhabit different worlds. Prerecorded dialogue or prewritten speeches are sufficient; no live AI conversation required.
- Prototype Phase 1 incrementally; it must be enjoyable on its own.

## 4. Two-phase roadmap

| System | Phase 1 — Planetary adventure | Phase 2 — Orbital expansion |
|---|---|---|
| Surface exploration | Core focus | Retained and expanded |
| Planetary activities and challenges | Core focus; exact mechanics open | Expanded if appropriate |
| NPCs and narrative | Yes | Retained |
| Spacecraft travel | Automatic launch and arrival animation after completing planetary objective | Interactive space navigation may replace or supplement transitions |
| Space loot, asteroid belts | Deferred | Explore |
| Gravity manipulation | Deferred | Explore |
| Return visits | Open | Open; fast travel is a candidate |

```mermaid
flowchart LR
    A[Explore planet] --> B[Complete local activities]
    B --> C[Obtain mission-critical component]
    C --> D[Restore spacecraft capability]
    D --> E[Automatic launch and travel]
    E --> F[Next planet]
    F --> A
```

The exact final challenge on each planet is open: a boss is possible, but need not be mandatory on every world. The home planet ends the main journey.

## 5. Story and planetary progression

The protagonist starts with a damaged spacecraft and only limited remaining fuel. After repairing it, the nearest reachable world is the only viable destination. Subsequent worlds progressively solve different limitations of the spacecraft and its ability to return home.

The following sequence is a **working proposal**, except for the initial crash/repair, limited fuel, and homeward goal, which are agreed in principle. Planet names, landscapes, missions and the final gateway mechanism are not locked.

| World | Working environment | Narrative contribution | Candidate challenge |
|---|---|---|---|
| 01 | Vexora — Forgotten Junkyard: haunted scrap, wreckage, abandoned machinery | Repair structural/mechanical damage; depart on remaining fuel | Salvage parts, overcome a guardian or access a protected component |
| 02 | Mycora — Living Forest: unfamiliar organic life, luminous plants and spores | Find or process a compatible fuel source | Help inhabitants, reach a rare biological resource |
| 03 | Aethron — Ancient World: ruins and lost technology | Repair radar/antenna/navigation; identify home coordinates | Explore ruins, activate an ancient mechanism |
| 04 | Cryon — Frozen Silence: ice, crystalline deposits, caves | Obtain a high-energy core or propulsion upgrade | Rescue, environmental traversal or recover a protected core |
| 05 | Nexaris — Anomaly: surreal terrain and unusual physical rules | Solve the final barrier to reaching home; gateway/wormhole is one candidate | Final environmental challenge or guardian |
| 06 | Lumora — Home planet: protagonist's own civilization | Emotional return and conclusion | Peaceful epilogue; playable post-game area optional |

```mermaid
flowchart TD
    S[Space mission] --> W[Wormhole accident]
    W --> P1[01 - Crash and repair]
    P1 --> P2[02 - Refuel]
    P2 --> P3[03 - Restore navigation]
    P3 --> P4[04 - Acquire power]
    P4 --> P5[05 - Overcome final barrier]
    P5 --> H[06 - Return home]
```

**Narrative candidates:** increasingly clear radio transmissions from home; visible changes to spacecraft as systems are restored; short encounters with distinctive local inhabitants; optional lore and discoveries. Explain why the signal can reach the protagonist and why the route home requires these stages when refining the story. No Earth references or existing RoboGames lore.

## 6. Phase 1 gameplay — agreed direction and remaining proposals

### Surface controls and activities

**AGREED:** Movement-first controls. While exploring, only movement controls are shown; relevant action buttons appear near interactable objects and disappear on leaving range. Joystick vs drag, target selection, and exact automatic/manual rules remain open. Automatic pickups, mining and attacks are proposed defaults; deliberate taps for dialogue, repair and treasure are proposed.

| Activity | Candidate interaction |
|---|---|
| Exploration | Move around the spherical landscape, discover landmarks and routes |
| Resource extraction | Approach deposits to automatically mine or salvage |
| Combat | Approach hostile creatures; automatic attacks with cooldowns, positioning and retreat |
| NPC encounters | Approach and optionally initiate short prerecorded dialogue |
| Hidden treasure | Find indirect entrances, elevated routes, caves or concealed paths |
| Machinery | Approach with required components to repair or activate |
| Hazards | Read patterns and navigate around or through them |
| Planet completion | Solve a local problem, retrieve a component or defeat a guardian |

**AGREED:** Zulu can acquire and upgrade multiple tools, including a multipurpose tool. Combat is included, with simple reusable weapon-specific animations: hammer smash, axe slash, knife thrust, and ranged shooting if ranged weapons are introduced. These are example weapon families, not a locked starting inventory. Automatic attacks with cooldown-based positioning are a proposed starting model; exact timing, damage, weapon stats and targeting remain open. Peaceful creatures and friendly NPCs should not automatically become targets. Walking and collecting alone may not sustain engagement; test what decisions make each activity satisfying.

```mermaid
flowchart TD
    M[Movement] --> X{Nearby context}
    X --> R[Resource extraction]
    X --> C[Combat or avoidance]
    X --> N[NPC interaction]
    X --> T[Hidden route or treasure]
    X --> P[Repair or activate machinery]
    R --> G[Progression]
    C --> G
    N --> G
    T --> G
    P --> G
    G --> U[Character upgrades and mission progress]
```

### Collectibles and economy

**AGREED:** Equipment upgrades require physically visiting an upgrade station, such as a salvage garage on Vexora. Stations may look different across worlds. Exact costs, currencies, upgrade trees and station placement are open. Candidate categories:

| Item | Purpose |
|---|---|
| Credits or energy crystals | Universal upgrade currency (choose a clear primary currency) |
| Scrap components | Equipment and spacecraft repairs |
| Planet-specific minerals | Special upgrades or local activities |
| Fuel/energy cells | Power machinery and satisfy mission requirements |
| Health pickups | Restore health if combat is chosen |
| Rare artifacts | Optional secrets, lore or discovery journal |
| Mission-critical components | Unique progression milestones rather than repeatable currency |

Keep functions recognizable across worlds; vary materials, appearance and local resources where meaningful. Avoid unnecessary currencies. Character upgrades and spacecraft story milestones should be distinct. Candidate character stats include movement, health, extraction speed, attack power and special abilities; exact progression, costs, probabilities and equipment are open.

### NPCs and organisms

**AGREED:** Mix friendly NPCs, neutral wildlife, creatures that attack on sight or in territory, creatures that retaliate when disturbed, and possible bosses/guardians. Some NPCs offer information through prewritten dialogue sequences with prerecorded voice and subtitles; exact interface remains open. Bosses are possible, not mandatory on every world. Develop original non-Earth biology: floating organisms, crystalline lifeforms, unusual organic shapes, friendly inhabitants, neutral wildlife, hostile creatures and possible guardians. Not every creature needs humanoid anatomy or spoken dialogue. NPCs can offer clues, local objectives, trade, humor or emotional moments. Avoid copying recognizable film creatures.

### Health, death and delivery missions

**AGREED:** Respawn at a fixed location on the current planet. Ordinary loot and resources remain intact; only temporary cargo collected for an active delivery task is lost on death before delivery. The delivery must be retried as needed. Exact checkpoint placement, health values, healing zones, enemy reset and cargo reacquisition rules remain open. Retaining equipment, upgrades and completed missions is the proposed default.

## 7. Art, camera and sound

- Stylized, colorful, faceted low-poly geometry; miniature diorama-like spherical worlds; simple expressive character silhouette; readable UI and effects.
- **AGREED:** Genuine 3D spherical exploration, not a 2D circular path. Small worlds can be fully traversable; larger worlds may expose only a portion of their curved surface. Elevated areas and underground caves are part of the broader exploration direction; caves are optional for the first planet and deferred for the initial prototype.
- **AGREED:** Miniature-world camera: Zulu remains near the center of the screen while the planet appears to rotate beneath him. Camera can adapt to caves, elevation, confined spaces and other contexts. Use smooth transitions; exact framing and camera implementation remain open.
- Proposed technical model: radial gravity toward the planet center, character local up aligned with surface, camera-relative movement on tangent plane. Actual planet rotation versus camera-relative apparent rotation is an implementation choice; avoid rotating unrelated world systems unnecessarily. Fully 3D assets, with simple low-poly geometry and reusable animations.
- Portrait mobile layout is a natural candidate, not a locked orientation. The uploaded reference screenshot is an art-direction reference, not a game asset or proof of implementation. Reattach it in the next chat if necessary.
- Each planet should ideally have a distinct palette, ambient soundscape, soundtrack, organisms and environmental identity; smooth transitions matter.
- Use prerecorded NPC dialogue, home transmissions, launch/arrival audio, creature sounds and satisfying pickup/action feedback. ElevenLabs can support audio production subject to actual credits, plan and usage rights. No runtime AI services required.

## 8. Phase 2 — preserve for later, do not implement now

Original concept: launch the spacecraft around a planet, collect orbital loot and manipulate gravity by touching special asteroids. Release to deactivate the asteroid's attraction while momentum carries the spacecraft onward. Upgrade the rocket and eventually escape to another planet.

Candidate solution to physical and mobile-screen constraints:

- Main planet gravity always active; launch into an approximately stable orbit.
- Only a few clearly marked asteroids exert controllable attraction while held. Ordinary debris has negligible simulated gravity.
- Asteroids and collectibles can follow authored orbits rather than full mutual gravitational simulation; rocket dynamics use simplified arcade physics.
- Zoom out smoothly from close surface camera to an orbital overview. Start with 3–5 interactive bodies and 8–15 pickups as illustrative test parameters, not specifications.
- Possible launch power, gravity influence, fuel, shields and collection radius upgrades.
- Possible interactive first journey and fast travel for revisits; landing, failure, fuel depletion and expedition end conditions unresolved.
- Stronger launch speed or attraction should not automatically guarantee success; preserve skill and readable trajectories.

```mermaid
flowchart LR
    A[Surface launch station] --> B[Enter orbit]
    B --> C[Hold asteroid to attract rocket]
    C --> D[Release and coast]
    D --> E[Collect orbital resources]
    E --> F[Return or depart]
    F --> A
```

This is an exploratory future direction. Phase 1 does not require orbital controls, asteroid belts, space loot or a physics simulation.

## 9. Implementation boundaries

The prototype should stay local and playable during early experimentation. Do not add cloud services, external runtime dependencies or production infrastructure just to use a tool or service credit. Suggested engines, languages and art tools remain suggestions until explicitly selected. Engine choice, monetization and commercial plans remain open. Rewarded ads or cosmetic purchases can be discussed later without compromising gameplay.

## 10. Initial playable prototype — V0.1 (new immediate focus)

**AGREED scope:** Start with the first planet, Vexora, as a simple rotatable spherical world with Zulu moving around its surface. Elevated terrain may be included; caves are optional and not required for this prototype. Decide additional content through playtesting rather than completing a large design specification upfront.

**Proposed minimal implementation and acceptance criteria:**

- A single low-poly sphere with a few raised terrain features, recognizable landmarks and a placeholder spacecraft.
- A placeholder 3D Zulu character; no final model or animation rig needed.
- Move freely in two surface directions, including walking all the way around the sphere. Keep Zulu upright relative to the local surface and prevent falling through terrain.
- Main miniature-world camera keeps Zulu near screen center; the world appears to rotate smoothly underneath. Test crossing poles, direction changes, camera stability and input responsiveness.
- Prototype keyboard input plus a touch joystick if practical; mobile landscape versus portrait remains open.
- One optional test interactable showing a contextual action button; no need to build a full inventory, combat or economy yet.
- Test elevated terrain traversal with simple ramps or slopes; jumping and climbing mechanics are not yet agreed.

```mermaid
flowchart LR
    A[Sphere and placeholder Zulu] --> B[Radial gravity and surface movement]
    B --> C[Miniature-world camera]
    C --> D[Elevated terrain and landmarks]
    D --> E[Playtest and refine]
    E --> F[Add one contextual interaction]
```

**Deferred from this prototype:** caves, final character assets, enemies, boss fights, upgrades, economy, full dialogue, spacecraft travel, other planets, orbital physics, monetization and cloud services. This is a proposed minimal scope, not a permanent cut from Phase 1.

**Success:** a player can comfortably explore a genuine spherical world, recognize where they are, and enjoy the movement and camera. No implementation has been performed as of this handoff.

## 11. Living discussion backlog

| Topic | Status / next decision |
|---|---|
| Protagonist | Working name Zulu; species, appearance, personality, suit and voice open |
| Movement | Movement-first/contextual actions agreed; joystick/drag and precise interaction rules open |
| Tools and combat | Multiple upgradable tools and multipurpose tool agreed; simple weapon-specific animations; balance and auto-attack details open |
| Economy | Physical upgrade stations agreed; resources, costs and upgrade pacing open |
| NPCs and enemies | Mixed behaviors and prerecorded dialogue agreed; creature designs, roles and boss mechanics open |
| Planetary missions | Five explorable worlds then home agreed; names Vexora, Mycora, Aethron, Cryon, Nexaris, Lumora are provisional; detailed missions and causal story open |
| Geography | Spherical exploration, full or partial spheres, elevated areas and caves agreed; first prototype caves optional; layout and secrets open |
| Camera and visuals | Miniature-world camera and situational changes agreed; framing, orientation, transitions and visual polish open |
| Health and death | Fixed planetary respawn and retained ordinary loot agreed; active delivery cargo lost; healing and reset rules open |
| Audio | Planet-specific soundscapes and prerecorded dialogue direction retained; assets and workflow open |
| Replayability and monetization | Open; defer until core play is enjoyable |
| Implementation | Start small prototype now; engine, repository, asset workflow and testing targets open |

## 12. Copy-paste prompt for the next chat or coding-agent planning session

> Read `MICRO_PLANET_GAME_HANDOFF_V0_2.md`. Continue the independent mobile adventure starring Zulu. Preserve agreed decisions and mark proposals explicitly. We are now authorized to prototype: start with Vexora as one low-poly 3D spherical world, placeholder Zulu, free spherical movement, radial gravity, a miniature-world camera and simple elevated terrain. Caves are optional and not required initially. Keep the first build small and playable; do not implement all planets, combat, full economy or Phase 2 yet. Confirm or propose the engine and smallest implementation plan before expanding scope. Iterate based on playtesting. Keep discussions concise, visual and practical.
