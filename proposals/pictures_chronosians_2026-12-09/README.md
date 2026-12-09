# Chronosia's people: Marc's cast pictures

Marc's Gemini runs of `proposals/GMQ_Chronosians_Cast_Prompts_2026-12-09.md`, received 9 December 2026 (Archive_21: 11 sheets with Gemini's own names, plus `L1.jpeg` and `L2.jpeg`; all 2720 × 1530). Matched to their prompts by what is drawn; saved as WebP q92 by code.

| File | Marc's file | Who (top row, then bottom row) | Views in each row |
|---|---|---|---|
| P1 | `…1oajin… .jpeg` (no number) | the Keeper; the Watcher | front, back, side (facing right), talking |
| P2 | `…1oajin… (1)` | Sara; Tim | the same |
| P3 | `…1oajin… (2)` | Alex (with the robot dog); Zara | the same |
| P4 | `…1oajin… (3)` | the climber; the baker | the same |
| P5 | `…xhnif6… .jpeg` (no number) | the family with the newborn (four groups, two rows) | front, back; side, talking |
| P6 | `…xhnif6… (1)` | the girl pointing at the ground; the slow toddler | front pose, side, running step 1, running step 2 |
| P7 | `…xhnif6… (2)` | the boy with the ball; the girl with the skipping rope | the same |
| P8 | `…xhnif6… (3)` | runner peach; runner rose | front (waiting), side, running 1, running 2 |
| P9 | `…upg77h… .jpeg` (no number) | runner lilac; runner sky blue | the same |
| P10 | `…upg77h… (1)` | runner mint; runner gold | the same |
| P11 | `…upg77h… (2)` | runner coral; runner teal | the same |
| L1 | `L1.jpeg` | Tick Lane, built for both speeds | lines up with KN2 (edge match 0.86, no shift or scale) |
| L2 | `L2.jpeg` | Tick Lane, evening | lines up with L1 (0.97, no shift) |

**Checked by code (the main thread):** every sheet's magenta is even (254, 1, 252); every figure is whole and separate and touches no edge; 8 figures a sheet (P3: 10, the robot dog apart in two views; P5: 5, one group apart); figures 507 to 755 px tall (the game uses 600).

**Faults found:**
- **Three slow folk look like one person:** the Keeper (P1), Sara (P2) and the family's slow parent (P5, from the test sheet) all wear the same brown coat and a teal scarf, with the same moss. **Tim (P2) looks like the family's quick parent:** the same khaki outfit. (The main thread's prompts gave the Keeper the slow parent's teal scarf, and Gemini copied the test sheet's clothes.) Runs P1b and P2b change only their clothes.
- **The newborn (P5) has a human baby's face.** Run P5b changes only the baby.
- The Keeper's nest and keys show in only some views (P1b asks for all four).
- Small, for the game to cover by code: the runners' badges show clock hands; L1's sundial plate has a faint painted shadow (the game draws its own plate and the shadow stuck at 5:04, as it covers the door clocks).
