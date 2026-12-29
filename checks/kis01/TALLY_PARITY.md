# KIS 07 and Tally Station

## Working rule for future changes
Use Tally as the reference for controls and discovery. [A new game starts at KIS](connected/CADET_DAY.md). The standalone Tally demo has its own chooser to let a player enter that case directly. For a new room or a change to the shared controls, play the same situation in both stations. Giving and using things follows KIS, not Tally. Record what the child sees, what they can choose, what changes, how they can back out and what survives a return. Keep a difference only when it serves a stated purpose in that room. Recheck the corresponding row before a classroom release. Keep the owner’s latest decisions, the Tally register and Chat total ahead of older exemplars.

The baseline for this pass was the integrated Tally client in `docs/next/index.html`. The first-time player used KIS 06 at 694b0ff. The following checks use a private KIS 07 candidate, synthetic local saves and Chromium. An AI walkthrough cannot establish whether a third grader understands a clue. No pupil trial or signed-in deployment is represented here.

## What carries over

| Student experience | KIS comparison and evidence | Still to check |
|---|---|---|
| Find the same controls | The same `touchDock` provides Bag, Call Control, Hint, Actions and More. `stations.py` opens both stations and compares the visible buttons, order and menus. Both show Mission, My ship, My cards, Word book, Teacher, Sound and Music. | Check touch reach with the iPad keyboard open, saved settings and classroom teacher permissions. |
| Tap or type an action | Look, Look in, Look under, Look behind, Take, Open, Sit, Put, Give, Use, Go and Hint are shared. KIS adds Push to roll a chair or move a crate. Action targeting has a cancel path. | Try the names pupils use, including synonyms and mistyped commands. Compare the action list after an item is taken. |
| Walk to a thing, then act | Both use the same room pathfinder. KIS uses painted boundaries and approach points. `routes.py` samples 1,449 paths per screen size and tests 16 directed crossings each by doorway and by label. | Watch the last and first steps, turning, occlusion, speed and the robot following a changed target on iPad. |
| Read a room | The shared map shows current and visited rooms. KIS explains that walking happens after closing the map. Zoom and pan are exercised in `controls.py`. | Verify portrait legibility and which doors a child identifies without coaching. |
| Investigate the picture | Each training label uses the task name from My ship. `paint.py` probes all 15 labels, container views and fixed details in the paintings. `objects.py` exercises the schematic fallback separately. | Tap every visible prop on the actual device after moving furniture and at both zoom levels. Decorative surfaces can still have a general room response. |
| Decide after finding something | Tally’s `tOfferFind` and `tOfferChoices` set the rule. KIS shares the choice guard and puts Take and Leave together on the discovery card. No timed acceptance. `parity.py` tests the 12 sources below. | Repeat natural discovery chains with a pupil, including a previous save, reading on, a pending reward and interruption during speech. |
| Use the Bag and return | `play.py` checks leaving the wrench, reloading, returning, wrong targets, cancellation, dropping and recovery. `controls.py` checks a robot handoff and return after reload. KIS’s helper can hold one item. Mop has no arms in Tally. | Verify every tool and placement through touch and typing. Check optional items never become launch requirements. |
| Read or listen | New text has a reading pause. The student must make the choice. `training.py` checks narration requests and `parity.py` checks the delay and reload. | Listen on the classroom device. Watch for tapping through, silent speech, repeated waits and scrolling. |
| Ask for a next step | Mission, Call Control and Hint use the current goal. KIS tracks bays, earned parts and fitting. Tally tracks the crew’s problems and clues. `story.py` exercises first travel, saved focus, the cargo gate, launch and return. | Try a secret between tasks. Can the pupil explain where to go and why without revealing the maths? |
| Try the maths and recover | Tally’s pattern is to give a reason, make the relevant quantities visible, let the child try, offer help and return to their own problem. KIS uses the ship’s systems. The tests cover examples of help and recovery. | Check all 15 activities with a hesitant reader. In particular, compare help and saved work after leaving each individual task. |
| Separate rewards from decisions | A secret can count before the item is taken. A training card is distinct from a part. Five parts require three tasks each. Draw, inspect, defer and fit are separate stages. `training.py` checks all 120 part orders, a reload during a draw and explicit fitting. | Check the card language, the meaning of HP and AP, and whether a pupil can explain what they own. |
| Carry the story forward | KIS is planned training before independent flight. The first launch now warns about the timed belt before Voltara. At Tally a signal prompted investigation and a current later pulled the crew off course. The cause is unknown. | The Deep Space interface changes outside KIS. A shared interface beyond the stations, the timed flight itself, battles and later worlds remain separate checks. |

