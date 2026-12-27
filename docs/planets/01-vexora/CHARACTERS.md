# Vexora — NPC role and placement plan V0.1

Adopted role distribution, 27 December 2026. Maximum ten distinct local NPCs. Village names and personalities approved 27 December; remaining names (except working Rivet), species, biographies, voice assignments and final designs remain open.

| ID | Role | Region | Function |
|---|---|---|---|
| NPC-01 | Pip — crash witness | Village entrance | Required; confirms recent crash |
| NPC-02 | Mira — village resident | Village square | Required; directs Zulu to Rivet |
| NPC-03 | Elder Bram | Village | Optional history |
| NPC-04 | Tink — supplies merchant | Village stall | Optional local information |
| NPC-05 | Nox — ordinary resident | Village street/resting area | Casual conversation |
| NPC-06 | Rivet, mechanic | Workshop then crash site | Required; tools, travel, diagnosis, repairs, departure advice |
| NPC-07 | Bolt — mechanic assistant | Workshop | Equipment hints |
| NPC-08 | Grit — retired industrial worker | Industrial district | Generator hints |
| NPC-09 | Rust — salvage keeper | Salvage basin | Coupler guidance |
| NPC-10 | Orin — travelling explorer | Crashlands/wilderness | Rumors about other worlds, optional Mycora foreshadowing |

Zulu and spacecraft computer are recurring characters outside the local cap. Mycora recommendation can be delivered by Rivet, informed by traveller rumors; exact speaker and lines open for dialogue chat. No guarantee of fuel or early knowledge of Nexaris.

Use three or four reusable body archetypes as a working approach, distinguish with proportions, clothing, colors and accessories. Short walk loops, idle work, resting and small ambient organisms can convey life without expensive AI. Prototype NPC positions only; preserve existing Rivet behavior until quest integration. Use suitable existing licensed voices for supporting roles, reserve custom slots for major characters; verify licensing and production separately.

## Opening recurring character direction — approved 27 December
Zulu: relatable adventurer, warm and curious, youthful adult, occasionally dry or self-deprecating humor, sincere when stakes matter. Quiet courage rather than fearlessness. Computer: logical, clear, calmly urgent when necessary, occasional understated humor. Emergency fragments before full power restoration are approved opening direction. See [voice registry](../../audio/VOICE_REGISTRY.md) and [dialogue scripts](dialogue/README.md). Actual voice IDs and auditions pending; other local NPC personalities and names remain open.

## Village cast
Pip: curious, energetic, talkative. Mira: friendly, sensible, caring. Elder Bram: gentle, nostalgic, wise. Tink: cheerful, entrepreneurial, humorous. Nox: relaxed, mildly sarcastic. See [village dialogue](dialogue/04_FRONTIER_VILLAGE.md) and [conditional flow](dialogue/DIALOGUE_FLOW.md). Actual voices remain pending.

## Workshop cast — approved 27 December
Rivet: mature practical mechanic, resourceful, slightly grumpy, compassionate, dry humor, cautious about promises. Bolt: enthusiastic younger assistant, proud but occasionally mistaken, energetic and playful. Voice keys VEX_RIVET and VEX_BOLT; auditions pending. See [scene 05](dialogue/05_MEETING_RIVET.md).

## Industrial cast — approved 27 December
Grit: nostalgic, knowledgeable, patient, older masculine weathered voice; preserves old machinery knowledge. Factory built generators, engines and mining equipment; declining mine output and orders led to closure. Optional history, not required quest. Voice key VEX_GRIT; audition pending. See [scene 07](dialogue/07_POWER_RESTORATION.md).

## Salvage cast — approved 27 December
Rust: gruff, independent, cautious and secretly helpful, low rough mature voice, blunt humor; protects salvage basin and its inhabitants. VEX_RUST voice key, audition pending. Scrapper: territorial rocky-shelled alien creature, not villain; peaceful bypass available. See [scene 08](dialogue/08_PROPULSION_REPAIR.md).

## Wilderness cast — approved 27 December
Orin: adventurous, observant, philosophical, mature smooth calm voice. Has visited Mycora, knows its inhabitants draw energy from living things but not how or whether compatible as fuel. Optional travel philosophy and antenna guidance. Voice key VEX_ORIN; audition pending. See [scene 09](dialogue/09_FLIGHT_CALIBRATION.md).

## Chapter farewell
All ten local NPCs have optional farewell candidates; Rivet's main farewell accompanies launch. Rust may gift borrowed engineering tool, optional; future mandatory mechanics cannot assume possession. See [scene 10](dialogue/10_THE_LEAP_OF_FAITH.md).
