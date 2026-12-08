# Implementation and acceptance checks

## Integration

Inspect the existing repository before committing to a file layout or engine design. Use existing world registration, scene routing, input, inventory, persistence and audio. Confirm how a player can safely pause or leave an in-progress quest. Set Tamber’s display position separately from its reward logic. A branch-independent name and expected map location are proposals until verified.

Start with T01/T02/T03/T05/T10, the C01–C07 route including both approaches, the water feed and bridge, and reversible world state. Block out the rest of the map with readable art while building the complete cave and two surface quests. Then extend through C08–C12 and the remaining surface paths. Every staged build with a closing entrance needs a safe return-to-ship or resume affordance through the game menu. The final adventure escape is the service outlet. A menu exit should not mark it complete. Test a direct cave visit and a surface-only visit. Replace art after movement, hit areas and responsive layout settle.

Use obvious tap areas and feedback at classroom device sizes, including iPad. Label routes with a short name or icon plus text. Sounds carry clues alongside visible indicators. Hum is a tap action. There are no clock penalties for slow reading and no action requires holding still, voice input or quick taps. Capture math state with integer units, not display strings; preserve the level of help used.

## State and inventory

Treat these as behaviors, then map them to the project’s existing identifiers.

- **Progress.** First entrance closure only once; water feed repaired; bridge locked; pantry shutter held open; lift at top or bottom with bin, carry stones, insert position and brake state; service latch open; side bolt open; service outlet discovered on first escape. Keep visual, collision and route state consistent.
- **Bridge support.** Persist current period pair, miss count and whether the teaching wall is unlocked. The preview cannot alter traversal permission. A later match never spends a miss. Locking is a distinct success action at the first match.
- **Inventory.** Candidate gutter sections, portable surface lantern for Ilvo, loose stones and warming insert must remain recoverable. Track unique collectibles and optional reward claims idempotently. Distinguish item known, held, placed and used. A repeated inspection can supply a reminder without giving a second item.
- **Surface.** Save lantern location and charge/offer state; Fessk’s current dome, pile or shelter; whether the village note has returned. Keep Ilvo and Fessk quests available regardless of cave state. No simulated passage of time makes an encounter disappear on resume.
- **Secrets.** Archive clues and the four-fingered impressions can enter the journal immediately. Finding the practice tile and lighting the map are independent flags. Only a single practice tile is issued. Leave fog and upgrade behavior at the decisions in START_HERE.md.

## Acceptance matrix

| Case to run | Expected evidence |
|---|---|
| Start at Pine Ridge and explore the houses first, then repeat heading to the terraces first | Both routes work and join the Spiral. No prior calibration or NPC talk is required to enter the cave. |
| Complete Ilvo’s quest before ever visiting C01 | Spare lantern charge and gift are visible, memory is accessible, cave lantern inventory unchanged. |
| Brush a blocked vent first | Fessk goes to a nearby visible pile. The shelter quest remains completable. Offering the quiet alcove restores the chord. |
| Inspect fog, then go back | Journal can record a lead. All first-release routes remain open. |
| Enter the cave with no surface discoveries | Player can find the leak and spare pieces from clues inside. They can try either near-side order and return for the missing evidence. |
| Feed 1 + 3 quarter-metres, then 2 + 3 | The visible gap stays at first, then seals. Bridge gets water and both arms can be previewed. |
| On 6/8 try 48, 12, 14, then use teaching wall | 48 is a later shared return with no miss spent; two nonalignments trigger help. Teaching answer 12, fresh pair 6/9 answer 18. No gate opens while previewing. |
| Correctly lock the first encounter’s bridge at 24 | The crossing stays open in both directions after moving, choosing an optional detour or reloading. |
| Enter Watch Steps before pantry, or skip it | Optional puzzles and clues stay independent from escape. If tile is found early, lighting the map does not duplicate it. |
| At the shutter preview three steep treads, then the five level slabs | 6 does not beat the threshold; 5 succeeds. Hold-open catch supports return. No timed player input. |
| Try a 32-bin lift plan without ballast and pick up the insert below | Descent works. Loaded return remains braked. Put down the insert and ride back up. |
| Run 36 with a carried 4 and 40 with carried 4 + 4 | Both accept a 4-unit swap and return the unique insert. Reject an attempted exchange using only a single indivisible 8. |
| Pause and resume at each lift end | No bin can be edited from the wrong position; load and item state recover. At the upper control an invalid setup can be reset. |
| Bring insert upstairs and escape without claiming the optional upgrade | Outlet opens and marks completion. The visit can be resumed via the marked outlet. Opening the side bolt makes a reversible path to the listening nook. |
| Revisit after finishing both surface quests and cave | Story changes remain visible, rewards are not duplicated and unfinished secrets can still be found. |
| Regression check existing galaxy destinations and battle start | Tamber registration and rewards do not break any existing route, load or battle behavior. |

## Playtest

Start with a few first-time Grade 4 players before classroom rollout. Watch whether they can find two possible routes from the fork, read what the machines do without explanation from an adult, predict a first shared return, and recover from a down-only lift load. Record an unprompted attempt and a supported correction separately. Try starting the cave with and without surface exploration. Note if a student wants to stay on the surface and has enough to do there. The rough design estimate was 25–40 minutes for a strong student’s first cave escape; this is an estimate and must be timed in play.

The route data and examples are checked with the included Python utility. Claude Code still needs to run the existing repo checks and verify the acceptance cases in the actual game. Document deviations in a reviewable change summary.
