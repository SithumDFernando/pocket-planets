# Work summary

## Current baseline

Vexora's geographical prototype is on `main` at radius 24. It has five differentiated regions, irregular village streets and market, shaped backcountry ridges and dry groves, a rocket impact bowl, and a larger salvage basin with an alternate route. The smaller sphere keeps the full-size assets and local cluster spacing, with a marked circuit of about 43 simulated seconds. A restrained scene-specific rim-light accent now separates the sphere from the dark sky. Decorative NPC stand-ins were removed while future character sites remain reserved and Rivet's existing scanner interaction is intact.

The existing collection, repair and departure flow remains in place. The latest Vexora pass was checked in portrait Chromium with touch controls, save recovery, traversal, pickups and departure to Mycora. All five other planets' generated scene data matched the earlier baseline. Physical-phone performance remains unmeasured.

## Reusable production guidance

- [Worldbuilding and geographical implementation](specs/WORLD_BUILDING.md)
- [Low-poly assets and mobile rendering](specs/LOW_POLY_PRODUCTION.md)

The runtime uses native JavaScript modules and a custom WebGL renderer. Vexora scenery is built with procedural geometry. Sculta was used for a separate offline toolbox proof of concept; it did not generate Vexora.

## Vexora V1 audio production

The repository contains 459 MP3 recordings: 447 new Eleven v4 production takes for V1-selected dialogue and 12 preserved approved auditions. The 447 new takes have unique canonical dialogue-ID filenames and matching manifest entries. They decode successfully, match recorded checksums, and are available through the mobile-friendly [audio audition page](../src/audio-audition.html), which lists all 458 selected V1 lines. Browser playback was verified on a mobile-sized Chromium viewport and on the deployed GitHub Pages site.

The new performances are marked `production_review_pending`. Creator listening and approval remain before final gameplay integration. The original Nox audition remains preserved separately from its selected line's new production take. Production receipts and pipeline instructions are in [PIPELINE_V1.md](audio/PIPELINE_V1.md).

## Next focus

Continue with a focused, approved Vexora task. Keep planet-specific changes within its design, preserve the existing runtime and other planets, and record measured results in the planet implementation notes.
