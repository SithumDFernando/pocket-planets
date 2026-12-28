# Pocket Planets agent guide

Read the project map and rules below before changing the game. `main` is the working branch and the GitHub Pages source. Create milestone branches from the approved commit when the project owner calls a milestone. Keep working on `main` after taking the snapshot.

## Procedural asset workflow

Sculta (formerly Forma) runs as a headless, project-local WASM CLI under `tools/assets/`. Use Node.js 18 or later. Codex Cloud can use its installed Node and npm with no GPU, Rust toolchain, or global installation.

From the repo root:

```sh
npm ci --prefix tools/assets --ignore-scripts
npm --prefix tools/assets run generate -- rocket
npm --prefix tools/assets run verify -- rocket
```

- Edit `tools/assets/models/<name>.sculta` using Sculta-Pipe. Use lowercase names with hyphen-separated words, metres, Z-up coordinates, and named parts and materials. Sculta writes GLB in metres with Y up.
- Generate with `npm --prefix tools/assets run generate -- <name>`. The command runs Sculta in strict mode, exports the named scene, renders an isometric PNG, and checks the GLB with Three.js before publishing the local output files.
- Review both `tools/assets/previews/<name>.png` and the Three.js check. For the rocket, expect 9 meshes, 512 triangles, 4 materials, and an upright model about 2.84 m tall. Commit the source, GLB, and PNG together. Regenerate the outputs after edits.
- Keep the engine, npm dependencies, model sources, and proof-of-concept exports outside `src/`. The game uses its existing procedural models. Moving an export into the game requires a separate gameplay change and mobile playtest.
- Keep new assets self-contained. This headless Three.js check is for material-colored triangle meshes with no textures. Textured, compressed, or animated assets need additional verification suited to those features. Strict mode validates the component meshes. The rocket is a visual assembly with overlapping components and separate material parts.

## Tools and licensing

