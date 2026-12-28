# Shared voice registry

## Recurring voices
| Voice key | Character | Creative direction | Status | Provider voice ID |
|---|---|---|---|---|
| ZULU | Zulu | Approved relatable adventurer: warm, youthful adult, masculine direction, conversational, curious, light dry humor, sincere and quietly courageous; not a superhero or exaggerated cartoon | Personality approved; actual voice audition pending | 3uujVCINtxjeeu2PvS3D |
| SHIP | Spacecraft computer | Calm, clear, logical, understated humor; urgent but controlled in emergencies; use post-processing for damaged transmissions | Creative direction approved; actual voice audition pending | TBD |

Local NPC roles are documented in each planet's CHARACTERS.md. Add stable voice keys as casting progresses. Reserve custom voice slots for important recurring characters, current connected Starter workspace has 10 slots total (verified 28 December); preserve slots for recurring and major characters; existing suitable licensed voices may cover supporting NPCs. Verify provider balance, limits and license before production. Model, settings, pronunciation, sample approval, provenance and actual audio export remain pending.

## Voice production profile schema
For each voice record voice key, character, source (custom or library), exact voice design prompt if applicable, voice design model, provider voice ID, preview/audition text, selected speech model ID, model-supported settings (stability, similarity, speed, style etc. only where supported), pronunciation notes, sample approval, license/provenance and date. Record actual values rather than defaults guessed from another model. Per-line tagged input belongs in planet scene tables, not this registry.

## Proposed audition briefs — not generated or approved samples

### ZULU
Voice design prompt: A warm, youthful adult masculine speaking voice for an original alien space explorer. Natural conversational English, clear articulation, approachable mid-range tone, curious and quietly courageous. Light dry humor and gentle self-deprecation, sincere emotional range from disorientation and wonder to determination. Moderate pacing, not theatrical, not a superhero or exaggerated cartoon. Clean close-mic studio sound.

Preview text: Well... at least it's still in one piece. Mostly. I remember leaving home. I was sent on a mission. But what was the mission? Sorry, little ship. We'll get you flying again.

### SHIP
Voice design prompt: A clear, composed spacecraft assistant voice, intelligent, precise and matter-of-fact. Subtle warmth, understated humor, measured pacing, clean articulation and controlled urgency in emergencies. Naturally spoken rather than exaggerated robotic monotone. Clean studio sound; radio distortion added in post.

Preview text: Warning. Flight systems unresponsive. Attempting emergency landing. Critical system failure. Unable to complete... startup.

| Voice key | Source | Design model | Speech model candidate | Actual settings | Pronunciation | Sample approval | Provenance |
|---|---|---|---|---|---|---|---|
| ZULU | Custom or suitable library, undecided | TBD | Audition eleven_v4 / eleven_v3 if available | TBD | Zulu: proposed ZOO-loo; creator confirmation pending | Pending | TBD |
| SHIP | Custom or suitable library, undecided | TBD | Audition eleven_v4 / eleven_v3 if available | TBD | Fictional names to be confirmed | Pending | TBD |

