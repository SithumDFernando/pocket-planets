# Scene 05 — Meeting Rivet

Approved 27 December 2026. Rivet is practical, slightly grumpy, compassionate, mature and dryly humorous. Bolt is enthusiastic, younger and occasionally chaotic. Six equipment pickups in any order. Rivet relocates to crash site after a skippable journey. See DIALOGUE_FLOW.md for explicit branch conditions. Tags are unauditioned.

## Primary script
| ID | Speaker | Dialogue / subtitle | ElevenLabs generation text | Delivery | Trigger | Priority | V1 production |
|---|---|---|---|---|---|---|---|
| VEX-075 | Zulu | Hello? Are you Rivet? | `[polite] Hello? Are you Rivet?` | polite | Rivet main | Essential | Selected |
| VEX-076 | Rivet | Depends. Who's asking? | `[dryly] Depends. Who's asking?` | dryly | Rivet main | Essential | Selected |
| VEX-077 | Zulu | I'm Zulu. Mira sent me. | `[friendly] I'm Zulu. Mira sent me.` | friendly | Rivet main | Essential | Selected |
| VEX-078 | Rivet | Ah. What's broken? | `[matter-of-fact] Ah. What's broken?` | matter-of-fact | Rivet main | Essential | Deferred |
| VEX-079 | Zulu | My spacecraft. | `[awkwardly] My spacecraft.` | awkwardly | Rivet main | Essential | Selected |
| VEX-080 | Rivet | Your what? | `[surprised] Your what?` | surprised | Rivet main | Essential | Selected |
| VEX-081 | Zulu | Spacecraft. It crashed not far from here. | `[explaining] Spacecraft. It crashed not far from here.` | explaining | Rivet main | Essential | Selected |
| VEX-082 | Rivet | So that was you making all that noise. | `[amused] So that was you making all that noise.` | amused | Rivet main | Essential | Deferred |
| VEX-083 | Zulu | Sorry about that. | `[embarrassed] Sorry about that.` | embarrassed | Rivet main | Essential | Deferred |
| VEX-084 | Rivet | Well, you're still standing. That's something. | `[reassuring] Well, you're still standing. That's something.` | reassuring | Rivet main | Essential | Selected |
| VEX-085 | Zulu | Do you think you can fix it? | `[hopeful] Do you think you can fix it?` | hopeful | Rivet main | Essential | Selected |
| VEX-086 | Rivet | Haven't seen it yet. Can't promise anything. | `[practical] Haven't seen it yet. Can't promise anything.` | practical | Rivet main | Essential | Selected |
| VEX-087 | Rivet | But I've repaired some pretty strange things in my time. | `[confident] But I've repaired some pretty strange things in my time.` | confident | Rivet main | Essential | Deferred |
| VEX-088 | Zulu | That's more promising than anything I've heard today. | `[relieved] That's more promising than anything I've heard today.` | relieved | Rivet main | Essential | Deferred |
| VEX-089 | Rivet | Right then. Let's have a look. | `[decisive] Right then. Let's have a look.` | decisive | Rivet main | Essential | Selected |
| VEX-090 | Rivet | Help me gather my equipment first. | `[instructive] Help me gather my equipment first.` | instructive | Rivet main | Essential | Selected |
| VEX-091 | Zulu | Absolutely. What do you need? | `[eager] Absolutely. What do you need?` | eager | Rivet main | Essential | Selected |
| VEX-092 | Rivet | Toolbox, wrench, screwdriver. Start with those. | `[instructive] Toolbox, wrench, screwdriver. Start with those.` | instructive | Equipment request | Essential | Selected |
| VEX-093 | Rivet | I'll also need the diagnostic scanner, portable battery and cable reel. | `[practical] I'll also need the diagnostic scanner, portable battery and cable reel.` | practical | Equipment request | Essential | Selected |
| VEX-094 | Rivet | Everything should be somewhere around the workshop. | `[casually] Everything should be somewhere around the workshop.` | casually | Equipment request | Essential | Selected |
| VEX-095 | Zulu | Should be? | `[amused] Should be?` | amused | Equipment request | Essential | Deferred |
| VEX-096 | Rivet | It's an organized mess. | `[deadpan] It's an organized mess.` | deadpan | Equipment request | Essential | Selected |
| VEX-097 | Zulu | Right. Organized. | `[playfully] Right. Organized.` | playfully | Equipment request | Essential | Selected |
| VEX-098 | Zulu | One toolbox. Got it. | `[pleased] One toolbox. Got it.` | pleased | Individual pickup | Exploration | Selected |
| VEX-099 | Zulu | There's the wrench. | `[observant] There's the wrench.` | observant | Individual pickup | Exploration | Selected |
| VEX-100 | Zulu | Screwdriver. Check. | `[matter-of-fact] Screwdriver. Check.` | matter-of-fact | Individual pickup | Exploration | Selected |
| VEX-101 | Zulu | This must be the diagnostic scanner. | `[curious] This must be the diagnostic scanner.` | curious | Individual pickup | Exploration | Selected |
| VEX-102 | Zulu | Got the portable battery. | `[pleased] Got the portable battery.` | pleased | Individual pickup | Exploration | Selected |
| VEX-103 | Zulu | And the cable reel. | `[casually] And the cable reel.` | casually | Individual pickup | Exploration | Selected |
| VEX-104 | Zulu | That's everything. Better get back to Rivet. | `[satisfied] That's everything. Better get back to Rivet.` | satisfied | All six collected | Essential | Selected |
| VEX-105 | Bolt | Hey! Need a hand finding something? | `[enthusiastic] Hey! Need a hand finding something?` | enthusiastic | Bolt optional encounter | Optional | Selected |
| VEX-106 | Zulu | I'm looking for some equipment for Rivet. | `[friendly] I'm looking for some equipment for Rivet.` | friendly | Bolt optional encounter | Optional | Selected |
| VEX-107 | Bolt | Oh! I know where everything is! | `[confident] Oh! I know where everything is!` | confident | Bolt optional encounter | Optional | Selected |
| VEX-108 | Bolt | Well... almost everything. | `[hesitant] Well... almost everything.` | hesitant | Bolt optional encounter | Optional | Selected |
| VEX-109 | Zulu | That's reassuring. | `[dryly] That's reassuring.` | dryly | Bolt optional encounter | Optional | Selected |
| VEX-110 | Bolt | I'm Bolt, by the way. Rivet's assistant. | `[proud] I'm Bolt, by the way. Rivet's assistant.` | proud | Bolt optional encounter | Optional | Selected |
| VEX-111 | Zulu | Nice to meet you. I'm Zulu. | `[warmly] Nice to meet you. I'm Zulu.` | warmly | Bolt optional encounter | Optional | Selected |
| VEX-112 | Bolt | Let me know if you get stuck! | `[cheerful] Let me know if you get stuck!` | cheerful | Bolt optional encounter | Optional | Selected |
| VEX-113 | Zulu | I've got everything. | `[pleased] I've got everything.` | pleased | Return with tools | Essential | Selected |
| VEX-114 | Rivet | Everything? That's a first. | `[dryly] Everything? That's a first.` | dryly | Return with tools | Essential | Selected |
| VEX-115 | Rivet | Good work, kid. | `[warmly] Good work, kid.` | warmly | Return with tools | Essential | Selected |
| VEX-116 | Zulu | So... ready to see the damage? | `[nervous] So... ready to see the damage?` | nervous | Return with tools | Essential | Deferred |
| VEX-117 | Rivet | Lead the way. | `[confident] Lead the way.` | confident | Return with tools | Essential | Selected |
| VEX-118 | Rivet | Bolt! Keep an eye on the workshop. | `[calling out] Bolt! Keep an eye on the workshop.` | calling out | Return with tools | Essential | Selected |
| VEX-119 | Bolt | You can count on me! | `[enthusiastic] You can count on me!` | enthusiastic | Return with tools | Essential | Selected |
| VEX-120 | Rivet | And don't take anything apart. | `[stern] And don't take anything apart.` | stern | Return with tools | Essential | Selected |
| VEX-121 | Bolt | No promises! | `[playful] No promises!` | playful | Return with tools | Essential | Selected |
| VEX-122 | Zulu | I like this place already. | `[amused] I like this place already.` | amused | Return with tools | Essential | Deferred |
| VEX-123 | Rivet | So, where are you from? | `[curious] So, where are you from?` | curious | Travel | Essential | Deferred |
| VEX-124 | Zulu | A long way from here, apparently. | `[wryly] A long way from here, apparently.` | wryly | Travel | Essential | Deferred |
| VEX-125 | Rivet | That doesn't narrow it down much. | `[dryly] That doesn't narrow it down much.` | dryly | Travel | Essential | Deferred |
| VEX-126 | Zulu | I remember home. Just not how to get there. | `[reflective] I remember home. Just not how to get there.` | reflective | Travel | Essential | Selected |
| VEX-127 | Rivet | Lost your memory in the crash? | `[concerned] Lost your memory in the crash?` | concerned | Travel | Essential | Selected |
| VEX-128 | Zulu | Some of it. I remember being sent on a mission. | `[thoughtful] Some of it. I remember being sent on a mission.` | thoughtful | Travel | Essential | Selected |
| VEX-129 | Zulu | I just wish I remembered why. | `[quietly] I just wish I remembered why.` | quietly | Travel | Essential | Selected |
| VEX-130 | Rivet | Hmm. One problem at a time. | `[reassuring] Hmm. One problem at a time.` | reassuring | Travel | Essential | Selected |
| VEX-131 | Rivet | Let's get your ship working first. | `[warmly] Let's get your ship working first.` | warmly | Travel | Essential | Selected |
| VEX-132 | Zulu | Yeah. You're probably right. | `[calmer] Yeah. You're probably right.` | calmer | Travel | Essential | Deferred |
| VEX-133 | Zulu | There it is. | `[anticipation] There it is.` | anticipation | Arrival | Essential | Selected |
| VEX-134 | Rivet | Oh. | `[surprised] Oh.` | surprised | Arrival | Essential | Selected |
| VEX-135 | Zulu | Oh? | `[nervous] Oh?` | nervous | Arrival | Essential | Selected |
| VEX-136 | Rivet | You weren't exaggerating. | `[dryly] You weren't exaggerating.` | dryly | Arrival | Essential | Selected |
| VEX-137 | Zulu | Is that bad? | `[worried] Is that bad?` | worried | Arrival | Essential | Selected |
| VEX-138 | Rivet | Ask me again after I've had a look. | `[practical] Ask me again after I've had a look.` | practical | Arrival | Essential | Selected |

