# Vexora dialogue flow — design contract

Approved principle: context-aware conversations for free exploration. Proposed branching details 27 December 2026; not implemented. Preserve QUESTS.md required two-villager gate. Use scene line IDs, not generated audio filenames or numeric ID order, to define sequence.

## Persistent facts (conceptual names)
ship_found, startup_failed, village_arrival_seen, pip_met, mira_met, pip_crash_confirmed, mira_crash_discussed, rivet_referred, rivet_met, tools_requested, tools_complete, camp_ready, diagnosis_complete, power_restored, propulsion_repaired, flight_calibrated, departure_ready. Track introductions/knowledge separately from mere proximity and completed conversations. Persist essential progress across saves. Optional greeting state is separate. Never infer knowledge just because a region was visited.

## Scene 04 routing

| Condition | Ordered line IDs / behavior | Result |
|---|---|---|
| Village first arrival | VEX-041–042 once; if before startup, use only arrival lines (no ship assumptions) | village_arrival_seen |
| Talk to Pip/Mira before failed startup | ALT-065/064 respectively, ALT-066; neutral greeting only | May mark met, never crash-confirmed or referred |
| Pip first after failed startup | VEX-043–057; if already introduced suppress duplicate name lines | pip_crash_confirmed |
| Mira after Pip | VEX-058–072, ALT-070, ALT-072, VEX-073–074; skip name introductions if already known; if previously met Mira use context-appropriate greeting | mira_crash_discussed, rivet_referred |
| Mira first after failed startup | VEX-058, ALT-050–051, VEX-061–068, ALT-052–053 | mira_crash_discussed, no referral |
| Pip after early Mira | VEX-043 if new, ALT-054, ALT-055, ALT-073, VEX-047–053, VEX-056, ALT-071, ALT-056–057; suppress duplicate intros | pip_crash_confirmed; return to Mira |
| Return to Mira after both | ALT-058–060, VEX-069–074 | rivet_referred |
| Meet Rivet early | ALT-061–063 after failed startup; before failure use ALT-061 and neutral greeting only | No tools or repair unlock |
| Repeat after referral | ALT-067 or ALT-068, optional ALT-069 response; choose context-valid barks | No repeated reward or progression reset |

All ALT references use prefix VEX-ALT-. Conditional lines are candidate recordings; verify sequence and wording with creator before final integration. Before startup generic Mira = ALT-064, Pip = ALT-065, Zulu = ALT-066. If a character was met before the crash discussion, avoid introductions only if names actually exchanged; generic greetings do not establish name knowledge. Normal route Mira must learn Zulu's name before saying it. Early Mira learns name in ALT-050. Pip-first VEX-056–057 establishes both names. Mira-first Pip branch introduces Pip via ALT-071. Arrival, crash witness, diagnosis, and departure revelations play once, with separate replayable summaries/hints.

## Global behavior
Priority: active essential conversation > context-valid quest hint > optional repeat greeting > ambient bark. One foreground spoken conversation at a time; pause/duck ambient audio; suppress barks during cinematic/dialogue. Essential facts unlock on completed or explicitly skipped conversation, not mere audio start; skipping must preserve subtitle/objective summary. If interrupted, resume or replay relevant segment without duplicate rewards. Cooldowns for repeat lines and avoid immediately repeating same line. If no valid voiced line, use neutral text or silent ambient behavior, never incorrect story dialogue.

NPCs accessible at any time; gate actions/collectibles by knowledge and quest stage, not invisible NPCs or locked major regions. Later mechanic, industrial worker, salvage keeper, traveller, and antenna interactions need equivalent early/current/completed variants as their scenes are written. Preserve no early Nexaris/rescue revelation or guaranteed Mycora fuel. Optional lines implying prior disclosure must be gated by that disclosure, not global player knowledge. For Nox, ALT-074 can establish disclosure before ALT-045; before startup use only neutral greetings. Mira's VEX-059 requires actual Pip referral; never play it when Mira was first. Pip's VEX-057 can be used only when his introduction and planet naming are appropriate; Mira-first route already learns Vexora from a neutral greeting if played, otherwise allow the planet name once.

