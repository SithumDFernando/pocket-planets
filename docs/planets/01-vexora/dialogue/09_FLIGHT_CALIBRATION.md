# Scene 09 — Flight Calibration

Approved creative direction, 27 December 2026. Orin, travelling explorer, optional guidance and lore. Ridge antenna aligns dish and tunes receiver; no third component retrieval. Remote communication via basic equipment link after power restoration, independent of optional pulse tool. Mycora is a possible destination, not guaranteed compatible fuel. Three hardware systems operational after calibration; navigation and fuel diagnosis still pending. Tags unauditioned. See DIALOGUE_FLOW.md.

## Primary script
| ID | Speaker | Dialogue / subtitle | ElevenLabs generation text | Delivery | Trigger | Priority | V1 production |
|---|---|---|---|---|---|---|---|
| VEX-363 | Zulu | Getting quite high up now. | `[observant] Getting quite high up now.` | observant | Ridge arrival | Optional / contextual | Deferred |
| VEX-364 | Zulu | You can see almost everything from here. | `[in awe] You can see almost everything from here.` | in awe | Ridge arrival | Optional / contextual | Deferred |
| VEX-365 | Zulu | Strange. This place doesn't feel quite so unfamiliar anymore. | `[reflective] Strange. This place doesn't feel quite so unfamiliar anymore.` | reflective | Ridge arrival | Optional / contextual | Selected |
| VEX-366 | Zulu | There it is. The antenna. | `[pleased] There it is. The antenna.` | pleased | Ridge arrival | Optional / contextual | Deferred |
| VEX-367 | Zulu | Hopefully you're less broken than everything else around here. | `[wryly] Hopefully you're less broken than everything else around here.` | wryly | Ridge arrival | Optional / contextual | Selected |
| VEX-368 | Orin | Quite a view, isn't it? | `[calmly] Quite a view, isn't it?` | calmly | Orin encounter | Optional / contextual | Selected |
| VEX-369 | Zulu | It really is. | `[appreciative] It really is.` | appreciative | Orin encounter | Optional / contextual | Selected |
| VEX-370 | Orin | Haven't seen you around these parts before. | `[curious] Haven't seen you around these parts before.` | curious | Orin encounter | Optional / contextual | Deferred |
| VEX-371 | Zulu | I'm visiting. Sort of accidentally. | `[wryly] I'm visiting. Sort of accidentally.` | wryly | Orin encounter | Optional / contextual | Deferred |
| VEX-372 | Orin | Accidental journeys are often the most interesting ones. | `[amused] Accidental journeys are often the most interesting ones.` | amused | Orin encounter | Optional / contextual | Deferred |
| VEX-373 | Zulu | You sound like you've had a few yourself. | `[curious] You sound like you've had a few yourself.` | curious | Orin encounter | Optional / contextual | Deferred |
| VEX-374 | Orin | More than I can count. | `[nostalgic] More than I can count.` | nostalgic | Orin encounter | Optional / contextual | Deferred |
| VEX-375 | Orin | I'm Orin. I travel wherever curiosity takes me. | `[warmly] I'm Orin. I travel wherever curiosity takes me.` | warmly | Orin encounter | Optional / contextual | Selected |
| VEX-376 | Zulu | I'm Zulu. Curiosity isn't exactly what brought me here. | `[playful] I'm Zulu. Curiosity isn't exactly what brought me here.` | playful | Orin encounter | Optional / contextual | Selected |
| VEX-377 | Orin | Nevertheless, here you are. | `[thoughtful] Nevertheless, here you are.` | thoughtful | Orin encounter | Optional / contextual | Deferred |
| VEX-378 | Zulu | Have you travelled to other planets? | `[curious] Have you travelled to other planets?` | curious | Optional travel conversation | Optional / contextual | Deferred |
| VEX-379 | Orin | A few. Though there's always somewhere I haven't been. | `[thoughtful] A few. Though there's always somewhere I haven't been.` | thoughtful | Optional travel conversation | Optional / contextual | Deferred |
| VEX-380 | Zulu | What's it like? | `[curious] What's it like?` | curious | Optional travel conversation | Optional / contextual | Deferred |
| VEX-381 | Orin | Different skies. Different people. Different ways of living. | `[reflective] Different skies. Different people. Different ways of living.` | reflective | Optional travel conversation | Optional / contextual | Deferred |
| VEX-382 | Orin | That's what makes travelling worthwhile. | `[warmly] That's what makes travelling worthwhile.` | warmly | Optional travel conversation | Optional / contextual | Deferred |
| VEX-383 | Zulu | Don't you ever miss home? | `[curious] Don't you ever miss home?` | curious | Optional travel conversation | Optional / contextual | Selected |
| VEX-384 | Orin | Sometimes. | `[quietly] Sometimes.` | quietly | Optional travel conversation | Optional / contextual | Selected |
| VEX-385 | Orin | But missing home and enjoying the journey aren't opposites. | `[thoughtful] But missing home and enjoying the journey aren't opposites.` | thoughtful | Optional travel conversation | Optional / contextual | Selected |
| VEX-386 | Zulu | I hadn't thought about it like that. | `[reflective] I hadn't thought about it like that.` | reflective | Optional travel conversation | Optional / contextual | Deferred |
| VEX-387 | Orin | Wherever you're headed, remember to look around along the way. | `[warmly] Wherever you're headed, remember to look around along the way.` | warmly | Optional travel conversation | Optional / contextual | Deferred |
| VEX-388 | Zulu | I'll try. | `[sincerely] I'll try.` | sincerely | Optional travel conversation | Optional / contextual | Deferred |
| VEX-389 | Zulu | Do you know anything about that old antenna? | `[curious] Do you know anything about that old antenna?` | curious | Antenna guidance | Optional / contextual | Selected |
| VEX-390 | Orin | Used to help travellers find their bearings. | `[informative] Used to help travellers find their bearings.` | informative | Antenna guidance | Optional / contextual | Selected |
| VEX-391 | Orin | Still picks up reference signals every now and then. | `[thoughtful] Still picks up reference signals every now and then.` | thoughtful | Antenna guidance | Optional / contextual | Deferred |
| VEX-392 | Zulu | I need one of those signals to calibrate my spacecraft. | `[explaining] I need one of those signals to calibrate my spacecraft.` | explaining | Antenna guidance | Optional / contextual | Selected |
| VEX-393 | Orin | Then you'll need to align the dish and tune its receiver. | `[helpfully] Then you'll need to align the dish and tune its receiver.` | helpfully | Antenna guidance | Optional / contextual | Selected |
| VEX-394 | Zulu | Sounds simple enough. | `[hopeful] Sounds simple enough.` | hopeful | Antenna guidance | Optional / contextual | Deferred |
| VEX-395 | Orin | Most things do, until you try them. | `[amused] Most things do, until you try them.` | amused | Antenna guidance | Optional / contextual | Deferred |
| VEX-396 | Zulu | I've been learning that lately. | `[wryly] I've been learning that lately.` | wryly | Antenna guidance | Optional / contextual | Deferred |
| VEX-397 | Zulu | Okay. Let's see what we've got. | `[focused] Okay. Let's see what we've got.` | focused | Puzzle event | Optional / contextual | Deferred |
| VEX-398 | Zulu | So that's how the dish moves. | `[curious] So that's how the dish moves.` | curious | Puzzle event | Optional / contextual | Deferred |
| VEX-399 | Zulu | I'm picking up something. | `[hopeful] I'm picking up something.` | hopeful | Puzzle event | Optional / contextual | Selected |
| VEX-400 | Zulu | Getting warmer. | `[pleased] Getting warmer.` | pleased | Puzzle event | Optional / contextual | Deferred |
| VEX-401 | Zulu | Almost there. Just a little adjustment. | `[focused] Almost there. Just a little adjustment.` | focused | Puzzle event | Optional / contextual | Deferred |
| VEX-402 | Zulu | There we go! Loud and clear. | `[excited] There we go! Loud and clear.` | excited | Puzzle event | Optional / contextual | Selected |
| VEX-403 | Zulu | Hopefully the ship's receiving this. | `[hopeful] Hopefully the ship's receiving this.` | hopeful | Puzzle event | Optional / contextual | Deferred |
| VEX-404 | Computer | External reference signal detected. | `[analytical] External reference signal detected.` | analytical | Remote calibration | Essential | Selected |
| VEX-405 | Zulu | Hey! You can hear me? | `[surprised] Hey! You can hear me?` | surprised | Remote calibration | Essential | Selected |
| VEX-406 | Computer | Communication link established. | `[calmly] Communication link established.` | calmly | Remote calibration | Essential | Selected |
| VEX-407 | Computer | Initiating flight orientation calibration. | `[precise] Initiating flight orientation calibration.` | precise | Remote calibration | Essential | Selected |
| VEX-408 | Zulu | Please let this be the last problem. | `[hopeful] Please let this be the last problem.` | hopeful | Remote calibration | Essential | Deferred |
| VEX-409 | Computer | Calibration complete. | `[matter-of-fact] Calibration complete.` | matter-of-fact | Remote calibration | Essential | Selected |
| VEX-410 | Computer | Flight orientation systems operational. | `[calmly] Flight orientation systems operational.` | calmly | Remote calibration | Essential | Selected |
| VEX-411 | Zulu | Finally! | `[delighted] Finally!` | delighted | Remote calibration | Essential | Deferred |
| VEX-412 | Zulu | I'm heading back. | `[eager] I'm heading back.` | eager | Remote calibration | Essential | Deferred |
| VEX-413 | Orin | Looks like you got the old thing working. | `[pleased] Looks like you got the old thing working.` | pleased | Optional Mycora lore | Optional / contextual | Deferred |
| VEX-414 | Zulu | Yeah! Hopefully I can leave Vexora soon. | `[hopeful] Yeah! Hopefully I can leave Vexora soon.` | hopeful | Optional Mycora lore | Optional / contextual | Deferred |
| VEX-415 | Orin | Where will you go? | `[curious] Where will you go?` | curious | Optional Mycora lore | Optional / contextual | Deferred |
| VEX-416 | Zulu | That's something I still need to figure out. | `[thoughtful] That's something I still need to figure out.` | thoughtful | Optional Mycora lore | Optional / contextual | Deferred |
| VEX-417 | Orin | There are some remarkable worlds not too far from here. | `[reflective] There are some remarkable worlds not too far from here.` | reflective | Optional Mycora lore | Optional / contextual | Deferred |
| VEX-418 | Orin | I once visited a place called Mycora. | `[nostalgic] I once visited a place called Mycora.` | nostalgic | Optional Mycora lore | Optional / contextual | Selected |
| VEX-419 | Zulu | What's it like? | `[curious] What's it like?` | curious | Optional Mycora lore | Optional / contextual | Deferred |
| VEX-420 | Orin | Green. Alive. Quite unlike Vexora. | `[warmly] Green. Alive. Quite unlike Vexora.` | warmly | Optional Mycora lore | Optional / contextual | Selected |
| VEX-421 | Orin | Its inhabitants know how to draw energy from living things. | `[informative] Its inhabitants know how to draw energy from living things.` | informative | Optional Mycora lore | Optional / contextual | Selected |
| VEX-422 | Zulu | Really? How does that work? | `[curious] Really? How does that work?` | curious | Optional Mycora lore | Optional / contextual | Deferred |
| VEX-423 | Orin | Never quite understood it myself. Remarkable, though. | `[thoughtful] Never quite understood it myself. Remarkable, though.` | thoughtful | Optional Mycora lore | Optional / contextual | Selected |
| VEX-424 | Zulu | Sounds like an interesting place. | `[curious] Sounds like an interesting place.` | curious | Optional Mycora lore | Optional / contextual | Deferred |
| VEX-425 | Orin | It certainly is. | `[warmly] It certainly is.` | warmly | Optional Mycora lore | Optional / contextual | Deferred |
| VEX-426 | Zulu | Rivet! The antenna's working! | `[excited] Rivet! The antenna's working!` | excited | Return to Rivet | Essential | Selected |
| VEX-427 | Rivet | I heard. Nice work, kid. | `[proud] I heard. Nice work, kid.` | proud | Return to Rivet | Essential | Selected |
| VEX-428 | Computer | Flight orientation calibration verified. | `[analytical] Flight orientation calibration verified.` | analytical | Return to Rivet | Essential | Deferred |
| VEX-429 | Computer | Power systems operational. | `[calmly] Power systems operational.` | calmly | Return to Rivet | Essential | Deferred |
| VEX-430 | Computer | Propulsion systems operational. | `[calmly] Propulsion systems operational.` | calmly | Return to Rivet | Essential | Deferred |
| VEX-431 | Computer | Flight control systems operational. | `[calmly] Flight control systems operational.` | calmly | Return to Rivet | Essential | Deferred |
| VEX-432 | Zulu | That sounds like a working spaceship to me. | `[delighted] That sounds like a working spaceship to me.` | delighted | Return to Rivet | Essential | Deferred |
| VEX-433 | Rivet | Looks like we've done it. | `[satisfied] Looks like we've done it.` | satisfied | Return to Rivet | Essential | Selected |
| VEX-434 | Zulu | We actually did it. | `[relieved] We actually did it.` | relieved | Return to Rivet | Essential | Selected |
| VEX-435 | Rivet | Not bad for someone who fell out of the sky. | `[warm humor] Not bad for someone who fell out of the sky.` | warm humor | Return to Rivet | Essential | Deferred |
| VEX-436 | Zulu | Couldn't have done it without you. | `[sincerely] Couldn't have done it without you.` | sincerely | Return to Rivet | Essential | Selected |
| VEX-437 | Rivet | You did most of the running around. | `[modestly] You did most of the running around.` | modestly | Return to Rivet | Essential | Selected |
| VEX-438 | Zulu | Quite a lot of running around, actually. | `[amused] Quite a lot of running around, actually.` | amused | Return to Rivet | Essential | Deferred |

## Alternate and conditional bank
| ID | Speaker | Dialogue / subtitle | ElevenLabs generation text | Delivery | Trigger | Priority | V1 production |
|---|---|---|---|---|---|---|---|
| VEX-ALT-226 | Orin | Hello, traveller. Enjoying the view? | `[warmly] Hello, traveller. Enjoying the view?` | warmly | Early encounter | Conditional / optional | Selected |
| VEX-ALT-227 | Zulu | Just trying to work out where I am. | `[thoughtful] Just trying to work out where I am.` | thoughtful | Early encounter | Conditional / optional | Selected |
| VEX-ALT-228 | Orin | You're on Vexora. Quite a peaceful little world, most of the time. | `[calmly] You're on Vexora. Quite a peaceful little world, most of the time.` | calmly | Planet name unknown | Conditional / optional | Selected |
| VEX-ALT-229 | Zulu | Vexora. Right. | `[thoughtful] Vexora. Right.` | thoughtful | Name learned | Conditional / optional | Deferred |
| VEX-ALT-230 | Orin | Take your time. There's plenty worth seeing. | `[warmly] Take your time. There's plenty worth seeing.` | warmly | Early encounter | Conditional / optional | Deferred |
| VEX-ALT-231 | Zulu | Thanks. I think I'll have a look around. | `[friendly] Thanks. I think I'll have a look around.` | friendly | Early encounter | Conditional / optional | Deferred |
| VEX-ALT-232 | Orin | Ah, my wandering friend. Back again? | `[warmly] Ah, my wandering friend. Back again?` | warmly | Returning during calibration | Conditional / optional | Selected |
| VEX-ALT-233 | Zulu | Actually, I need to get that antenna working. | `[explaining] Actually, I need to get that antenna working.` | explaining | Calibration active | Conditional / optional | Selected |
| VEX-ALT-234 | Orin | Then perhaps I can point you in the right direction. | `[helpfully] Then perhaps I can point you in the right direction.` | helpfully | Returning during calibration | Conditional / optional | Deferred |
| VEX-ALT-235 | Zulu | That would be helpful. | `[grateful] That would be helpful.` | grateful | Response | Conditional / optional | Deferred |
| VEX-ALT-236 | Zulu | That's an interesting piece of equipment. | `[curious] That's an interesting piece of equipment.` | curious | Early antenna inspection | Conditional / optional | Deferred |
| VEX-ALT-237 | Zulu | Some kind of communication antenna, I think. | `[thoughtful] Some kind of communication antenna, I think.` | thoughtful | Early antenna inspection | Conditional / optional | Selected |
| VEX-ALT-238 | Zulu | Not sure what I'd use it for, though. | `[uncertain] Not sure what I'd use it for, though.` | uncertain | Before calibration quest | Conditional / optional | Deferred |
| VEX-ALT-239 | Zulu | So that's what this thing is for. | `[pleased] So that's what this thing is for.` | pleased | Returning during calibration | Conditional / optional | Selected |
| VEX-ALT-240 | Zulu | Good thing I found this earlier. | `[pleased] Good thing I found this earlier.` | pleased | Returning during calibration | Conditional / optional | Deferred |
| VEX-ALT-241 | Zulu | Looks like these controls adjust the dish. | `[thoughtful] Looks like these controls adjust the dish.` | thoughtful | Independent puzzle | Conditional / optional | Selected |
| VEX-ALT-242 | Zulu | And this must be the receiver frequency. | `[curious] And this must be the receiver frequency.` | curious | Independent puzzle | Conditional / optional | Selected |
| VEX-ALT-243 | Zulu | Let's see if I can make sense of it. | `[determined] Let's see if I can make sense of it.` | determined | Independent puzzle | Conditional / optional | Deferred |
| VEX-ALT-244 | Zulu | Not bad. I'm getting quite good at fixing things. | `[pleased] Not bad. I'm getting quite good at fixing things.` | pleased | Independent success | Conditional / optional | Deferred |
| VEX-ALT-245 | Orin | Was that you getting the old antenna working? | `[curious] Was that you getting the old antenna working?` | curious | Post-calibration encounter | Conditional / optional | Selected |
| VEX-ALT-246 | Zulu | Yeah. Needed it for my spacecraft. | `[friendly] Yeah. Needed it for my spacecraft.` | friendly | Post-calibration encounter | Conditional / optional | Selected |
| VEX-ALT-247 | Orin | Impressive. That thing's been quiet for quite some time. | `[approving] Impressive. That thing's been quiet for quite some time.` | approving | Post-calibration encounter | Conditional / optional | Deferred |
| VEX-ALT-248 | Zulu | I've had plenty of practice with broken machinery lately. | `[wryly] I've had plenty of practice with broken machinery lately.` | wryly | Response | Conditional / optional | Deferred |
| VEX-ALT-249 | Zulu | Maybe I'm pointing it in the wrong direction. | `[thoughtful] Maybe I'm pointing it in the wrong direction.` | thoughtful | Weak signal | Conditional / optional | Deferred |
| VEX-ALT-250 | Zulu | The dish looks right. Maybe it's the frequency. | `[focused] The dish looks right. Maybe it's the frequency.` | focused | Good alignment wrong frequency | Conditional / optional | Selected |
| VEX-ALT-251 | Zulu | I think I've found the signal. Just need to aim the dish. | `[focused] I think I've found the signal. Just need to aim the dish.` | focused | Correct frequency wrong alignment | Conditional / optional | Selected |
| VEX-ALT-252 | Zulu | Let's change one thing at a time. | `[thoughtful] Let's change one thing at a time.` | thoughtful | Requested hint | Conditional / optional | Deferred |
| VEX-ALT-253 | Zulu | Oops. Went a little too far. | `[amused] Oops. Went a little too far.` | amused | Signal lost | Conditional / optional | Deferred |
| VEX-ALT-254 | Zulu | Right. Fresh start. | `[determined] Right. Fresh start.` | determined | Reset | Conditional / optional | Deferred |
| VEX-ALT-255 | Zulu | That's looking much better. | `[hopeful] That's looking much better.` | hopeful | High strength | Conditional / optional | Deferred |
| VEX-ALT-256 | Zulu | Still working. Good. | `[pleased] Still working. Good.` | pleased | Completed antenna revisit | Conditional / optional | Selected |
| VEX-ALT-257 | Zulu | I could get used to this view. | `[softly] I could get used to this view.` | softly | Scenic overlook | Conditional / optional | Deferred |
| VEX-ALT-258 | Zulu | Everything looks so small from up here. | `[in awe] Everything looks so small from up here.` | in awe | Elevated viewpoint | Conditional / optional | Deferred |
| VEX-ALT-259 | Zulu | I wonder what home looks like right now. | `[reflective] I wonder what home looks like right now.` | reflective | Quiet exploration | Conditional / optional | Deferred |
| VEX-ALT-260 | Zulu | It's strange missing somewhere I can't quite remember. | `[quietly] It's strange missing somewhere I can't quite remember.` | quietly | Before memory restoration | Conditional / optional | Selected |
| VEX-ALT-261 | Zulu | Somebody must be wondering where I am. | `[thoughtful] Somebody must be wondering where I am.` | thoughtful | Personal thought | Conditional / optional | Deferred |
| VEX-ALT-262 | Zulu | I hope I haven't been gone too long. | `[quietly] I hope I haven't been gone too long.` | quietly | Personal thought | Conditional / optional | Deferred |
| VEX-ALT-263 | Zulu | Not a bad place to stop for a moment. | `[calmly] Not a bad place to stop for a moment.` | calmly | Idle viewpoint | Conditional / optional | Deferred |
| VEX-ALT-264 | Zulu | I should probably enjoy the view while I'm here. | `[reflective] I should probably enjoy the view while I'm here.` | reflective | Scenic exploration | Conditional / optional | Deferred |
| VEX-ALT-265 | Zulu | One more step closer to home. | `[hopeful] One more step closer to home.` | hopeful | Calibration complete | Conditional / optional | Deferred |
| VEX-ALT-266 | Zulu | I'm going to miss this place a little. | `[warmly] I'm going to miss this place a little.` | warmly | Meaningful Vexora experiences | Conditional / optional | Deferred |

Orin's campsite: shelter, supplies, backpack, telescope and scenic view; concept only. No exact puzzle values or equipment implementation locked. If remote speech is deferred, use a coherent local version on return, suppress remote-only lines and provide alternate acknowledgment. No audio generated.
