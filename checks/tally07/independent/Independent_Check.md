# Tally Station · independent check

**16 December 2026 · Build 06 · Git file hash `845440d875ec78f9d098c3423e4879d3ca9324bf`**

**I recommend an isolated iPad trial.** I found no remaining blocker in the paths tested. This copy passed 9,061 automated assertions and a targeted Chromium touch check. I found the Leads buttons hidden in an earlier draft and verified the fix by tapping them. I also verified fixes to the vent directions, interrupted power prompts and Nok’s late cocoa dialogue.

| Area | Assertions | What was exercised |
|---|---:|---|
| Launch readiness, Galley and opening | 6,142 | All 1,024 combinations of ten required flags, 96 food charts across four groups, and both logbook and Hangar completion orders for 32 seeds |
| Guidance | 1,457 | 18 selected objectives or stages from each of 16 rooms, independent route distances, restored selection, vent return, first aid, radio, thermometer sequence and interrupted prompts |
| Optional branches | 20 | Recorder, older reports, fuel and door descriptions, late gifts and seedlings, and availability of Nok’s card game |
| Flight and replay | 1,442 | 36 variations, wrong reports and destinations, reloading each of seven scenes, double taps, changed belongings, one Engine Core and a simulated old completed record |

These are individual conditions checked against prepared game states. Some flag combinations cannot occur during ordinary play. The opening tests invoke logbook completion and submit the Hangar readings through the actual day, fuel and distance controls. The first rerun bypassed the new flight data version field, producing 16 false mismatches. I changed the test to send the readings through the game and verified both wrong values were rejected and the displayed day and measurements survived completion. The late card test checks that the game is offered.

In a 1024 × 768 Chromium viewport with touch enabled and reading cards off, I chose a cadet and set up a Listening Room checkpoint. I switched from the radio to Nok, tapped Hint, checked the ladder marker, reloaded and switched back to the radio. The five dock controls fit, including Call Control. I then set up the Hangar with the Galley unfinished, verified the refusal and marked the Galley complete. I tested the wrong report choices and wrong destinations, left and reopened the course panel, selected the planet and reloaded at the landing. The final return recorded one Engine Core.

**Review boundary.** This is an independent check of progression, the flight log, the Galley, guidance and the ending. I did not independently retest every mathematics task. Keep this build separate from the class link while checking that children can discover the next step on their own. Physical iPad use, an uninterrupted full playthrough and the optional battle itself still need direct observation. The five-person return and six-month journey are design choices for this test copy. Ravi confirms the new picture. The first sender and cause of the pull remain open. The legacy replay has no historical item snapshot, so it uses a neutral account of optional finds.

## Repeat the checks

Run these commands from the directory containing the tests. Replace the game path with a trusted local candidate. The Node runner prints its Git file hash. A mismatch means this note describes an earlier file.

```sh
node verify.cjs /path/to/docs/tally-demo/index.html
GMQ_IMAGES=/path/to/docs/rooms/img python touch.py /path/to/docs/tally-demo/index.html
```

The first command needs Node 20 or later. The second uses Python Playwright with Chromium. Set CHROMIUM if the executable is installed outside the Playwright browser directory. The browser check serves the game and available room art from local files. No deployment or signed-in session is used.
