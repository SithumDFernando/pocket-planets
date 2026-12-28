# Scene 08 — Propulsion Repair

Approved 27 December 2026. Rust, salvage keeper, optional guidance and loan of multipurpose engineering pulse tool. Scrapper is territorial, not evil; peaceful bypass always available. Crane independent solution permitted after propulsion quest unlock. No mandatory combat. Rust may give the tool on a later visit; ownership beyond Vexora pending final confirmation. Tags unauditioned; no audio generated. See DIALOGUE_FLOW.md.

## Primary script
| ID | Speaker | Dialogue / subtitle | ElevenLabs generation text | Delivery | Trigger | Priority | V1 production |
|---|---|---|---|---|---|---|---|
| VEX-266 | Zulu | This must be the salvage basin. | `[curious] This must be the salvage basin.` | curious | Basin arrival | Optional / contextual | Selected |
| VEX-267 | Zulu | That's a lot of broken machinery. | `[amazed] That's a lot of broken machinery.` | amazed | Basin arrival | Optional / contextual | Selected |
| VEX-268 | Zulu | Somewhere in all that is something that'll make my ship fly. | `[hopeful] Somewhere in all that is something that'll make my ship fly.` | hopeful | Basin arrival | Optional / contextual | Selected |
| VEX-269 | Zulu | Should be easy enough. Right? | `[uncertain] Should be easy enough. Right?` | uncertain | Basin arrival | Optional / contextual | Selected |
| VEX-270 | Rust | Hold it. Where do you think you're going? | `[stern] Hold it. Where do you think you're going?` | stern | Rust encounter | Optional / contextual | Deferred |
| VEX-271 | Zulu | Into the crater? | `[awkward] Into the crater?` | awkward | Rust encounter | Optional / contextual | Deferred |
| VEX-272 | Rust | I can see that. What for? | `[dryly] I can see that. What for?` | dryly | Rust encounter | Optional / contextual | Deferred |
| VEX-273 | Zulu | I'm looking for a propulsion coupler. Rivet sent me. | `[friendly] I'm looking for a propulsion coupler. Rivet sent me.` | friendly | Rust encounter | Optional / contextual | Selected |
| VEX-274 | Rust | Rivet again. | `[sighing] Rivet again.` | sighing | Rust encounter | Optional / contextual | Selected |
| VEX-275 | Zulu | Is that a bad thing? | `[uncertain] Is that a bad thing?` | uncertain | Rust encounter | Optional / contextual | Selected |
| VEX-276 | Rust | Depends what he wants me to lift. | `[deadpan] Depends what he wants me to lift.` | deadpan | Rust encounter | Optional / contextual | Selected |
| VEX-277 | Zulu | It's for my spacecraft. I crashed nearby. | `[explaining] It's for my spacecraft. I crashed nearby.` | explaining | Rust encounter | Optional / contextual | Selected |
| VEX-278 | Rust | Ah. You're the one who fell out of the sky. | `[recognizing] Ah. You're the one who fell out of the sky.` | recognizing | Rust encounter | Optional / contextual | Selected |
| VEX-279 | Zulu | Apparently that's what I'm famous for now. | `[wryly] Apparently that's what I'm famous for now.` | wryly | Rust encounter | Optional / contextual | Selected |
| VEX-280 | Rust | There's an old wreck down in the basin. Might have what you need. | `[practical] There's an old wreck down in the basin. Might have what you need.` | practical | Rust encounter | Optional / contextual | Selected |
| VEX-281 | Zulu | Great! I'll go take a look. | `[eager] Great! I'll go take a look.` | eager | Rust encounter | Optional / contextual | Deferred |
| VEX-282 | Rust | Not so fast. | `[cautioning] Not so fast.` | cautioning | Rust encounter | Optional / contextual | Deferred |
| VEX-283 | Zulu | There's always something else, isn't there? | `[dryly] There's always something else, isn't there?` | dryly | Rust encounter | Optional / contextual | Deferred |
| VEX-284 | Rust | There's a Scrapper living down there. | `[serious] There's a Scrapper living down there.` | serious | Creature warning | Optional / contextual | Selected |
| VEX-285 | Zulu | A what? | `[confused] A what?` | confused | Creature warning | Optional / contextual | Selected |
| VEX-286 | Rust | Little creature. Hard shell. Bad temper. | `[matter-of-fact] Little creature. Hard shell. Bad temper.` | matter-of-fact | Creature warning | Optional / contextual | Selected |
| VEX-287 | Zulu | Sounds charming. | `[sarcastic] Sounds charming.` | sarcastic | Creature warning | Optional / contextual | Selected |
| VEX-288 | Rust | Gets territorial if you get too close. | `[cautioning] Gets territorial if you get too close.` | cautioning | Creature warning | Optional / contextual | Selected |
| VEX-289 | Rust | You can take the longer path around the rocks if you want to avoid it. | `[instructive] You can take the longer path around the rocks if you want to avoid it.` | instructive | Creature warning | Optional / contextual | Selected |
| VEX-290 | Zulu | That sounds considerably more sensible. | `[thoughtful] That sounds considerably more sensible.` | thoughtful | Creature warning | Optional / contextual | Deferred |
| VEX-291 | Rust | Good. I'd rather not have to pull you out of the crater as well. | `[deadpan] Good. I'd rather not have to pull you out of the crater as well.` | deadpan | Creature warning | Optional / contextual | Deferred |
| VEX-292 | Zulu | I'll try not to add to your workload. | `[amused] I'll try not to add to your workload.` | amused | Creature warning | Optional / contextual | Deferred |
| VEX-293 | Rust | Here. Take this with you. | `[practical] Here. Take this with you.` | practical | Optional tool | Optional / contextual | Selected |
| VEX-294 | Zulu | What is it? | `[curious] What is it?` | curious | Optional tool | Optional / contextual | Selected |
| VEX-295 | Rust | Engineering pulse tool. Useful for moving small bits of scrap. | `[explaining] Engineering pulse tool. Useful for moving small bits of scrap.` | explaining | Optional tool | Optional / contextual | Selected |
| VEX-296 | Rust | Might also persuade a Scrapper to leave you alone. | `[cautioning] Might also persuade a Scrapper to leave you alone.` | cautioning | Optional tool | Optional / contextual | Selected |
| VEX-297 | Zulu | Persuade? | `[uncertain] Persuade?` | uncertain | Optional tool | Optional / contextual | Selected |
| VEX-298 | Rust | Give it a pulse if it gets too close. | `[instructive] Give it a pulse if it gets too close.` | instructive | Optional tool | Optional / contextual | Selected |
| VEX-299 | Rust | But leave it alone if it leaves you alone. | `[firm] But leave it alone if it leaves you alone.` | firm | Optional tool | Optional / contextual | Selected |
| VEX-300 | Zulu | Fair enough. Thanks. | `[sincerely] Fair enough. Thanks.` | sincerely | Optional tool | Optional / contextual | Selected |
| VEX-301 | Zulu | Oh! So that's a Scrapper. | `[curious] Oh! So that's a Scrapper.` | curious | Creature event | Optional / contextual | Selected |
| VEX-302 | Zulu | Doesn't look particularly unfriendly. | `[thoughtful] Doesn't look particularly unfriendly.` | thoughtful | Creature event | Optional / contextual | Selected |
| VEX-303 | Zulu | Okay. I think it noticed me. | `[nervous] Okay. I think it noticed me.` | nervous | Creature event | Optional / contextual | Selected |
| VEX-304 | Zulu | Easy! I'm not here to cause trouble! | `[alarmed] Easy! I'm not here to cause trouble!` | alarmed | Creature event | Optional / contextual | Selected |
| VEX-305 | Zulu | Whoa! | `[startled] Whoa!` | startled | Creature event | Optional / contextual | Selected |
| VEX-306 | Zulu | Ow! Okay, that hurt. | `[in pain] Ow! Okay, that hurt.` | in pain | Creature event | Optional / contextual | Selected |
| VEX-307 | Zulu | Sorry about that! | `[apologetic] Sorry about that!` | apologetic | Creature event | Optional / contextual | Selected |
| VEX-308 | Zulu | Right. Let's leave each other alone. | `[relieved] Right. Let's leave each other alone.` | relieved | Creature event | Optional / contextual | Selected |
| VEX-309 | Zulu | See? No need to make enemies. | `[pleased] See? No need to make enemies.` | pleased | Creature event | Optional / contextual | Selected |
| VEX-310 | Zulu | I'm going to give you a little more space. | `[cautious] I'm going to give you a little more space.` | cautious | Creature event | Optional / contextual | Selected |
| VEX-311 | Zulu | Another spacecraft? | `[surprised] Another spacecraft?` | surprised | Wreck inspection | Optional / contextual | Selected |
| VEX-312 | Zulu | Looks like I'm not the first one to have a bad landing here. | `[wryly] Looks like I'm not the first one to have a bad landing here.` | wryly | Wreck inspection | Optional / contextual | Selected |
| VEX-313 | Zulu | Is that the coupler? | `[curious] Is that the coupler?` | curious | Wreck inspection | Optional / contextual | Selected |
| VEX-314 | Zulu | Looks like it's trapped underneath all this. | `[concerned] Looks like it's trapped underneath all this.` | concerned | Wreck inspection | Optional / contextual | Selected |
| VEX-315 | Zulu | I don't think I'm lifting that by myself. | `[dryly] I don't think I'm lifting that by myself.` | dryly | Wreck inspection | Optional / contextual | Selected |
| VEX-316 | Rust | There's an old salvage crane near the wreck. | `[informative] There's an old salvage crane near the wreck.` | informative | Crane guidance | Optional / contextual | Selected |
| VEX-317 | Rust | Still works, most of the time. | `[casually] Still works, most of the time.` | casually | Crane guidance | Optional / contextual | Selected |
| VEX-318 | Zulu | Most of the time? | `[uncertain] Most of the time?` | uncertain | Crane guidance | Optional / contextual | Selected |
| VEX-319 | Rust | Line up the hook, lower it onto the component, and lift it clear. | `[instructive] Line up the hook, lower it onto the component, and lift it clear.` | instructive | Crane guidance | Optional / contextual | Selected |
| VEX-320 | Rust | Move it over to the unloading platform before releasing it. | `[instructive] Move it over to the unloading platform before releasing it.` | instructive | Crane guidance | Optional / contextual | Selected |
| VEX-321 | Zulu | Okay. I think I can manage that. | `[determined] Okay. I think I can manage that.` | determined | Crane guidance | Optional / contextual | Selected |
| VEX-322 | Rust | Try not to drop anything important. | `[dryly] Try not to drop anything important.` | dryly | Crane guidance | Optional / contextual | Deferred |
| VEX-323 | Zulu | Very encouraging. | `[sarcastic] Very encouraging.` | sarcastic | Crane guidance | Optional / contextual | Deferred |
| VEX-324 | Zulu | Let's see if this thing still works. | `[curious] Let's see if this thing still works.` | curious | Crane event | Optional / contextual | Selected |
| VEX-325 | Zulu | Oh! It does! | `[surprised] Oh! It does!` | surprised | Crane event | Optional / contextual | Selected |
| VEX-326 | Zulu | A little closer... | `[focused] A little closer...` | focused | Crane event | Optional / contextual | Deferred |
| VEX-327 | Zulu | Got it! | `[pleased] Got it!` | pleased | Crane event | Optional / contextual | Selected |
| VEX-328 | Zulu | Easy. Easy... | `[focused] Easy. Easy...` | focused | Crane event | Optional / contextual | Selected |
| VEX-329 | Zulu | Ha! Not too bad for a first attempt. | `[excited] Ha! Not too bad for a first attempt.` | excited | Crane event | Optional / contextual | Selected |
| VEX-330 | Zulu | One propulsion coupler. Rivet's going to love this. | `[pleased] One propulsion coupler. Rivet's going to love this.` | pleased | Crane event | Optional / contextual | Selected |
| VEX-331 | Zulu | Look what I found! | `[excited] Look what I found!` | excited | Optional return | Optional / contextual | Selected |
| VEX-332 | Rust | And you didn't break my crane. | `[deadpan] And you didn't break my crane.` | deadpan | Optional return | Optional / contextual | Selected |
| VEX-333 | Zulu | Were you expecting me to? | `[amused] Were you expecting me to?` | amused | Optional return | Optional / contextual | Selected |
| VEX-334 | Rust | You'd be surprised. | `[dryly] You'd be surprised.` | dryly | Optional return | Optional / contextual | Selected |
| VEX-335 | Zulu | Thanks for the help, Rust. | `[grateful] Thanks for the help, Rust.` | grateful | Optional return | Optional / contextual | Selected |
| VEX-336 | Rust | Hope it gets that ship of yours flying. | `[warmly] Hope it gets that ship of yours flying.` | warmly | Optional return | Optional / contextual | Selected |
| VEX-337 | Zulu | Me too. | `[hopeful] Me too.` | hopeful | Optional return | Optional / contextual | Selected |
| VEX-338 | Zulu | Special delivery! | `[cheerful] Special delivery!` | cheerful | Installation | Essential | Selected |
| VEX-339 | Rivet | Let's see what you've brought me this time. | `[curious] Let's see what you've brought me this time.` | curious | Installation | Essential | Selected |
| VEX-340 | Zulu | One slightly used propulsion coupler. | `[playful] One slightly used propulsion coupler.` | playful | Installation | Essential | Selected |
| VEX-341 | Computer | Scanning replacement component. | `[analytical] Scanning replacement component.` | analytical | Installation | Essential | Selected |
| VEX-342 | Computer | Component dimensions and connections are compatible. | `[precise] Component dimensions and connections are compatible.` | precise | Installation | Essential | Selected |
| VEX-343 | Rivet | Excellent. That'll do nicely. | `[pleased] Excellent. That'll do nicely.` | pleased | Installation | Essential | Selected |
| VEX-344 | Zulu | Finally, something that just works. | `[relieved] Finally, something that just works.` | relieved | Installation | Essential | Selected |
| VEX-345 | Rivet | Don't celebrate until it's installed. | `[practical] Don't celebrate until it's installed.` | practical | Installation | Essential | Deferred |
| VEX-346 | Zulu | Right. I forgot who I was talking to. | `[amused] Right. I forgot who I was talking to.` | amused | Installation | Essential | Deferred |
| VEX-347 | Computer | Propulsion system responding. | `[matter-of-fact] Propulsion system responding.` | matter-of-fact | Installation | Essential | Selected |
| VEX-348 | Computer | Thrust assembly operational. | `[calmly] Thrust assembly operational.` | calmly | Installation | Essential | Selected |
| VEX-349 | Zulu | That's a beautiful sound. | `[delighted] That's a beautiful sound.` | delighted | Installation | Essential | Selected |
| VEX-350 | Rivet | Getting closer now, aren't we? | `[warmly] Getting closer now, aren't we?` | warmly | Installation | Essential | Selected |
| VEX-351 | Zulu | We actually are. | `[hopeful] We actually are.` | hopeful | Installation | Essential | Selected |
| VEX-352 | Zulu | So, can we fly now? | `[hopeful] So, can we fly now?` | hopeful | Calibration briefing | Essential | Selected |
| VEX-353 | Computer | Negative. Flight orientation remains uncalibrated. | `[matter-of-fact] Negative. Flight orientation remains uncalibrated.` | matter-of-fact | Calibration briefing | Essential | Selected |
| VEX-354 | Zulu | Of course it does. | `[dryly] Of course it does.` | dryly | Calibration briefing | Essential | Selected |
| VEX-355 | Rivet | There's an old communication antenna up on the ridge. | `[informative] There's an old communication antenna up on the ridge.` | informative | Calibration briefing | Essential | Selected |
| VEX-356 | Rivet | We might be able to use its signal as a reference. | `[practical] We might be able to use its signal as a reference.` | practical | Calibration briefing | Essential | Selected |
| VEX-357 | Computer | A stable external reference signal would enable orientation calibration. | `[precise] A stable external reference signal would enable orientation calibration.` | precise | Calibration briefing | Essential | Selected |
| VEX-358 | Zulu | So I need to get that antenna working? | `[curious] So I need to get that antenna working?` | curious | Calibration briefing | Essential | Selected |
| VEX-359 | Rivet | That's the idea. | `[matter-of-fact] That's the idea.` | matter-of-fact | Calibration briefing | Essential | Selected |
| VEX-360 | Zulu | All right. One last thing. | `[determined] All right. One last thing.` | determined | Calibration briefing | Essential | Selected |
| VEX-361 | Computer | One last currently identified thing. | `[matter-of-fact] One last currently identified thing.` | matter-of-fact | Calibration briefing | Essential | Selected |
| VEX-362 | Zulu | You really know how to ruin a moment. | `[amused] You really know how to ruin a moment.` | amused | Calibration briefing | Essential | Selected |

