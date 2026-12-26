# Pocket Planets project map

Pocket Planets is The Chaos Lab's mobile exploration game. Follow [AGENTS.md](AGENTS.md) for procedural asset generation and licensing.

## Read before editing

- [README](README.md) for local play, source layout, and GitHub Pages.
- [V0.2 creative handoff](docs/MICRO_PLANET_GAME_HANDOFF_V0_2.md) for the agreed design and open decisions.
- [V0.10 session summary](docs/SESSION_SUMMARY_V0_10.md) for the playable baseline.
- [Playtest guide](docs/PLAYTEST_GUIDE.md) for the current controls and key flows.

## File structure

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
.github/workflows/      GitHub Pages deployment from src/
```

## Project rules

- Keep `main` as the working and deployed branch. Take snapshot branches from the specific commit the project owner approves at each milestone.
- Preserve native browser modules, relative URLs, and the dependency-free game runtime. GitHub Pages publishes `src/` without a build step.
- Preserve the six-world journey, title and save flows, and touch controls unless the task changes them. Retest affected paths at a phone-sized viewport.
- Keep asset tooling and experimental outputs in `tools/assets/`. Review and verify assets before integrating them into gameplay.
