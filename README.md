# Pocket Planets

Pocket Planets is The Chaos Lab’s mobile exploration prototype. Guide Zulu across six miniature worlds, discover their secrets, and find the way home. The current playable prototype is the foundation for a relaxing, story-driven adventure with occasional danger.

[Play Pocket Planets V0.10](https://sithumdfernando.github.io/pocket-planets/)

Pocket Planets runs in a WebGL-capable browser using native JavaScript modules and local assets. It requires no build step, external libraries, or third-party requests.

## Play

- **Begin journey** starts on Vexora. **Explore worlds** jumps to a planet for testing.
- Drag the joystick to walk and pinch the play area to zoom.
- **Continue journey** resumes the save in the same browser at this address. **Start over** clears the save after confirmation.
- Read the [playtest guide](docs/PLAYTEST_GUIDE.md) for the controls and testing focus.

## Project context

- [Planet design workspace](docs/planets/README.md) contains per-world design documents and visual references, starting with Vexora.
- The [Narrative Bible V1.0](docs/NARRATIVE_BIBLE_V1_0.md) records the locked six-world story, character journey, climax and ending. **Contains story spoilers.** It supersedes V0.2 for narrative conflicts; the playable prototype does not yet implement the full story.
- The [V0.2 creative and prototype handoff](docs/MICRO_PLANET_GAME_HANDOFF_V0_2.md) records the original design direction and agreed versus open decisions. Its public copy omits personal account and service-credit details.
- The [V0.10 session summary](docs/SESSION_SUMMARY_V0_10.md) records recent changes, verification, and the next focus.
- [Shared worldbuilding rules](docs/specs/WORLD_BUILDING.md) and [low-poly production guidance](docs/specs/LOW_POLY_PRODUCTION.md) capture reusable geography and mobile asset-pipeline decisions.

## Source and local play

Serve the game over HTTP from the repository root.

```sh
python3 -m http.server 8000 --directory src
```

Open [localhost:8000](http://localhost:8000/). Progress is saved in the current browser for that origin.

| Path | Responsibility |
| --- | --- |
| [`src/index.html`](src/index.html), [`src/styles/`](src/styles/), [`src/assets/`](src/assets/) | Page markup, styles, and the title artwork |
| [`src/js/main.js`](src/js/main.js) | Startup and the fixed-step game loop |
| [`src/js/input.js`](src/js/input.js), [`src/js/player.js`](src/js/player.js) | Touch and keyboard controls, movement, collision, and bootprint placement |
| [`src/js/scenes.js`](src/js/scenes.js) | World loading, interactions, journey progression, and transitions |
| [`src/js/worlds/`](src/js/worlds/) | Six world definitions, terrain, scenery, and the archive and rift layouts |
| [`src/js/renderer.js`](src/js/renderer.js), [`src/js/geometry/`](src/js/geometry/) | WebGL drawing, camera, and procedural models |
| [`src/js/save.js`](src/js/save.js), [`src/js/ui.js`](src/js/ui.js) | Browser save format and storage, title menu, dialogs, HUD, and prompts |

## Procedural asset tools

Sculta generates models and studio previews in `tools/assets/`. The first proof of concept is a [low-poly rocket](tools/assets/previews/rocket.png) with a [GLB export](tools/assets/exports/rocket.glb). See [AGENTS.md](AGENTS.md) for setup, verification, and licensing, and [AGENTS.md](AGENTS.md) for the project map.

## GitHub Pages

The Pages workflow publishes the contents of `src/`. In repository **Settings → Pages**, choose **GitHub Actions** as the build and deployment source. Updates to `main` then deploy `src/index.html` and its relative CSS, JavaScript, and asset files.

## Temporary priority — AI creative production sprint

Until the end of **29 December 2026 (Sri Lanka time)**, the immediate focus is the [Exploiting AI master plan](docs/exploiting-ai/MASTER_PLAN.md): design the six worlds, prototype their geography with Codex, and produce reusable voices, dialogue, music and visual references before subscription resources expire. This is a temporary production priority, not a change to the game's long-term goals. Remove this section and the temporary sprint folder after the sprint, preserving all permanent deliverables.