## Alternate, conditional and optional lines
| ID | Speaker | Dialogue / subtitle | ElevenLabs generation text | Delivery | Trigger | Priority | V1 production |
|---|---|---|---|---|---|---|---|
| VEX-ALT-075 | Zulu | Wonder how much this thing weighs. | `[curious] Wonder how much this thing weighs.` | curious | Toolbox pickup | Optional | Selected |
| VEX-ALT-076 | Zulu | That looks useful. | `[pleased] That looks useful.` | pleased | Wrench pickup | Optional | Selected |
| VEX-ALT-077 | Zulu | Small, but probably important. | `[wryly] Small, but probably important.` | wryly | Screwdriver pickup | Optional | Selected |
| VEX-ALT-078 | Zulu | Hopefully this can tell us what's wrong. | `[hopeful] Hopefully this can tell us what's wrong.` | hopeful | Scanner pickup | Optional | Selected |
| VEX-ALT-079 | Zulu | A little power would be nice. | `[wryly] A little power would be nice.` | wryly | Battery pickup | Optional | Selected |
| VEX-ALT-080 | Zulu | That's a lot of cable. | `[amused] That's a lot of cable.` | amused | Cable pickup | Optional | Selected |
| VEX-ALT-081 | Zulu | Okay. That's a start. | `[pleased] Okay. That's a start.` | pleased | First pickup | Optional | Deferred |
| VEX-ALT-082 | Zulu | Halfway there. | `[encouraged] Halfway there.` | encouraged | Three collected | Optional | Deferred |
| VEX-ALT-083 | Zulu | Just one more. | `[determined] Just one more.` | determined | Five collected | Optional | Deferred |
| VEX-ALT-084 | Bolt | The toolbox should be on the main workbench. | `[helpfully] The toolbox should be on the main workbench.` | helpfully | Toolbox missing | Conditional | Selected |
| VEX-ALT-085 | Bolt | Try looking beside the outdoor machinery. | `[helpfully] Try looking beside the outdoor machinery.` | helpfully | Wrench missing | Conditional | Selected |
| VEX-ALT-086 | Bolt | Check the tool rack. I think it's there. | `[helpfully] Check the tool rack. I think it's there.` | helpfully | Screwdriver missing | Conditional | Selected |
| VEX-ALT-087 | Bolt | The scanner's usually on the electronics table. | `[helpfully] The scanner's usually on the electronics table.` | helpfully | Scanner missing | Conditional | Selected |
| VEX-ALT-088 | Bolt | Have you checked the storage area? | `[curious] Have you checked the storage area?` | curious | Battery missing | Conditional | Selected |
| VEX-ALT-089 | Bolt | There should be a cable reel beside the garage. | `[helpfully] There should be a cable reel beside the garage.` | helpfully | Cable missing | Conditional | Selected |
| VEX-ALT-090 | Bolt | Looks like you've found everything! | `[cheerful] Looks like you've found everything!` | cheerful | All collected | Conditional | Selected |
| VEX-ALT-091 | Rivet | Hello there. Just passing through? | `[casually] Hello there. Just passing through?` | casually | Before ship found | Conditional | Selected |
| VEX-ALT-092 | Zulu | Just trying to find my bearings. | `[thoughtful] Just trying to find my bearings.` | thoughtful | Before ship found | Conditional | Selected |
| VEX-ALT-093 | Rivet | Well, the village is down that road if you need anything. | `[helpfully] Well, the village is down that road if you need anything.` | helpfully | Before ship found | Conditional | Selected |
| VEX-ALT-094 | Zulu | I think my spacecraft is nearby. I should check it first. | `[thoughtful] I think my spacecraft is nearby. I should check it first.` | thoughtful | Ship found before startup | Conditional | Selected |
| VEX-ALT-095 | Rivet | Someone in the village might have seen what happened. | `[helpfully] Someone in the village might have seen what happened.` | helpfully | Failed startup before referral | Conditional | Selected |
| VEX-ALT-096 | Rivet | Find out what you can. Then come back and we'll have a look. | `[reassuring] Find out what you can. Then come back and we'll have a look.` | reassuring | Failed startup before referral | Conditional | Selected |
| VEX-ALT-097 | Rivet | Back again? What have you found out? | `[curious] Back again? What have you found out?` | curious | Returning after referral | Conditional | Selected |
| VEX-ALT-098 | Zulu | I spoke to the villagers. Mira said you might be able to help. | `[friendly] I spoke to the villagers. Mira said you might be able to help.` | friendly | Returning after referral | Conditional | Selected |
| VEX-ALT-099 | Rivet | Still missing a few things, aren't we? | `[dryly] Still missing a few things, aren't we?` | dryly | Incomplete equipment | Conditional | Selected |
| VEX-ALT-100 | Rivet | Check around the workshop. They're here somewhere. | `[helpfully] Check around the workshop. They're here somewhere.` | helpfully | Incomplete equipment | Conditional | Selected |
| VEX-ALT-101 | Zulu | Right. I'll keep looking. | `[determined] Right. I'll keep looking.` | determined | Incomplete equipment | Conditional | Selected |
| VEX-ALT-102 | Rivet | Ask Bolt if you need help. | `[helpfully] Ask Bolt if you need help.` | helpfully | Incomplete equipment | Conditional | Selected |
| VEX-ALT-103 | Bolt | Hi! Welcome to the workshop! | `[cheerful] Hi! Welcome to the workshop!` | cheerful | Early encounter | Conditional | Selected |
| VEX-ALT-104 | Bolt | I'm learning to fix things. Rivet says I'm getting better. | `[proud] I'm learning to fix things. Rivet says I'm getting better.` | proud | Early encounter | Conditional | Selected |
| VEX-ALT-105 | Bolt | Well, sometimes he says that. | `[sheepishly] Well, sometimes he says that.` | sheepishly | Early encounter | Conditional | Selected |
| VEX-ALT-106 | Bolt | All ready to go, then? | `[cheerful] All ready to go, then?` | cheerful | Equipment complete | Conditional | Selected |
| VEX-ALT-107 | Bolt | I've got the workshop all to myself! | `[excited] I've got the workshop all to myself!` | excited | Rivet relocated | Conditional | Selected |
| VEX-ALT-108 | Bolt | Don't worry. I haven't broken anything. Yet. | `[playful] Don't worry. I haven't broken anything. Yet.` | playful | Rivet relocated | Conditional | Selected |
| VEX-ALT-109 | Bolt | You actually got it working? That's brilliant! | `[excited] You actually got it working? That's brilliant!` | excited | After repair disclosed | Conditional | Selected |
| VEX-ALT-110 | Zulu | I wonder what this thing used to do. | `[curious] I wonder what this thing used to do.` | curious | Inspect old machinery | Optional | Deferred |
| VEX-ALT-111 | Zulu | Rivet could probably build another spaceship out of this. | `[amused] Rivet could probably build another spaceship out of this.` | amused | Scrap pile after Rivet known | Optional | Deferred |
| VEX-ALT-112 | Zulu | This looks like a very productive mess. | `[wryly] This looks like a very productive mess.` | wryly | Workbench inspection | Optional | Deferred |
| VEX-ALT-113 | Zulu | There's certainly no shortage of things to repair here. | `[observant] There's certainly no shortage of things to repair here.` | observant | Garage inspection | Optional | Deferred |
| VEX-ALT-114 | Zulu | Back home, I wonder if we have workshops like this. | `[thoughtful] Back home, I wonder if we have workshops like this.` | thoughtful | Spare-parts yard | Optional | Deferred |
| VEX-ALT-115 | Zulu | I think I came to the right place. | `[relieved] I think I came to the right place.` | relieved | Leave workshop after referral | Optional | Deferred |

Pickup locations: toolbox main workbench; wrench outdoor machinery; screwdriver tool rack; scanner electronics table; battery storage area; cable reel garage exterior. Use one pickup reaction per item, not both. VEX-103 is valid in any order (avoid implying last item; alternative ALT-080 available). VEX-104 is all-six completion only. No audio generated.
