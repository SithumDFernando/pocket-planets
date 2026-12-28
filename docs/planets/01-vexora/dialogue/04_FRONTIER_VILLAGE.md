# Scene 04 — Frontier Village

Primary dialogue and cast approved 27 December 2026. Branch additions and exact tags are working proposals for review; no recordings yet. See [dialogue flow](DIALOGUE_FLOW.md) for state conditions, ordering, knowledge gates and repeat behavior. Warm variation of Vexora theme on arrival. Both required villagers must be consulted before the main Rivet quest unlocks. All NPCs remain physically present.

## Primary script — approved
| ID | Speaker | Dialogue / subtitle | ElevenLabs generation text | Delivery | Trigger | Priority | V1 production |
|---|---|---|---|---|---|---|---|
| VEX-041 | Zulu | Finally! Civilization. | `[relieved] Finally! Civilization.` | relieved | Village arrival | Essential | Selected |
| VEX-042 | Zulu | Okay. Let's try not to look completely lost. | `[quietly] Okay. Let's try not to look completely lost.` | quietly | Village arrival | Essential | Selected |
| VEX-043 | Pip | Hey! I haven't seen you around here before. | `[curious] Hey! I haven't seen you around here before.` | curious | Pip main encounter | Essential | Selected |
| VEX-044 | Zulu | Yeah, I'm beginning to think I'm quite far from home. | `[wryly] Yeah, I'm beginning to think I'm quite far from home.` | wryly | Pip main encounter | Essential | Deferred |
| VEX-045 | Zulu | Did you happen to see anything unusual recently? | `[curious] Did you happen to see anything unusual recently?` | curious | Pip main encounter | Essential | Selected |
| VEX-046 | Pip | Unusual? Something enormous fell out of the sky! | `[excited] Unusual? Something enormous fell out of the sky!` | excited | Pip main encounter | Essential | Selected |
| VEX-047 | Pip | Made the whole ground shake! | `[animated] Made the whole ground shake!` | animated | Pip main encounter | Essential | Deferred |
| VEX-048 | Zulu | Right. That was probably me. | `[awkwardly] Right. That was probably me.` | awkwardly | Pip main encounter | Essential | Selected |
| VEX-049 | Pip | YOU fell out of the sky? | `[astonished] YOU fell out of the sky?` | astonished | Pip main encounter | Essential | Selected |
| VEX-050 | Zulu | Not intentionally. | `[dryly] Not intentionally.` | dryly | Pip main encounter | Essential | Selected |
| VEX-051 | Pip | And you're still walking around? That's amazing! | `[excited] And you're still walking around? That's amazing!` | excited | Pip main encounter | Essential | Deferred |
| VEX-052 | Zulu | Thanks. It doesn't feel particularly amazing. | `[amused] Thanks. It doesn't feel particularly amazing.` | amused | Pip main encounter | Essential | Deferred |
| VEX-053 | Zulu | My ship is damaged. I need someone who knows how to repair it. | `[seriously] My ship is damaged. I need someone who knows how to repair it.` | seriously | Pip main encounter | Essential | Selected |
| VEX-054 | Pip | You should talk to Mira. She's usually near the village square. | `[helpfully] You should talk to Mira. She's usually near the village square.` | helpfully | Pip main encounter | Essential | Selected |
| VEX-055 | Pip | She knows practically everyone around here. | `[warmly] She knows practically everyone around here.` | warmly | Pip main encounter | Essential | Deferred |
| VEX-056 | Zulu | Thanks! I'm Zulu, by the way. | `[warmly] Thanks! I'm Zulu, by the way.` | warmly | Pip main encounter | Essential | Selected |
| VEX-057 | Pip | I'm Pip! Welcome to Vexora! | `[cheerfully] I'm Pip! Welcome to Vexora!` | cheerfully | Pip main encounter | Essential | Selected |
| VEX-058 | Mira | Hello there. Are you looking for something? | `[welcoming] Hello there. Are you looking for something?` | welcoming | Mira main encounter | Essential | Selected |
| VEX-059 | Zulu | Actually, someone. Pip told me you might be able to help. | `[politely] Actually, someone. Pip told me you might be able to help.` | politely | Mira main encounter | Essential | Selected |
| VEX-060 | Mira | Oh? What seems to be the problem? | `[curious] Oh? What seems to be the problem?` | curious | Mira main encounter | Essential | Deferred |
| VEX-061 | Zulu | My spacecraft crashed nearby. It won't start. | `[concerned] My spacecraft crashed nearby. It won't start.` | concerned | Mira main encounter | Essential | Selected |
| VEX-062 | Mira | That was your spacecraft? Are you hurt? | `[worried] That was your spacecraft? Are you hurt?` | worried | Mira main encounter | Essential | Selected |
| VEX-063 | Zulu | I think I'm okay. Can't say the same about the ship. | `[wryly] I think I'm okay. Can't say the same about the ship.` | wryly | Mira main encounter | Essential | Selected |
| VEX-064 | Mira | Where were you travelling to? | `[curious] Where were you travelling to?` | curious | Mira main encounter | Essential | Deferred |
| VEX-065 | Zulu | That's the strange part. I can't remember. | `[uncertain] That's the strange part. I can't remember.` | uncertain | Mira main encounter | Essential | Selected |
| VEX-066 | Zulu | I remember leaving home, but everything after that is... gone. | `[quietly] I remember leaving home, but everything after that is... gone.` | quietly | Mira main encounter | Essential | Selected |
| VEX-067 | Mira | That must be frightening. | `[gently] That must be frightening.` | gently | Mira main encounter | Essential | Deferred |
| VEX-068 | Zulu | A little. But I'll figure it out. | `[determined] A little. But I'll figure it out.` | determined | Mira main encounter | Essential | Deferred |
| VEX-069 | Mira | There's a mechanic named Rivet who works outside the village. | `[helpfully] There's a mechanic named Rivet who works outside the village.` | helpfully | Mira main encounter | Essential | Selected |
| VEX-070 | Mira | If anyone can get that ship working again, it's him. | `[reassuring] If anyone can get that ship working again, it's him.` | reassuring | Mira main encounter | Essential | Selected |
| VEX-071 | Mira | Follow the road past the village. Look for the garage and the old machinery. | `[helpfully] Follow the road past the village. Look for the garage and the old machinery.` | helpfully | Mira main encounter | Essential | Selected |
| VEX-072 | Zulu | A mechanic. Finally, some good news. | `[relieved] A mechanic. Finally, some good news.` | relieved | Mira main encounter | Essential | Deferred |
| VEX-073 | Zulu | Thank you, Mira. | `[sincerely] Thank you, Mira.` | sincerely | Mira main encounter | Essential | Selected |
| VEX-074 | Mira | Take care of yourself, Zulu. | `[warmly] Take care of yourself, Zulu.` | warmly | Mira main encounter | Essential | Selected |

