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