- Sculta is pinned to `sculta-3d@0.5.1` under GPL-3.0-or-later. The workflow installs it locally from npm and keeps its code and WASM out of the game and the Pages artifact. GPLv3 §2 covers an output only if its contents constitute a covered work. The rocket is generated from this repository's original modeling script and contains no Sculta program code or sample geometry. [Sculta reference](https://github.com/wrong-nebula/sculta/blob/v0.5.1/docs/reference/language-and-formats.md) · [Sculta license](https://github.com/wrong-nebula/sculta/blob/v0.5.1/LICENSE#L154-L162)
- Three.js 0.188.0 is MIT-licensed and serves as an asset verifier. Keep it in the tooling package and update its lockfile when changing versions. [Three.js license](https://github.com/mrdoob/three.js/blob/r188/LICENSE)

## Project map and rules

Pocket Planets is The Chaos Lab's mobile exploration game.

Read these before changing the game:

- [README](README.md) for local play, source layout, and GitHub Pages.
- [Narrative Bible V1.0](docs/NARRATIVE_BIBLE_V1_0.md) is the authoritative story reference. Read it before narrative, quest, world or character design; it supersedes V0.2 for narrative conflicts only. Preserve locked decisions and distinguish working proposals from approved canon.
- [Planet design workspace](docs/planets/README.md) for local world design and approved visual references. Read the relevant planet README and task-specific files; blank files are undecided, not permission to invent canon.
- [V0.2 creative handoff](docs/MICRO_PLANET_GAME_HANDOFF_V0_2.md) for the agreed design and open decisions.
- [V0.10 session summary](docs/SESSION_SUMMARY_V0_10.md) for the playable baseline.
- [Playtest guide](docs/PLAYTEST_GUIDE.md) for the current controls and key flows.

```text
src/
  index.html             Browser entry point
  styles/                Game stylesheet
  assets/                Artwork used by the game
  js/                    Loop, input, player, scenes, renderer, save, and UI
    geometry/            Runtime procedural mesh models
    worlds/              World definitions, terrain, scenery, archive, and rift
tools/assets/
  asset.mjs              Generate and verify assets
  package*.json          Pinned Sculta and Three.js dependencies
  models/                Editable Sculta-Pipe scripts
  exports/               Generated GLB models
  previews/              Generated studio PNGs
docs/                    Design and playtest notes
.github/workflows/       GitHub Pages deployment from src/
```

### Reusable world production specs

Use these shared specs when planning or implementing any planet:

- [Worldbuilding and geography](docs/specs/WORLD_BUILDING.md) for readable regions, traversal, settlements, density, scale and scenery.
- [Low-poly assets and mobile rendering](docs/specs/LOW_POLY_PRODUCTION.md) for choosing procedural geometry, Sculta, imported models, lighting and performance checks.

These specs capture reusable decisions learned while building Vexora. A planet's approved design documents take precedence for its identity and content. A planet's implementation notes should contain measured results rather than presenting one world's numbers as universal.

- Keep `main` as the working and deployed branch. Take snapshot branches from the specific commit the project owner approves at each milestone.
- Preserve native browser modules, relative URLs, and the dependency-free game runtime. GitHub Pages publishes `src/` without a build step.
- Preserve the six-world journey, title and save flows, and touch controls unless the task changes them. Retest affected paths at a phone-sized viewport.
- Keep asset tooling and experimental outputs in `tools/assets/`. Review and verify assets before integrating them into gameplay.

## Creative development focus

Develop Vexora first as a coherent, inhabited miniature world before extending the approach to other planets. Discuss and test one focused improvement at a time. Preserve the current playable baseline; the narrative bible is not authorization to implement its entire roadmap at once.

## Family playtest guidance

Use these findings when planning or reviewing gameplay changes. The family enjoyed the premise and singled out the cave as a highlight.

1. **Make each planet feel inhabited.** Build on each world's identity with distinctive scenery, characters, and local challenges that give players a reason to explore.
2. **Give the journey more story beats.** Establish Zulu's backstory and motivation. Add meaningful discoveries, surprises, and turns along the route home so the story feels less predictable.
3. **Give exploration more variety.** Vary terrain, routes, and landmark placement from planet to planet. Spread collectibles across several routes and landmarks so following one road or circling the landing site yields only a portion of them. Give pickups enough glow and contrast to stand out against bright and dark terrain.
4. **Start at a modest zoom on phones.** Move the default camera closer while leaving a narrow band of visible space above the planet so players can still read its rotation. Check the framing in portrait. Keep pinch zoom available.
5. **Develop each world's sound.** Give interactions and pickups recognizable sound effects. Use a quiet, distinct background theme on each planet to support its atmosphere.
6. **Give players more ways to interact.** Explore more caves or other spaces with their own challenges, changing world conditions, and actions beyond walking and dialogue. Consider equipment, tools, and enemy encounters as possibilities to playtest.

## Temporary priority — AI creative production sprint

Until the end of **29 December 2026 (Sri Lanka time)**, read and follow the [Exploiting AI master plan](docs/exploiting-ai/MASTER_PLAN.md) for current task sequencing: planet design approvals, focused Codex geographical prototypes, narrative/NPC casting, dialogue and audio production, visual references, and verified archival. Start approved planet-specific work in parallel where safe; do not implement the complete game or change locked narrative, existing runtime constraints, or branch rules. Permanent guidance above remains in force. Remove this section and the temporary sprint folder after the sprint at the creator's request, retaining approved designs and assets.

## Dialogue and audio documentation
Read [audio production conventions](docs/audio/README.md) and [shared voice registry](docs/audio/VOICE_REGISTRY.md) for dialogue/audio tasks. Store approved scene scripts in planet-local `dialogue/` files with stable IDs, clean subtitles, separate ElevenLabs tagged generation text, delivery, trigger and priority; keep alternates marked as candidates. Record actual voice/model/settings and asset provenance only after audition/export. Coordinate parallel work: fetch latest main before edits, preserve unrelated changes, avoid overlapping files and never overwrite another agent's work.

Name every dialogue MP3 with the exact, case-sensitive dialogue registry ID, including any ALT or EXP segment (for example, `VEX-032.mp3`, `VEX-ALT-045.mp3`, or `VEX-EXP-001.mp3`). Store it in the matching character directory and record the ID, take, and path in the audio manifest. Keep alternate takes in the archive with distinct take identifiers. Only the chosen take receives the canonical gameplay filename.