## Optional and conditional line bank
| ID | Speaker | Dialogue / subtitle | ElevenLabs generation text | Delivery | Trigger | Priority | V1 production |
|---|---|---|---|---|---|---|---|
| VEX-ALT-035 | Pip | Do you think I'll ever get to fly a spaceship? | `[curious] Do you think I'll ever get to fly a spaceship?` | curious | After introduction | Optional / candidate | Selected |
| VEX-ALT-036 | Pip | That crash was the most exciting thing that's happened here in ages! | `[excited] That crash was the most exciting thing that's happened here in ages!` | excited | After crash discussion | Optional / candidate | Deferred |
| VEX-ALT-037 | Pip | Can I see your ship when it's fixed? | `[hopeful] Can I see your ship when it's fixed?` | hopeful | After crash discussion | Optional / candidate | Deferred |
| VEX-ALT-038 | Mira | Don't worry. You're among friendly people here. | `[reassuring] Don't worry. You're among friendly people here.` | reassuring | After introduction | Optional / candidate | Selected |
| VEX-ALT-039 | Mira | Rivet can be a little grumpy, but he means well. | `[warmly] Rivet can be a little grumpy, but he means well.` | warmly | After referral | Optional / candidate | Deferred |
| VEX-ALT-040 | Mira | There's no rush. Take care of yourself first. | `[gently] There's no rush. Take care of yourself first.` | gently | After crash discussion | Optional / candidate | Deferred |
| VEX-ALT-041 | Elder Bram | This place used to look very different, you know. | `[thoughtful] This place used to look very different, you know.` | thoughtful | Optional lore | Optional / candidate | Selected |
| VEX-ALT-042 | Elder Bram | Even broken things have stories to tell. | `[gently] Even broken things have stories to tell.` | gently | Optional lore | Optional / candidate | Deferred |
| VEX-ALT-043 | Tink | Looking to buy something? No? Worth a try! | `[cheerfully] Looking to buy something? No? Worth a try!` | cheerfully | Optional greeting | Optional / candidate | Selected |
| VEX-ALT-044 | Tink | One explorer's rubbish is another merchant's treasure. | `[amused] One explorer's rubbish is another merchant's treasure.` | amused | Optional lore | Optional / candidate | Deferred |
| VEX-ALT-045 | Nox | You fell from space? I fell off my chair yesterday. | `[dryly] You fell from space? I fell off my chair yesterday.` | dryly | Only after Zulu disclosed crash | Optional / candidate | Selected |
| VEX-ALT-046 | Nox | Around here, if something breaks, we just ask Rivet. | `[casually] Around here, if something breaks, we just ask Rivet.` | casually | Optional hint | Optional / candidate | Deferred |
| VEX-ALT-047 | Zulu | It's actually quite peaceful here. | `[thoughtful] It's actually quite peaceful here.` | thoughtful | Village exploration | Optional / candidate | Selected |
| VEX-ALT-048 | Zulu | Everyone seems to know everyone. | `[amused] Everyone seems to know everyone.` | amused | After two introductions | Optional / candidate | Deferred |
| VEX-ALT-049 | Zulu | I wonder what this place looked like years ago. | `[curious] I wonder what this place looked like years ago.` | curious | Village exploration | Optional / candidate | Deferred |
| VEX-ALT-050 | Zulu | Hello. I'm Zulu. I'm looking for someone who can help. | `[politely] Hello. I'm Zulu. I'm looking for someone who can help.` | politely | Mira first, after failed startup | Conditional candidate | Selected |
| VEX-ALT-051 | Mira | I'm Mira. Tell me what's wrong. | `[warmly] I'm Mira. Tell me what's wrong.` | warmly | Mira first | Conditional candidate | Selected |
| VEX-ALT-052 | Mira | Pip saw something fall nearby. You'll find him near the village entrance. | `[helpfully] Pip saw something fall nearby. You'll find him near the village entrance.` | helpfully | Mira first, after discussing crash | Conditional candidate | Selected |
| VEX-ALT-053 | Zulu | I'll go and speak to him. Thanks, Mira. | `[grateful] I'll go and speak to him. Thanks, Mira.` | grateful | Mira first exit | Conditional candidate | Selected |
| VEX-ALT-054 | Zulu | Mira said you saw something fall from the sky. | `[curious] Mira said you saw something fall from the sky.` | curious | Pip after Mira | Conditional candidate | Selected |
| VEX-ALT-055 | Pip | Oh, you've met Mira already! | `[cheerfully] Oh, you've met Mira already!` | cheerfully | Pip after Mira | Conditional candidate | Selected |
| VEX-ALT-056 | Pip | Go tell her what we just talked about. She'll know who can help. | `[helpfully] Go tell her what we just talked about. She'll know who can help.` | helpfully | Pip after Mira | Conditional candidate | Selected |
| VEX-ALT-057 | Zulu | Thanks, Pip. I'll head back to Mira. | `[warmly] Thanks, Pip. I'll head back to Mira.` | warmly | Pip after Mira exit | Conditional candidate | Selected |
| VEX-ALT-058 | Mira | Zulu! Did you find Pip? | `[curious] Zulu! Did you find Pip?` | curious | Return after early Mira | Conditional candidate | Selected |
| VEX-ALT-059 | Zulu | Yes. He saw the crash. That's about all we know so far. | `[matter-of-fact] Yes. He saw the crash. That's about all we know so far.` | matter-of-fact | Return after Pip | Conditional candidate | Selected |
| VEX-ALT-060 | Mira | Right. Let's get that ship looked at. | `[reassuring] Right. Let's get that ship looked at.` | reassuring | Return before referral | Conditional candidate | Selected |
| VEX-ALT-061 | Rivet | Hello there. Need something fixed? | `[casually] Hello there. Need something fixed?` | casually | Early workshop greeting | Conditional candidate | Selected |
| VEX-ALT-062 | Zulu | I'm still trying to work out what happened. I'll come back. | `[thoughtful] I'm still trying to work out what happened. I'll come back.` | thoughtful | Early workshop after failed startup | Optional / candidate | Selected |
| VEX-ALT-063 | Rivet | Try the village first. Someone there might know what happened. | `[helpfully] Try the village first. Someone there might know what happened.` | helpfully | Early workshop after failed startup | Conditional candidate | Selected |
| VEX-ALT-064 | Mira | Hello, traveller. Welcome to Vexora. | `[warmly] Hello, traveller. Welcome to Vexora.` | warmly | Before failed startup, generic greeting | Conditional candidate | Selected |
| VEX-ALT-065 | Pip | Hi! Exploring the village? | `[cheerfully] Hi! Exploring the village?` | cheerfully | Before failed startup, generic greeting | Optional / candidate | Selected |
| VEX-ALT-066 | Zulu | Just having a look around. | `[friendly] Just having a look around.` | friendly | Generic early greeting | Optional / candidate | Selected |
| VEX-ALT-067 | Mira | Have you had any luck with Rivet? | `[curious] Have you had any luck with Rivet?` | curious | After referral before repair | Optional / candidate | Selected |
| VEX-ALT-068 | Pip | Good luck with your ship, Zulu! | `[cheerfully] Good luck with your ship, Zulu!` | cheerfully | After witness conversation | Optional / candidate | Selected |
| VEX-ALT-069 | Zulu | Thanks. I'll keep you posted. | `[warmly] Thanks. I'll keep you posted.` | warmly | Repeat interaction | Optional / candidate | Selected |
| VEX-ALT-070 | Zulu | I'm Zulu, by the way. | `[friendly] I'm Zulu, by the way.` | friendly | Normal Mira route before VEX-073 | Conditional candidate | Selected |
| VEX-ALT-071 | Pip | I'm Pip! | `[cheerfully] I'm Pip!` | cheerfully | Mira-first route after VEX-056 | Conditional candidate | Selected |
| VEX-ALT-072 | Mira | I'm Mira. Nice to meet you. | `[warmly] I'm Mira. Nice to meet you.` | warmly | Normal Mira route before VEX-073 | Conditional candidate | Selected |
| VEX-ALT-073 | Pip | I did! Something enormous fell out of the sky! | `[excited] I did! Something enormous fell out of the sky!` | excited | Pip after Mira | Conditional candidate | Selected |
| VEX-ALT-074 | Zulu | My ship crashed nearby. | `[matter-of-fact] My ship crashed nearby.` | matter-of-fact | Optional disclosure to Nox after failed startup | Optional / candidate | Selected |

Normal route requires a short name introduction (ALT-070 and ALT-072) before VEX-073; on Mira-first route she introduces herself in ALT-051. These additions are candidates. No line ID implies playback order.
