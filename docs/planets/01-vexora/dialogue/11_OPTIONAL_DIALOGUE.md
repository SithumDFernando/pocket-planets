# Scene 11 — Exploration reaction bank (incremental)

Working candidate lines requested 27 December 2026. First-region reactions, quiet observations and context-specific thoughts for free exploration. Do not require NPC encounters or turn exploration into narration. Use one appropriate line per first region, only after visual cue is actually in view; optionally one extra landmark reaction with cooldown. Do not fire if foreground dialogue active; no quest flags from optional barks. Neutral lines work before any NPC is met. Conditional alternatives require actual knowledge.

| ID | Speaker | Dialogue / subtitle | ElevenLabs generation text | Delivery | Trigger | Priority | V1 production |
|---|---|---|---|---|---|---|---|
| VEX-EXP-001 | Zulu | This place is nothing like home. | `[curious] This place is nothing like home.` | curious | Crashlands: First visible terrain, after awakening | Optional / candidate | Selected |
| VEX-EXP-002 | Zulu | Not a sound for miles. Well, apart from the wind. | `[quietly] Not a sound for miles. Well, apart from the wind.` | quietly | Crashlands: Quiet wilderness; only if ambience fits | Optional / candidate | Deferred |
| VEX-EXP-003 | Zulu | I wonder what's beyond that ridge. | `[thoughtful] I wonder what's beyond that ridge.` | thoughtful | Crashlands: Ridge visible | Optional / candidate | Deferred |
| VEX-EXP-004 | Zulu | Buildings. That's a good sign. | `[relieved] Buildings. That's a good sign.` | relieved | Village: First view before meeting anyone | Optional / candidate | Selected |
| VEX-EXP-005 | Zulu | Someone's made a home out here. | `[curious] Someone's made a home out here.` | curious | Village: First view of inhabited settlement | Optional / candidate | Deferred |
| VEX-EXP-006 | Zulu | It's nice to see a little life. | `[warmly] It's nice to see a little life.` | warmly | Village: Visible NPCs, no conversation required | Optional / candidate | Deferred |
| VEX-EXP-007 | Zulu | That's a lot of machinery. | `[curious] That's a lot of machinery.` | curious | Workshop: First view before learning owner | Optional / candidate | Selected |
| VEX-EXP-008 | Zulu | Looks like somebody enjoys fixing things. | `[amused] Looks like somebody enjoys fixing things.` | amused | Workshop: Workshop visible | Optional / candidate | Deferred |
| VEX-EXP-009 | Zulu | Maybe I can find help here. | `[hopeful] Maybe I can find help here.` | hopeful | Workshop: Only after failed startup | Optional / candidate | Deferred |
| VEX-EXP-010 | Zulu | Whatever this place was, it's been quiet for a while. | `[thoughtful] Whatever this place was, it's been quiet for a while.` | thoughtful | Industrial: Factory visible | Optional / candidate | Selected |
| VEX-EXP-011 | Zulu | What did they make here, I wonder? | `[curious] What did they make here, I wonder?` | curious | Industrial: Factory visible | Optional / candidate | Deferred |
| VEX-EXP-012 | Zulu | I wouldn't want to be here when all of this was running. | `[wryly] I wouldn't want to be here when all of this was running.` | wryly | Industrial: Machinery visible | Optional / candidate | Deferred |
| VEX-EXP-013 | Zulu | That's quite a crater. | `[in awe] That's quite a crater.` | in awe | Basin: Crater rim visible | Optional / candidate | Selected |
| VEX-EXP-014 | Zulu | How did all this end up down there? | `[curious] How did all this end up down there?` | curious | Basin: Wreckage visible | Optional / candidate | Deferred |
| VEX-EXP-015 | Zulu | Better watch where I'm stepping. | `[cautious] Better watch where I'm stepping.` | cautious | Basin: Steep ground visible | Optional / candidate | Deferred |
| VEX-EXP-016 | Zulu | These little trees are rather lovely. | `[softly] These little trees are rather lovely.` | softly | Wilderness: Dry grove visible | Optional / candidate | Selected |
| VEX-EXP-017 | Zulu | Even out here, life finds a way. | `[thoughtful] Even out here, life finds a way.` | thoughtful | Wilderness: Vegetation visible | Optional / candidate | Deferred |
| VEX-EXP-018 | Zulu | I wish I could remember more. | `[quietly] I wish I could remember more.` | quietly | Wilderness: Quiet exploration before memory restoration | Optional / candidate | Selected |
| VEX-EXP-019 | Zulu | I'll work it out. One thing at a time. | `[determined] I'll work it out. One thing at a time.` | determined | Wilderness: Optional idle, before departure | Optional / candidate | Deferred |
| VEX-EXP-020 | Zulu | Rivet said the old generator might have what we need. | `[focused] Rivet said the old generator might have what we need.` | focused | Industrial: Power quest active | Optional / candidate | Selected |
| VEX-EXP-021 | Zulu | Now, where's that propulsion coupler? | `[focused] Now, where's that propulsion coupler?` | focused | Basin: Propulsion quest active | Optional / candidate | Selected |
| VEX-EXP-022 | Zulu | It's starting to look like a spaceship again. | `[hopeful] It's starting to look like a spaceship again.` | hopeful | Crashlands: Power and propulsion restored | Optional / candidate | Selected |
| VEX-EXP-023 | Zulu | I'm glad I found this place. | `[warmly] I'm glad I found this place.` | warmly | Village: After meaningful village encounters | Optional / candidate | Deferred |
| VEX-EXP-024 | Zulu | There's always something over the next hill. | `[curious] There's always something over the next hill.` | curious | Wilderness: Neutral exploration | Optional / candidate | Selected |
| VEX-EXP-025 | Zulu | A very scenic place to get lost. | `[wryly] A very scenic place to get lost.` | wryly | Wilderness: Neutral exploration | Optional / candidate | Deferred |

Reuse existing VEX-041–042 village arrival lines instead of redundant EXP greetings if appropriate. Candidate bank is not a mandatory playback list. Region entry can be silent if no eligible line, or if already heard. More reactions may be added in later batches.
