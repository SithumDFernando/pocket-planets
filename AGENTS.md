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

- Keep `main` as the working and deployed branch. Take snapshot branches from the specific commit the project owner approves at each milestone.
- Preserve native browser modules, relative URLs, and the dependency-free game runtime. GitHub Pages publishes `src/` without a build step.
- Preserve the six-world journey, title and save flows, and touch controls unless the task changes them. Retest affected paths at a phone-sized viewport.
- Keep asset tooling and experimental outputs in `tools/assets/`. Review and verify assets before integrating them into gameplay.

## Gameplay direction rules

Use [family playtest feedback](docs/FAMILY_PLAYTEST_FEEDBACK.md) as design input. The rules below guide proposals and reviews while preserving the agreed design in the creative handoff.

- Keep each world visually and spatially distinct. Vary terrain, landmarks, routes, and collectible placement. Avoid making one road or the landing area the source of most collectibles.
- Make collectibles readable against both light and dark terrain. Check their contrast and visibility at phone scale.
- Keep the default portrait camera close enough to reveal the planet's curved edge and rotation, while leaving a slim band of surrounding space visible. Preserve pinch zoom.
- Ground story changes in Zulu's homeward mission. Add a meaningful discovery or story turn only when it strengthens that journey.
- Give worlds distinct atmosphere through optional local spaces, challenges, characters, and audio. Build on the cave playtest response when exploring underground or other enclosed areas.
- Treat equipment, weapons, combat, and broader world dynamics as ideas to explore through small playable tests. Do not add them solely because they appear in playtest feedback.
- Preserve agreed creative decisions and mark unresolved proposals as open until the creator approves them. Do not convert feedback into canon or add gameplay features during architecture-only work.