## Alternate and conditional bank
| ID | Speaker | Dialogue / subtitle | ElevenLabs generation text | Delivery | Trigger | Priority | V1 production |
|---|---|---|---|---|---|---|---|
| VEX-ALT-187 | Zulu | Ah! | `[startled] Ah!` | startled | Startle | Conditional / optional | Selected |
| VEX-ALT-188 | Zulu | Ow! | `[in pain] Ow!` | in pain | Damage | Conditional / optional | Selected |
| VEX-ALT-189 | Zulu | Hup! | `[effort grunt] Hup!` | effort grunt | Effort | Conditional / optional | Selected |
| VEX-ALT-190 | Zulu | Phew. | `[relieved] Phew.` | relieved | Escape | Conditional / optional | Selected |
| VEX-ALT-191 | Zulu | Watch out! | `[alarm] Watch out!` | alarm | Danger | Conditional / optional | Selected |
| VEX-ALT-192 | Zulu | Okay, okay! | `[nervous] Okay, okay!` | nervous | Danger | Conditional / optional | Selected |
| VEX-ALT-193 | Zulu | Hello, little fellow. | `[curious] Hello, little fellow.` | curious | Unknown creature peaceful | Conditional / optional | Selected |
| VEX-ALT-194 | Zulu | What kind of creature are you? | `[curious] What kind of creature are you?` | curious | Unknown creature | Conditional / optional | Selected |
| VEX-ALT-195 | Zulu | Something tells me you don't want company. | `[cautious] Something tells me you don't want company.` | cautious | Unknown creature alert | Conditional / optional | Selected |
| VEX-ALT-196 | Zulu | All right. I'll keep my distance. | `[reassuring] All right. I'll keep my distance.` | reassuring | Unknown creature retreat | Conditional / optional | Selected |
| VEX-ALT-197 | Zulu | I need to get the hook directly above it. | `[focused] I need to get the hook directly above it.` | focused | Incorrect alignment | Conditional / optional | Selected |
| VEX-ALT-198 | Zulu | A little lower. | `[focused] A little lower.` | focused | Hook too high | Conditional / optional | Selected |
| VEX-ALT-199 | Zulu | That's probably low enough. | `[cautious] That's probably low enough.` | cautious | Hook too low | Conditional / optional | Selected |
| VEX-ALT-200 | Zulu | Better lift it clear of the wreckage first. | `[thoughtful] Better lift it clear of the wreckage first.` | thoughtful | Blocked horizontal movement | Conditional / optional | Selected |
| VEX-ALT-201 | Zulu | The unloading platform is over there. | `[observant] The unloading platform is over there.` | observant | Incorrect delivery position | Conditional / optional | Selected |
| VEX-ALT-202 | Zulu | Right. Let's try that again. | `[determined] Right. Let's try that again.` | determined | Failed attempt | Conditional / optional | Selected |
| VEX-ALT-203 | Zulu | Slow and steady. | `[focused] Slow and steady.` | focused | Careful movement | Conditional / optional | Selected |
| VEX-ALT-204 | Zulu | Maybe I should become a crane operator. | `[amused] Maybe I should become a crane operator.` | amused | Independent solution | Conditional / optional | Selected |
| VEX-ALT-205 | Rust | Name's Rust. I look after this place. | `[casually] Name's Rust. I look after this place.` | casually | Introduction | Conditional / optional | Selected |
| VEX-ALT-206 | Zulu | Nice to meet you. I'm Zulu. | `[friendly] Nice to meet you. I'm Zulu.` | friendly | Introduction | Conditional / optional | Selected |
| VEX-ALT-207 | Rust | Had any trouble with the Scrapper? | `[curious] Had any trouble with the Scrapper?` | curious | Creature encounter disclosed | Conditional / optional | Selected |
| VEX-ALT-208 | Zulu | We had a little disagreement. | `[wryly] We had a little disagreement.` | wryly | Defensive encounter | Conditional / optional | Selected |
| VEX-ALT-209 | Rust | As long as you're both still walking. | `[dryly] As long as you're both still walking.` | dryly | Creature retreated | Conditional / optional | Selected |
| VEX-ALT-210 | Zulu | I took the long way around. | `[matter-of-fact] I took the long way around.` | matter-of-fact | Peaceful bypass | Conditional / optional | Selected |
| VEX-ALT-211 | Rust | Sensible choice. | `[approving] Sensible choice.` | approving | Peaceful bypass | Conditional / optional | Selected |
| VEX-ALT-212 | Zulu | It's actually quite an interesting little creature. | `[thoughtful] It's actually quite an interesting little creature.` | thoughtful | Peaceful observation | Conditional / optional | Selected |
| VEX-ALT-213 | Rust | They're not so bad when you understand them. | `[warmly] They're not so bad when you understand them.` | warmly | Response | Conditional / optional | Selected |
| VEX-ALT-214 | Rust | Just exploring, are you? Mind your step down there. | `[cautioning] Just exploring, are you? Mind your step down there.` | cautioning | Early meeting | Conditional / optional | Selected |
| VEX-ALT-215 | Zulu | There's certainly a lot to look at. | `[curious] There's certainly a lot to look at.` | curious | Early meeting | Conditional / optional | Selected |
| VEX-ALT-216 | Rust | You're back. Looking for something specific this time? | `[curious] You're back. Looking for something specific this time?` | curious | Return after quest | Conditional / optional | Selected |
| VEX-ALT-217 | Zulu | Actually, yes. I need a propulsion coupler. | `[friendly] Actually, yes. I need a propulsion coupler.` | friendly | Return after quest | Conditional / optional | Selected |
| VEX-ALT-218 | Zulu | I wonder if this crane still works. | `[curious] I wonder if this crane still works.` | curious | Early inspection | Conditional / optional | Selected |
| VEX-ALT-219 | Zulu | Probably shouldn't start moving things without a reason. | `[thoughtful] Probably shouldn't start moving things without a reason.` | thoughtful | Inactive crane | Conditional / optional | Selected |
| VEX-ALT-220 | Zulu | I think I've already seen that antenna. | `[curious] I think I've already seen that antenna.` | curious | Antenna previously seen | Conditional / optional | Selected |
| VEX-ALT-221 | Rivet | Good. Saves you some searching. | `[approving] Good. Saves you some searching.` | approving | Response | Conditional / optional | Selected |
| VEX-ALT-222 | Zulu | The coupler's still out there somewhere. | `[thoughtful] The coupler's still out there somewhere.` | thoughtful | Coupler missing | Conditional / optional | Selected |
| VEX-ALT-223 | Rivet | Check the old spacecraft wreck in the basin. | `[helpfully] Check the old spacecraft wreck in the basin.` | helpfully | Coupler missing | Conditional / optional | Selected |
| VEX-ALT-224 | Computer | Replacement propulsion component still required. | `[matter-of-fact] Replacement propulsion component still required.` | matter-of-fact | Coupler missing | Conditional / optional | Selected |
| VEX-ALT-225 | Zulu | Yes, yes. I'm working on it. | `[dryly] Yes, yes. I'm working on it.` | dryly | Response | Conditional / optional | Selected |

Crane: align hook, lower, attach, raise clear, move to platform, lower and release. Reset/hints, no permanent failure or component damage. VEX-329 assumes first attempt; use only if true, otherwise generic success reaction or silence. VEX-312 requires known crash; wreck origin is speculation, not canon. Return coupler to Rivet; computer verifies compatibility, propulsion restored after installation/test. Final objective is ridge antenna calibration, not another component collection.
