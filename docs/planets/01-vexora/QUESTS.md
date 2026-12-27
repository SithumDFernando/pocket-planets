# Vexora — Quest and gameplay plan V0.1

Approved chapter direction and adopted detailed design, 27 December 2026. Exact dialogue, puzzle UI/tuning and quest implementation remain reviewable. Surface only. Preserve existing prototype progression during geographic blockout.

| Stage | Objective / event | Unlock |
|---|---|---|
| 1 | Zulu awakens away from ship; follows debris over a low hill | Ship interaction |
| 2 | Attempts activation; emergency lights flicker, startup fails. Remembers leaving home on a mission, not why or what happened | Crash-related village dialogue |
| 3 | Required crash witness confirms recent crash; second resident directs him to Rivet | Main mechanic encounter |
| 4 | Rivet asks for six tools in his outdoor workshop | Equipment collection |
| 5 | Collect all six; travel together to crash site via skippable scripted walk, initially simple transition acceptable | Temporary repair camp and diagnosis |
| 6 | Rivet identifies damaged power, propulsion and flight control | Power adventure |
| 7 | Industrial generator circuit routing; recover power converter and return to Rivet | Computer boots; propulsion adventure |
| 8 | Salvage basin crane operation; recover propulsion coupler and return to Rivet | Flight calibration |
| 9 | Reach ridge antenna, align dish and tune reference frequency | Flight systems ready |
| 10 | Final diagnosis: corrupted navigation, critically low fuel | Mycora recommendation |
| 11 | NPC explains rumors of naturally stored energy on Mycora, no guarantee of compatible fuel. Zulu weighs risk and chooses to depart | Launch to Mycora |

## Workshop tutorial equipment
Toolbox (main workbench), adjustable wrench (outdoor machinery), screwdriver (tool rack), diagnostic scanner (electronics table), portable battery (storage area), cable reel (beside garage). Visible as ordinary props if possible before quest; only become collectible/highlighted when authorized. Equipment is not six arbitrary hidden tokens. Rivet can be physically present early with a brief contextual line; main repair interaction gated by required village conversations. Exact early encounter behavior is reviewable.

## Reusable puzzle families
- Circuit routing: rotate a small grid of connectors until source and extraction mechanism are connected. Clear visual/non-color-only feedback, reset/hint, no time pressure. Converter releases when powered.
- Crane manipulation: align horizontal carriage, lower hook, attach coupler, raise to clearance, move above delivery pad, lower and release. Prevent invalid moves; offer reset/hints. Recover coupler.
- Signal alignment: tune dish orientation and frequency against readable signal strength, lock when within tolerance. No third item-fetch requirement.
- Show visible ship progress: crashed -> powered -> propulsion repaired -> flight-ready. Rivet performs repair at crash site; computer voice starts after power restoration.

## Optional danger
One territorial creature in Salvage Basin, working name Scrapper. Telegraph attacks, allow peaceful bypass, retreat on defeat. Proposed multipurpose engineering tool with short-range defensive pulse, movement-based dodge and simple health; three hearts is a tuning proposal, not a locked stat. No mandatory battle, boss, weapon tree or combat-only quest reward. Preserve ordinary loot on respawn and existing delivery-cargo exception.

## Collectible classes
Equipment, quest components, optional ordinary salvage (bolts/wires/metal fragments), optional souvenir (old coin or gear, possible Lumora display). No new crafting/trading economy required. Required progression is six nearby tools, two major components and one remote calibration; avoid repetitive collection.

## Narrative boundaries
Zulu learns the crash was recent and the ship is his; neither Zulu nor locals know the true gravitational cause, original rescue purpose or home coordinates. Do not disclose Nexaris mission early. Mycora is a gamble, not a guaranteed solution. Exact dialogue and cinematic scripts belong to the narrative/audio workstream.

## Prototype boundary
Place equipment props, generator/panel, crane, wreck, delivery pad, antenna, repair camp and creature/bypass markers now. Full state machine, inventory, puzzles, combat, companion movement, dialogue and animations later.