## Acceptance scenarios for later integration
Pip then Mira; Mira then Pip then Mira; either villager before finding ship; Rivet before both villagers; repeat interaction; skipped conversation; interrupted conversation; save/reload mid-stage; approach later puzzle early; complete chapter and revisit NPC. Every route must remain recoverable and reach the same main quest without duplicated rewards or incorrect knowledge. No implementation authorized by this file alone.

## Scene 05 routing — approved dialogue, proposed implementation
- Before ship found: ALT-091–093. Ship found but startup not attempted: ALT-061, ALT-094. Failed startup but no referral: ALT-061, ALT-062, ALT-095–096 (ALT-063 is interchangeable with ALT-095, not an extra instruction). No equipment unlock.
- Referral ready, first encounter: VEX-075–097. Returning after early meeting: ALT-097–098, VEX-078–097; insert VEX-077 only if Rivet still needs Zulu's name, avoiding duplicated referral wording. Track name exchange separately. If already introduced, omit name introductions. On completion set tools_requested.
- Six unique equipment IDs in arbitrary order. Select one of VEX-098–103 or matching ALT-075–080 per pickup; ALT-081/082/083 only at count 1/3/5, may replace a pickup bark. VEX-104 once at count 6. No pickup before request. Persist collected IDs and count milestones.
- Bolt before request: ALT-103–105; during collection VEX-105–112 with introductions only if names not known. Hint selection ALT-084–089 only for missing item; ALT-090 or ALT-106 when complete. After Rivet relocates ALT-107–108; ALT-109 only if Bolt has been told of repair (otherwise neutral greeting).
- Rivet while equipment incomplete: ALT-099–102. When complete return VEX-113–122 once; set travel started, then VEX-123–132 on skippable walk and VEX-133–138 on arrival. Skip moves both characters to crash site and commits camp_ready without replaying collection. Interrupted/reloaded travel must resume or safely complete. Rivet remains at crash camp thereafter; Bolt stays at workshop. No duplicated tools or departure.
- Optional ALT-110–115 only when contextual knowledge permits. ALT-111 requires Rivet known, ALT-115 referral. Track rivet_introduced, bolt_introduced, equipment_collected_ids, rivet_travel_started, rivet_at_crash_site, workshop_departed, diagnosis_started independently of proximity.

## Exploration reactions — all encounter orders
Use [exploration bank](11_OPTIONAL_DIALOGUE.md) and existing opening barks. Track seen_region, heard_region_reaction and heard_landmark separately; a region visit must not count as learning its name, meeting an NPC or completing a quest. First visible landmark can trigger one neutral reaction even before ship discovery or any NPC. Select quest-specific variant only when its actual prerequisite is true. If revisiting after unlocking relevant information, allow a single new contextual observation, not a repeated introduction. Suppress while story dialogue, cinematic, puzzle or danger is active; let player keep moving; use generous cooldown (working 45–90 seconds for ambient thoughts), no automatic chatter on every boundary crossing. Prefer silence if no valid line. No progression effects from optional thoughts. Arrival VEX-041–042 and EXP village alternatives mutually exclusive for the same visit. Do not play ship/debris-specific lines after their purpose is resolved. Test first visits to all five regions before NPCs, alternate visit orders, return after repair, save/resume and repeated boundary crossings.

## Scene 06 routing
- Require camp_ready and not diagnosis_complete; VEX-139–164 once. Battery and scanner externally powered; computer remains silent. No recovery puzzle unlocked yet.
- Default briefing VEX-165–177. If factory_discovered, replace VEX-165–166 with ALT-116–119; retain VEX-167–171. If generator_inspected, insert ALT-123–125 after VEX-171. If industrial_worker_met, replace VEX-172–173 with ALT-120–122; otherwise retain normal introduction. Conditions may combine, but remove redundant destination reactions and avoid assuming a landmark visit is an NPC encounter. Finish VEX-174–177; set diagnosis_complete and power_quest_active on completion or explicit skip with objective summary. No early converter pickup.
- Return while converter missing: ALT-126–130, optional paired ALT-131–132. Disable search hints when converter recovered; use next scene delivery branch. Camp optional ALT-133–142 only when relevant; keep question/response pairs intact (135/136, 137/138, 140/141). No repeated diagnosis or reward. Persist flags and test factory/worker/generator visits before diagnosis, including combined visits and skipped travel.