Model candidates follow [official audio tag guidance](https://elevenlabs.io/docs/help-center/product/core-capabilities/text-to-speech/how-do-audio-tags-work-with-eleven-v3-and-v4); verify actual access and costs before generation. No credits spent or voices created by this documentation update.

## Vexora village casting — approved personalities, auditions pending
| Voice key | Character | Voice direction | Provider ID |
|---|---|---|---|
| VEX_PIP | Pip | Curious, energetic, talkative | TBD |
| VEX_MIRA | Mira | Friendly, sensible, caring, warm conversational | TBD |
| VEX_BRAM | Elder Bram | Gentle, thoughtful, nostalgic, older-sounding | TBD |
| VEX_TINK | Tink | Cheerful, lively, humorous merchant | TBD |
| VEX_NOX | Nox | Relaxed, casual, dry humor | TBD |

Suitable existing licensed voices may be used; no custom slot allocations or actual settings approved yet. See [scene 04](../planets/01-vexora/dialogue/04_FRONTIER_VILLAGE.md).

## Vexora workshop casting — approved personalities, auditions pending
| Voice key | Character | Voice direction | Provider ID |
|---|---|---|---|
| VEX_RIVET | Rivet | Mature masculine, slightly gravelly, practical and dry, warmth under gruffness | TBD |
| VEX_BOLT | Bolt | Younger, enthusiastic, energetic, expressive, playful and occasionally sheepish | TBD |

Use existing suitable licensed voices or audition custom designs within budget. Actual model/settings and pronunciation pending. See [scene 05](../planets/01-vexora/dialogue/05_MEETING_RIVET.md).

## Vexora industrial casting — approved personality
| Voice key | Character | Voice direction | Provider ID |
|---|---|---|---|
| VEX_GRIT | Grit | Older masculine, slightly weathered, patient, thoughtful, nostalgic and warm; occasional dry observations | TBD |

Audition/source/model/settings pending; no credits consumed. See [scene 07](../planets/01-vexora/dialogue/07_POWER_RESTORATION.md).

## Vexora salvage casting — approved personality
| Voice key | Character | Voice direction | Provider ID |
|---|---|---|---|
| VEX_RUST | Rust | Low, rough, mature, blunt dry humor, cautious but helpful | TBD |

Audition/source/model/settings pending. See [scene 08](../planets/01-vexora/dialogue/08_PROPULSION_REPAIR.md).

## Vexora wilderness casting — approved personality
| Voice key | Character | Voice direction | Provider ID |
|---|---|---|---|
| VEX_ORIN | Orin | Mature, smooth, calm and approachable, observant and philosophical, gentle warmth | TBD |

Audition/source/model/settings pending. See [scene 09](../planets/01-vexora/dialogue/09_FLIGHT_CALIBRATION.md).

## Vexora casting selection — 28 December 2026
Creator confirmed Pip = Kubie, Mira = Latrice, Tink = Wilf; Rivet custom voice saved. Other library candidates accepted provisionally; actual dialogue auditions, rates and rights still pending. This table supersedes TBD IDs in earlier creative briefs.

| Voice key | Saved/library name | Provider ID | Source | Status |
|---|---|---|---|---|
| ZULU | Zulu_PP | 3uujVCINtxjeeu2PvS3D | Custom | Existing, dialogue audition pending |
| SHIP | Computer1_PP | a5N3OvltInFkMGJYhYI8 | Custom | Existing, dialogue audition pending |
| VEX_RIVET | Rivet_PP1 | oAqyBOGhfUDfh9icypPC | Custom | Saved, dialogue audition pending |
| VEX_PIP | Kubie | yDJNUgk9tZXFACeZjI8W | Library | Creator confirmed candidate |
| VEX_MIRA | Latrice | tmHt9OXLAa0z2IPF4k0Y | Library | Creator confirmed candidate |
| VEX_TINK | Wilf | yZ3w1DL4ZAxIdOscv2t8 | Library | Creator confirmed candidate |
| VEX_BRAM | Eldrin | LvmvHEBEmMJBJw9UuhwO | Library | Provisional candidate |
| VEX_NOX | Evan | 6xJnYOrWZ7uTtvYFXwLo | Library | Provisional candidate |
| VEX_BOLT | Justin | guZ5txGiatiDmC3jrjOO | Library | Provisional candidate |
| VEX_GRIT | Earl | Zww7Vk68Pv9fU5HAxzk9 | Library | Provisional candidate |
| VEX_RUST | Hank Harvey | KvaCHcJoMXfOzwtsULOZ | Library | Provisional candidate |
| VEX_ORIN | Christian | qxTeqKBdMhW4eW8r26mW | Library | Provisional candidate |

Use eleven_v4 for pilot estimate, one take each. Do not create more custom voices for Vexora. Check individual library pricing/license and pronunciation before bulk generation. No generated pilot audio yet.

## Audition approval — 28 December 2026
Creator listened to and approved all twelve Vexora voices and audition takes. Lock the provider IDs in the casting selection above for V1. Speech model eleven_v4; one take per character, provider default model settings (exact settings not separately verified). No retakes requested. Approval concerns the audible performances, not verification of license terms, file transfer, loudness or runtime integration. See VEXORA_AUDITION_MANIFEST.json for generation references and archive status. Preserve the approved recordings; do not regenerate them solely because transfer is pending.

## Current approved Vexora audition status — 28 December 2026

The twelve casting selections in the latest table above are approved for voice identity and audition performance. The V1 speech model is `eleven_v4`; no retakes are requested. Historical audition spend is 364 credits. This supersedes earlier pending-audition statements in this registry. It does not establish transfer, audio decoding, licensing review or runtime approval; those remain tracked in [VEXORA_AUDITION_MANIFEST.json](VEXORA_AUDITION_MANIFEST.json) and [pipeline V1](PIPELINE_V1.md).
