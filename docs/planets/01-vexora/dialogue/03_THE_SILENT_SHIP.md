# The Silent Ship

Inspect ship, interact to attempt startup, emergency electronics briefly respond then fail. Second attempt silent. Computer fully awakens later after power repair. Road and warm settlement lights guide objective: Find someone who can help. Repeat interactions do not replay cinematic.

## Approved primary script

| ID | Speaker | Dialogue / subtitle | ElevenLabs generation text | Delivery | Trigger | Priority | V1 production |
|---|---|---|---|---|---|---|---|
| VEX-022 | Zulu | Well... at least it's still in one piece. | `[relieved] Well... at least it's still in one piece.` | Relieved, wry | Inspection | Essential | Selected |
| VEX-023 | Zulu | Mostly. | `[dryly] Mostly.` | Dry | Inspection | Essential | Selected |
| VEX-024 | Zulu | Let's see if you still work. | `[hopeful] Let's see if you still work.` | Hopeful | Inspection | Essential | Selected |
| VEX-025 | Zulu | Here goes nothing. | `[hopeful] Here goes nothing.` | Hopeful | Startup interaction | Essential | Selected |
| VEX-026 | Computer | Initiating startup. | `[weakly] Initiating startup.` | Faint, distorted | Startup | Essential | Selected |
| VEX-027 | Computer | Critical system failure. | `[strained] Critical system failure.` | Interrupted | Startup | Essential | Selected |
| VEX-028 | Computer | Unable to complete... startup. | `[strained] Unable to complete... startup.` | Breaking up | Startup failure | Essential | Selected |
| VEX-029 | Zulu | Well, that's encouraging. | `[sarcastic] Well, that's encouraging.` | Dry sarcasm | Failure | Essential | Selected |
| VEX-030 | Zulu | Okay. Let's try that again. | `[determined] Okay. Let's try that again.` | Persistent | Second attempt | Essential | Deferred |
| VEX-031 | Zulu | Hello? | `[uncertain] Hello?` | Uncertain | No response | Essential | Selected |
| VEX-032 | Zulu | Brilliant. Now I'm talking to a broken spaceship. | `[dryly] Brilliant. [amused] Now I'm talking to a broken spaceship.` | Amused frustration | No response | Essential | Selected |
| VEX-033 | Zulu | I can't fix this on my own. | `[sighs] I can't fix this on my own.` | Accepting reality | Decision | Essential | Selected |
| VEX-034 | Zulu | There must be someone around here who can help. | `[hopeful] There must be someone around here who can help.` | Hopeful | Decision | Essential | Selected |
| VEX-035 | Zulu | Are those buildings? | `[curious] Are those buildings?` | Curious | Settlement sight | Essential | Selected |
| VEX-036 | Zulu | Please tell me somebody lives here. | `[hopeful] Please tell me somebody lives here.` | Hopeful | Settlement sight | Essential | Selected |
| VEX-037 | Zulu | Still nothing. I really need some help. | `[sighs] Still nothing. I really need some help.` | Resigned | Repeat startup | Optional | Deferred |
| VEX-038 | Zulu | I'm pretty sure it's not supposed to look like that. | `[wryly] I'm pretty sure it's not supposed to look like that.` | Wry | Thruster inspection | Optional | Deferred |
| VEX-039 | Zulu | Sorry, little ship. We'll get you flying again. | `[softly] Sorry, little ship. [reassuring] We'll get you flying again.` | Tender | Hull inspection | Optional | Deferred |
| VEX-040 | Zulu | Maybe that's why I can't call anyone. | `[thoughtful] Maybe that's why I can't call anyone.` | Thoughtful | Communication equipment inspection | Optional | Deferred |

## Alternate line bank — candidates for later selection

These are new creative proposals, not locked playback or approved recordings. Use selectively instead of or alongside appropriate primary lines, avoiding repetition.

| ID | Speaker | Dialogue / subtitle | ElevenLabs generation text | Delivery | Trigger | Priority | V1 production |
|---|---|---|---|---|---|---|---|
| VEX-ALT-019 | Zulu | Oh, you've had a rough day too. | `[warmly] Oh, you've had a rough day too.` | Sympathetic humor | Hull inspection | Optional / candidate | Deferred |
| VEX-ALT-020 | Zulu | Please tell me you still have power. | `[hopeful] Please tell me you still have power.` | Hopeful | Startup | Optional / candidate | Deferred |
| VEX-ALT-021 | Zulu | Just one little light. That's all I'm asking. | `[hopeful] Just one little light. That's all I'm asking.` | Wry, hopeful | Startup | Optional / candidate | Deferred |
| VEX-ALT-022 | Computer | Startup aborted. | `[strained] Startup aborted.` | Distorted | Failure | Optional / candidate | Deferred |
| VEX-ALT-023 | Zulu | That's not the sound I wanted to hear. | `[dryly] That's not the sound I wanted to hear.` | Dry humor | Failure | Optional / candidate | Deferred |
| VEX-ALT-024 | Zulu | Okay. Something's seriously wrong. | `[concerned] Okay. Something's seriously wrong.` | Concerned | Failure | Optional / candidate | Deferred |
| VEX-ALT-025 | Zulu | I don't even know where to start. | `[uncertain] I don't even know where to start.` | Honest uncertainty | Diagnosis | Optional / candidate | Deferred |
| VEX-ALT-026 | Zulu | Hang in there. I'll find someone. | `[reassuring] Hang in there. I'll find someone.` | Reassuring | Departure | Optional / candidate | Deferred |
| VEX-ALT-027 | Zulu | Looks like a road. Roads usually lead somewhere. | `[thoughtful] Looks like a road. Roads usually lead somewhere.` | Observant | Road sight | Optional / candidate | Deferred |
| VEX-ALT-028 | Zulu | Lights! Finally, a little good news. | `[relieved] Lights! Finally, a little good news.` | Relieved | Settlement sight | Optional / candidate | Deferred |
| VEX-ALT-029 | Zulu | Maybe someone saw what happened. | `[thoughtful] Maybe someone saw what happened.` | Thoughtful | Village approach | Optional / candidate | Deferred |
| VEX-ALT-030 | Zulu | No point pressing the same button again. | `[wryly] No point pressing the same button again.` | Wry | Repeat startup | Optional / candidate | Deferred |
| VEX-ALT-031 | Zulu | That thruster's seen better days. | `[wryly] That thruster's seen better days.` | Wry | Thruster inspection | Optional / candidate | Deferred |
| VEX-ALT-032 | Zulu | I wish I knew how to repair this. | `[sincerely] I wish I knew how to repair this.` | Sincere | Hull inspection | Optional / candidate | Deferred |
| VEX-ALT-033 | Zulu | If only you could tell me what happened. | `[quietly] If only you could tell me what happened.` | Quiet | Repeat ship visit | Optional / candidate | Deferred |
| VEX-ALT-034 | Zulu | I'll be back. Promise. | `[warmly] I'll be back. Promise.` | Warm | Leaving ship | Optional / candidate | Deferred |
