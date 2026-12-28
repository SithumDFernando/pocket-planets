# Scene 07 — Restoring Power

Approved 27 December 2026. Grit, retired industrial worker, optional helper. Factory once built machinery for settlements; mine output and orders declined. History optional. Independent circuit solution permitted after diagnosis. Computer fully awakens only after converter installation; original destination and flight records unavailable. No early mission revelation. Tags unauditioned. See DIALOGUE_FLOW.md.

## Primary script
| ID | Speaker | Dialogue / subtitle | ElevenLabs generation text | Delivery | Trigger | Priority | V1 production |
|---|---|---|---|---|---|---|---|
| VEX-178 | Zulu | This must be the factory Rivet mentioned. | `[curious] This must be the factory Rivet mentioned.` | curious | Industrial arrival | Optional / contextual | Selected |
| VEX-179 | Zulu | Looks like nobody's made anything here for quite a while. | `[observant] Looks like nobody's made anything here for quite a while.` | observant | Industrial arrival | Optional / contextual | Selected |
| VEX-180 | Zulu | Hopefully there's still something worth salvaging. | `[hopeful] Hopefully there's still something worth salvaging.` | hopeful | Industrial arrival | Optional / contextual | Selected |
| VEX-181 | Grit | Careful where you step, youngster. | `[cautioning] Careful where you step, youngster.` | cautioning | Grit encounter | Optional / contextual | Deferred |
| VEX-182 | Zulu | Oh! Hello there. | `[surprised] Oh! Hello there.` | surprised | Grit encounter | Optional / contextual | Deferred |
| VEX-183 | Grit | Don't get many visitors around here anymore. | `[thoughtful] Don't get many visitors around here anymore.` | thoughtful | Grit encounter | Optional / contextual | Deferred |
| VEX-184 | Zulu | Rivet sent me. I'm looking for a power converter. | `[friendly] Rivet sent me. I'm looking for a power converter.` | friendly | Grit encounter | Optional / contextual | Selected |
| VEX-185 | Grit | Rivet, eh? What's he trying to bring back to life this time? | `[amused] Rivet, eh? What's he trying to bring back to life this time?` | amused | Grit encounter | Optional / contextual | Selected |
| VEX-186 | Zulu | My spacecraft, hopefully. | `[hopeful] My spacecraft, hopefully.` | hopeful | Grit encounter | Optional / contextual | Selected |
| VEX-187 | Grit | A spacecraft? Now that's something different. | `[intrigued] A spacecraft? Now that's something different.` | intrigued | Grit encounter | Optional / contextual | Selected |
| VEX-188 | Grit | What happened to the original converter? | `[curious] What happened to the original converter?` | curious | Grit encounter | Optional / contextual | Deferred |
| VEX-189 | Zulu | Apparently, it's completely burnt out. | `[disappointed] Apparently, it's completely burnt out.` | disappointed | Grit encounter | Optional / contextual | Selected |
| VEX-190 | Grit | Hmm. The old generator might have something compatible. | `[thoughtful] Hmm. The old generator might have something compatible.` | thoughtful | Grit encounter | Optional / contextual | Selected |
| VEX-191 | Zulu | That's what I was hoping to hear. | `[relieved] That's what I was hoping to hear.` | relieved | Grit encounter | Optional / contextual | Selected |
| VEX-192 | Grit | I'm Grit, by the way. Used to work here. | `[warmly] I'm Grit, by the way. Used to work here.` | warmly | Grit encounter | Optional / contextual | Selected |
| VEX-193 | Zulu | Nice to meet you. I'm Zulu. | `[friendly] Nice to meet you. I'm Zulu.` | friendly | Grit encounter | Optional / contextual | Selected |
| VEX-194 | Zulu | What did this place used to do? | `[curious] What did this place used to do?` | curious | Optional history | Optional / contextual | Selected |
| VEX-195 | Grit | We built machinery for the settlements. Generators, engines, mining equipment. | `[reflective] We built machinery for the settlements. Generators, engines, mining equipment.` | reflective | Optional history | Optional / contextual | Selected |
| VEX-196 | Grit | There was a time when you could hear this factory from the village. | `[nostalgic] There was a time when you could hear this factory from the village.` | nostalgic | Optional history | Optional / contextual | Selected |
| VEX-197 | Zulu | What happened? | `[curious] What happened?` | curious | Optional history | Optional / contextual | Deferred |
| VEX-198 | Grit | The mines produced less. The orders stopped coming. Eventually, the machines went quiet. | `[nostalgic] The mines produced less. The orders stopped coming. Eventually, the machines went quiet.` | nostalgic | Optional history | Optional / contextual | Deferred |
| VEX-199 | Grit | Most workers found something else to do. | `[thoughtful] Most workers found something else to do.` | thoughtful | Optional history | Optional / contextual | Deferred |
| VEX-200 | Zulu | But you still come here? | `[curious] But you still come here?` | curious | Optional history | Optional / contextual | Selected |
| VEX-201 | Grit | Spent most of my life in this place. Hard to forget it. | `[quietly] Spent most of my life in this place. [sighs] Hard to forget it.` | quietly | Optional history | Optional / contextual | Selected |
| VEX-202 | Zulu | I think I understand. | `[gently] I think I understand.` | gently | Optional history | Optional / contextual | Selected |
| VEX-203 | Grit | Anyway, old doesn't mean useless. Remember that. | `[warmly] Anyway, old doesn't mean useless. Remember that.` | warmly | Optional history | Optional / contextual | Selected |
| VEX-204 | Grit | See that generator over there? | `[instructive] See that generator over there?` | instructive | Generator guidance | Optional / contextual | Selected |
| VEX-205 | Grit | The converter is inside its service compartment. | `[explaining] The converter is inside its service compartment.` | explaining | Generator guidance | Optional / contextual | Selected |
| VEX-206 | Zulu | So I just open it and take it out? | `[curious] So I just open it and take it out?` | curious | Generator guidance | Optional / contextual | Selected |
| VEX-207 | Grit | If only it were that simple. | `[amused] If only it were that simple.` | amused | Generator guidance | Optional / contextual | Selected |
| VEX-208 | Grit | The extraction mechanism needs power. | `[practical] The extraction mechanism needs power.` | practical | Generator guidance | Optional / contextual | Selected |
| VEX-209 | Grit | Its circuit hasn't been connected properly in years. | `[thoughtful] Its circuit hasn't been connected properly in years.` | thoughtful | Generator guidance | Optional / contextual | Selected |
| VEX-210 | Zulu | Let me guess. I need to fix that first. | `[wryly] Let me guess. I need to fix that first.` | wryly | Generator guidance | Optional / contextual | Selected |
| VEX-211 | Grit | You're catching on quickly. | `[approving] You're catching on quickly.` | approving | Generator guidance | Optional / contextual | Selected |
| VEX-212 | Grit | Use the control panel. Connect the power source to the extraction mechanism. | `[instructive] Use the control panel. Connect the power source to the extraction mechanism.` | instructive | Generator guidance | Optional / contextual | Selected |
| VEX-213 | Grit | Once the connection is complete, the compartment should unlock. | `[reassuring] Once the connection is complete, the compartment should unlock.` | reassuring | Generator guidance | Optional / contextual | Selected |
| VEX-214 | Zulu | All right. Let's wake this thing up. | `[determined] All right. Let's wake this thing up.` | determined | Generator guidance | Optional / contextual | Selected |
| VEX-215 | Zulu | Okay. Power goes in there and needs to come out over here. | `[thoughtful] Okay. Power goes in there and needs to come out over here.` | thoughtful | Puzzle event | Optional / contextual | Selected |
| VEX-216 | Zulu | So these pieces can rotate. | `[curious] So these pieces can rotate.` | curious | Puzzle event | Optional / contextual | Selected |
| VEX-217 | Zulu | That looks promising. | `[hopeful] That looks promising.` | hopeful | Puzzle event | Optional / contextual | Deferred |
| VEX-218 | Zulu | Ha! It actually works! | `[excited] Ha! It actually works!` | excited | Puzzle event | Optional / contextual | Selected |
| VEX-219 | Zulu | And there's our converter. | `[pleased] And there's our converter.` | pleased | Puzzle event | Optional / contextual | Selected |
| VEX-220 | Zulu | One power converter, ready for a new home. | `[pleased] One power converter, ready for a new home.` | pleased | Puzzle event | Optional / contextual | Selected |
| VEX-221 | Zulu | Got it! The converter's out. | `[excited] Got it! The converter's out.` | excited | Optional return to Grit | Optional / contextual | Selected |
| VEX-222 | Grit | Well done, youngster. | `[proud] Well done, youngster.` | proud | Optional return to Grit | Optional / contextual | Selected |
| VEX-223 | Grit | Nice to see some of this old equipment being useful again. | `[nostalgic] Nice to see some of this old equipment being useful again.` | nostalgic | Optional return to Grit | Optional / contextual | Selected |
| VEX-224 | Zulu | Thanks for showing me how it works. | `[grateful] Thanks for showing me how it works.` | grateful | Optional return to Grit | Optional / contextual | Selected |
| VEX-225 | Grit | Knowledge is no good if nobody passes it on. | `[thoughtful] Knowledge is no good if nobody passes it on.` | thoughtful | Optional return to Grit | Optional / contextual | Selected |
| VEX-226 | Grit | Now go see what Rivet can do with it. | `[warmly] Now go see what Rivet can do with it.` | warmly | Optional return to Grit | Optional / contextual | Selected |
| VEX-227 | Zulu | I will. See you around, Grit. | `[friendly] I will. See you around, Grit.` | friendly | Optional return to Grit | Optional / contextual | Selected |
| VEX-228 | Zulu | Rivet! I've got something for you. | `[excited] Rivet! I've got something for you.` | excited | Installation | Essential | Selected |
| VEX-229 | Rivet | Let's have a look. | `[focused] Let's have a look.` | focused | Installation | Essential | Selected |
| VEX-230 | Rivet | Hmm. Older design, but the connections look compatible. | `[thoughtful] Hmm. Older design, but the connections look compatible.` | thoughtful | Installation | Essential | Selected |
| VEX-231 | Zulu | Does that mean it'll work? | `[hopeful] Does that mean it'll work?` | hopeful | Installation | Essential | Selected |
| VEX-232 | Rivet | Only one way to find out. | `[confident] Only one way to find out.` | confident | Installation | Essential | Selected |
| VEX-233 | Zulu | Why do you keep saying things like that? | `[nervous humor] Why do you keep saying things like that?` | nervous humor | Installation | Essential | Deferred |
| VEX-234 | Rivet | Because they're usually true. | `[deadpan] Because they're usually true.` | deadpan | Installation | Essential | Deferred |
| VEX-235 | Rivet | All right. Try starting it now. | `[focused] All right. Try starting it now.` | focused | Installation | Essential | Selected |
| VEX-236 | Zulu | Come on, little ship. | `[softly] Come on, little ship.` | softly | Installation | Essential | Selected |
| VEX-237 | Computer | Initializing onboard systems. | `[matter-of-fact] Initializing onboard systems.` | matter-of-fact | Installation | Essential | Selected |
| VEX-238 | Computer | Primary power restored. | `[calmly] Primary power restored.` | calmly | Installation | Essential | Selected |
| VEX-239 | Zulu | Yes! | `[excited] Yes!` | excited | Installation | Essential | Selected |
| VEX-240 | Rivet | Well, there's some good news. | `[pleased] Well, there's some good news.` | pleased | Installation | Essential | Selected |
| VEX-241 | Computer | Greetings, Zulu. | `[calmly] Greetings, Zulu.` | calmly | Computer awakening | Essential | Selected |
| VEX-242 | Zulu | You're alive! | `[delighted] You're alive!` | delighted | Computer awakening | Essential | Selected |
| VEX-243 | Computer | I was never technically alive. | `[matter-of-fact] I was never technically alive.` | matter-of-fact | Computer awakening | Essential | Selected |
| VEX-244 | Zulu | You know what I mean. | `[amused] You know what I mean.` | amused | Computer awakening | Essential | Selected |
| VEX-245 | Computer | I have detected significant damage to the spacecraft. | `[analytical] I have detected significant damage to the spacecraft.` | analytical | Computer awakening | Essential | Selected |
| VEX-246 | Zulu | Really? I hadn't noticed. | `[sarcastic] Really? I hadn't noticed.` | sarcastic | Computer awakening | Essential | Selected |
| VEX-247 | Computer | Your response suggests that you have, in fact, noticed. | `[matter-of-fact] Your response suggests that you have, in fact, noticed.` | matter-of-fact | Computer awakening | Essential | Selected |
| VEX-248 | Rivet | Is it always like this? | `[amused] Is it always like this?` | amused | Computer awakening | Essential | Deferred |
| VEX-249 | Zulu | Apparently. | `[playful] Apparently.` | playful | Computer awakening | Essential | Deferred |
| VEX-250 | Zulu | Can you tell me what happened? | `[seriously] Can you tell me what happened?` | seriously | Computer awakening | Essential | Selected |
| VEX-251 | Computer | Flight records are inaccessible. Several onboard data systems have been corrupted. | `[analytical] Flight records are inaccessible. Several onboard data systems have been corrupted.` | analytical | Computer awakening | Essential | Selected |
| VEX-252 | Zulu | What about where we were going? | `[hopeful] What about where we were going?` | hopeful | Computer awakening | Essential | Selected |
| VEX-253 | Computer | Original destination unavailable. | `[calmly] Original destination unavailable.` | calmly | Computer awakening | Essential | Selected |
| VEX-254 | Zulu | Of course it is. | `[disappointed] Of course it is.` | disappointed | Computer awakening | Essential | Selected |
| VEX-255 | Rivet | Easy, kid. We've only just got it talking. | `[reassuring] Easy, kid. We've only just got it talking.` | reassuring | Computer awakening | Essential | Selected |
| VEX-256 | Computer | Would you like me to run a complete hardware diagnostic? | `[helpfully] Would you like me to run a complete hardware diagnostic?` | helpfully | Computer awakening | Essential | Deferred |
| VEX-257 | Zulu | Please. Let's find out what else is broken. | `[determined] Please. Let's find out what else is broken.` | determined | Computer awakening | Essential | Deferred |
| VEX-258 | Computer | Diagnostic complete. Propulsion assembly requires a replacement coupler. | `[analytical] Diagnostic complete. Propulsion assembly requires a replacement coupler.` | analytical | Propulsion briefing | Essential | Selected |
| VEX-259 | Rivet | Thought as much. | `[matter-of-fact] Thought as much.` | matter-of-fact | Propulsion briefing | Essential | Selected |
| VEX-260 | Zulu | Where do we find one of those? | `[curious] Where do we find one of those?` | curious | Propulsion briefing | Essential | Selected |
| VEX-261 | Rivet | There's a salvage basin not too far from here. | `[informative] There's a salvage basin not too far from here.` | informative | Propulsion briefing | Essential | Selected |
| VEX-262 | Rivet | Plenty of old machinery and wreckage. Might find something suitable. | `[practical] Plenty of old machinery and wreckage. Might find something suitable.` | practical | Propulsion briefing | Essential | Selected |
| VEX-263 | Computer | A compatible component will require inspection before installation. | `[precise] A compatible component will require inspection before installation.` | precise | Propulsion briefing | Essential | Selected |
| VEX-264 | Zulu | So, another adventure. | `[playful] So, another adventure.` | playful | Propulsion briefing | Essential | Selected |
| VEX-265 | Rivet | You're getting the hang of this. | `[warmly] You're getting the hang of this.` | warmly | Propulsion briefing | Essential | Selected |

## Alternate and conditional bank
| ID | Speaker | Dialogue / subtitle | ElevenLabs generation text | Delivery | Trigger | Priority | V1 production |
|---|---|---|---|---|---|---|---|
| VEX-ALT-143 | Zulu | Hmm. Somewhere along the line, I've lost the connection. | `[thoughtful] Hmm. Somewhere along the line, I've lost the connection.` | thoughtful | Puzzle stalled | Conditional | Selected |
| VEX-ALT-144 | Zulu | Maybe I should start from the power source. | `[thoughtful] Maybe I should start from the power source.` | thoughtful | Puzzle hint | Conditional | Selected |
| VEX-ALT-145 | Grit | Follow the current from the input. Don't worry about the other end just yet. | `[helpfully] Follow the current from the input. Don't worry about the other end just yet.` | helpfully | Requested hint | Conditional | Selected |
| VEX-ALT-146 | Grit | Make sure each connector meets the next one. | `[instructive] Make sure each connector meets the next one.` | instructive | Requested hint | Conditional | Selected |
| VEX-ALT-147 | Grit | Take your time. Electricity isn't going anywhere until you tell it to. | `[dryly] Take your time. Electricity isn't going anywhere until you tell it to.` | dryly | Requested hint | Conditional | Selected |
| VEX-ALT-148 | Zulu | A little patience. Right. | `[thoughtful] A little patience. Right.` | thoughtful | After hint | Conditional | Selected |
| VEX-ALT-149 | Zulu | That didn't quite work. Let's try something else. | `[determined] That didn't quite work. Let's try something else.` | determined | Puzzle retry | Conditional | Selected |
| VEX-ALT-150 | Grit | Hello, youngster. What brings you out here? | `[warmly] Hello, youngster. What brings you out here?` | warmly | Early encounter | Conditional | Selected |
| VEX-ALT-151 | Zulu | Just exploring. I haven't seen a place quite like this before. | `[curious] Just exploring. I haven't seen a place quite like this before.` | curious | Early encounter | Conditional | Selected |
| VEX-ALT-152 | Grit | Used to be a busy factory. Not much happens here these days. | `[reflective] Used to be a busy factory. Not much happens here these days.` | reflective | Early encounter | Conditional | Selected |
| VEX-ALT-153 | Zulu | It must have been impressive when it was working. | `[thoughtful] It must have been impressive when it was working.` | thoughtful | Early encounter | Conditional | Selected |
| VEX-ALT-154 | Grit | Oh, it certainly was. | `[nostalgic] Oh, it certainly was.` | nostalgic | Early encounter | Conditional | Selected |
| VEX-ALT-155 | Grit | Feel free to look around. Just be careful near the machinery. | `[cautioning] Feel free to look around. Just be careful near the machinery.` | cautioning | Early encounter | Conditional | Selected |
| VEX-ALT-156 | Grit | Back again? Found anything interesting? | `[curious] Back again? Found anything interesting?` | curious | Return with active quest | Conditional | Selected |
| VEX-ALT-157 | Zulu | Actually, I need your help with something. | `[politely] Actually, I need your help with something.` | politely | Return with active quest | Conditional | Selected |
| VEX-ALT-158 | Zulu | Rivet thinks there might be a power converter in your old generator. | `[explaining] Rivet thinks there might be a power converter in your old generator.` | explaining | Return with active quest | Conditional | Selected |
| VEX-ALT-159 | Grit | Now there's a piece of machinery I haven't worked on in a while. | `[nostalgic] Now there's a piece of machinery I haven't worked on in a while.` | nostalgic | Return with active quest | Conditional | Selected |
| VEX-ALT-160 | Zulu | Looks like an old generator. Wonder if it still works. | `[curious] Looks like an old generator. Wonder if it still works.` | curious | Early inspection | Conditional | Selected |
| VEX-ALT-161 | Zulu | I don't know what I'm supposed to do with this yet. | `[thoughtful] I don't know what I'm supposed to do with this yet.` | thoughtful | Inactive panel | Conditional | Selected |
| VEX-ALT-162 | Zulu | This must be the generator Rivet was talking about. | `[curious] This must be the generator Rivet was talking about.` | curious | Return after diagnosis | Conditional | Selected |
| VEX-ALT-163 | Zulu | Looks like I need to connect these circuits. | `[thoughtful] Looks like I need to connect these circuits.` | thoughtful | Independent puzzle | Conditional | Selected |
| VEX-ALT-164 | Zulu | Not bad. Figured that one out myself. | `[pleased] Not bad. Figured that one out myself.` | pleased | Independent solve | Conditional | Selected |
| VEX-ALT-165 | Grit | You got the converter out yourself? | `[surprised] You got the converter out yourself?` | surprised | Recovery disclosed | Conditional | Selected |
| VEX-ALT-166 | Zulu | Took a little figuring out, but yes. | `[pleased] Took a little figuring out, but yes.` | pleased | Response | Conditional | Selected |
| VEX-ALT-167 | Grit | You've got a good head on your shoulders, youngster. | `[warmly] You've got a good head on your shoulders, youngster.` | warmly | Response | Conditional | Selected |
| VEX-ALT-168 | Zulu | Is that the enormous crater full of old machinery? | `[curious] Is that the enormous crater full of old machinery?` | curious | Basin previously seen | Conditional | Selected |
| VEX-ALT-169 | Rivet | That's the one. You've been exploring, haven't you? | `[amused] That's the one. You've been exploring, haven't you?` | amused | Basin previously seen | Conditional | Selected |
| VEX-ALT-170 | Zulu | Couldn't help myself. | `[playful] Couldn't help myself.` | playful | Response | Conditional | Selected |
| VEX-ALT-171 | Rivet | Good. You already know where to look. | `[approving] Good. You already know where to look.` | approving | Response | Conditional | Selected |
| VEX-ALT-172 | Zulu | Imagine this whole place humming with machinery. | `[reflective] Imagine this whole place humming with machinery.` | reflective | History known | Optional | Deferred |
| VEX-ALT-173 | Zulu | I wonder how long that's been sitting there. | `[curious] I wonder how long that's been sitting there.` | curious | Rusted machinery | Optional | Deferred |
| VEX-ALT-174 | Zulu | There's something beautiful about all this old stuff. | `[thoughtful] There's something beautiful about all this old stuff.` | thoughtful | Exploration | Optional | Deferred |
| VEX-ALT-175 | Grit | Machines don't forget how to work. Sometimes they just need a little help. | `[warmly] Machines don't forget how to work. Sometimes they just need a little help.` | warmly | Optional talk | Optional | Deferred |
| VEX-ALT-176 | Grit | They don't build them quite like this anymore. | `[nostalgic] They don't build them quite like this anymore.` | nostalgic | Machinery inspection | Optional | Deferred |
| VEX-ALT-177 | Grit | Curiosity is a useful thing. Never lose it. | `[warmly] Curiosity is a useful thing. Never lose it.` | warmly | Optional talk | Optional | Deferred |
| VEX-ALT-178 | Zulu | One problem solved. Only a few more to go. | `[hopeful] One problem solved. Only a few more to go.` | hopeful | Power restored | Optional | Selected |
| VEX-ALT-179 | Zulu | It's good to hear your voice again. | `[warmly] It's good to hear your voice again.` | warmly | Computer restored | Optional | Selected |
| VEX-ALT-180 | Computer | My audio output is functioning normally. | `[matter-of-fact] My audio output is functioning normally.` | matter-of-fact | Response | Optional | Selected |
| VEX-ALT-181 | Zulu | That's not quite what I meant. | `[amused] That's not quite what I meant.` | amused | Response | Optional | Selected |
| VEX-ALT-182 | Computer | Primary power remains stable. | `[calmly] Primary power remains stable.` | calmly | Repeat diagnostic | Optional | Selected |
| VEX-ALT-183 | Rivet | Looking better already, isn't it? | `[pleased] Looking better already, isn't it?` | pleased | Power restored | Optional | Deferred |
| VEX-ALT-184 | Zulu | We're actually making progress. | `[hopeful] We're actually making progress.` | hopeful | Power restored | Optional | Deferred |
| VEX-ALT-185 | Computer | Please avoid causing additional spacecraft damage. | `[matter-of-fact] Please avoid causing additional spacecraft damage.` | matter-of-fact | Optional interaction | Optional | Deferred |
| VEX-ALT-186 | Zulu | I'll put that on my list of things not to do. | `[dryly] I'll put that on my list of things not to do.` | dryly | Response | Optional | Deferred |

Puzzle: route current from source to extraction mechanism; no time pressure, reset and optional hints. VEX-215–220 event-triggered, not a continuous conversation. New objective after computer briefing: recover propulsion coupler. No audio generated or gameplay implemented by this document.