## Nine rooms to revisit

| Place | What to try without instructions |
|---|---|
| Arrival Dock | Follow the locker clue, count the stacked crates, leave the magnet, and open My ship. Push the loose crate. Examine the hatch and vent. |
| Shield Bay | Distinguish the three tasks. Try the magnet on the grate. Leave the key card. Move the poster and revisit the switch. |
| Engine Bay | Check the engine, read the heat scan and paint the sky. Turn the valve, read the fuse clue and open the toolbox. |
| Weapons Bay | Match the cannon, racks and target wall to the task list. Explore the return wheel, drone and box. Explain why the final total must be even. |
| Navigation Bay | Fly five routes one stop at a time, compare the two possible landings, steer by the star and load exactly seven crates totalling 30 tons. Look under the chair and check the drawer. |
| Power Bay | Do the three tasks out of order. Leave a partly filled bin and return. Find the difference between the cells, battery and fuse box. Inspect the plate in the light. |
| Crawl Tunnel | Try the dark entrance, return after switching on the lights, and walk both ways. |
| Old Store | Look at the hose, lamp, vent and cable. Open the chest and leave the badge. Check it is still there on return. |
| Launch Bay | Inspect the console, try an unsuitable item, return and launch without the optional slot. Check the earlier flight result is remembered. |

## Discovery checklist
Hatch → wrench, locker → magnet, vent → dock chip, grate → key card, poster → poster, drawer → chart, chair → bolt, valve → note, toolbox → oil, ammo box → fuse, plate → power chip, chest → badge. These are 12 portable discoveries among 24 secrets. Fixed objects, training cards and ship parts serve different purposes. An explicit Take command for an item the student has already inspected counts as their choice.

## Keep the evidence separate
The KIS 06 replay contains 167 captured screens from one player session. It covers all 15 required tasks, five fitted parts, two secrets and departure to the first asteroid belt. It does not cover the other 22 secrets. The player received no code, route guide or answers. KIS 07 received targeted regression checks. A fresh blind walkthrough of this build remains open. Keep KIS-01, KIS-02 and KIS-03 open pending pupil, accessibility, complete object and classroom-save checks.

## Unassisted route through 06

| Captured screens | Result |
|---|---|
| 0–21 | Chose Jolly Aurora, opened the locker, saw the magnet and moved on without taking it. |
| 22–49 | Completed Shield Bay and fitted a Nova Shield. |
| 50–72 | Found an empty Bag at the grate. Completed Engine Bay and fitted a Standard Reactor. |
| 73–87 | Made 32 for two cannons, completed Weapons Bay and fitted a Standard Arsenal. |
| 88–93 | Returned to the locker. Took the magnet and pulled the key card up through the grate. |
| 94–126 | Tested five routes, chose Iris with nine units left over Amber with six and steered to (9, 4). Loaded 30 tons and fitted a Standard Navigator. |
| 127–154 | Started Emergency Power while looking for Power Allocation. Accidentally left the power table while changing the quantity. Returned to the same bins, finished and fitted a Proton Generator. |
| 155–166 | Tried the optional slot, launched, selected Numerix and stopped before the timed belt. |

On the next blind run, check the moments where the previous player recovered through persistence. Ask the child to show what is in the Bag immediately after leaving the locker. Watch which label they follow to Power Allocation. Listen to their explanation of the first flight before they tap Numerix.
