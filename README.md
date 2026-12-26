# Pocket Planets

Pocket Planets is The Chaos Lab’s mobile exploration prototype. Guide Zulu across six miniature worlds, collect energy, and follow the route home.

[Play Pocket Planets V0.10](https://sithumdfernando.github.io/pocket-planets/)

The game is a standalone HTML file in [`src/index.html`](src/index.html), with all code, styles, and title artwork embedded. It runs offline in a WebGL-capable browser without a build step or external runtime assets.

## Play

- **Begin journey** starts on Vexora. **Explore worlds** jumps to a planet for testing.
- Drag the joystick to walk and pinch the play area to zoom.
- **Continue journey** resumes the save in the same browser at this address. **Start over** clears the save after confirmation.
- Read the [playtest guide](docs/PLAYTEST_GUIDE.md) for the controls and testing focus.

## Project context

- The [V0.2 creative and prototype handoff](docs/MICRO_PLANET_GAME_HANDOFF_V0_2.md) records the original design direction and agreed versus open decisions. Its public copy omits personal account and service-credit details.
- The [V0.10 session summary](docs/SESSION_SUMMARY_V0_10.md) records recent changes, verification, and the next focus.

## GitHub Pages

The Pages workflow publishes the contents of `src/`. In repository **Settings → Pages**, choose **GitHub Actions** as the build and deployment source. Updates to `main` then deploy the standalone game from `src/index.html`.
