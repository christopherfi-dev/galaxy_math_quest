# Stardust batch 3 (Marc, 30 November 2026): 12 of the 23

Named in the order Marc sent them. **CV1 to CV8 assume his order matches the cadets' numbers in C1** (left to right); check against C1.

| File | What | Size | Verdict (main thread) |
|---|---|---|---|
| CV1 to CV6 | cadets 1 to 6, four views each, on hot pink | full (2730 × 1536) | keep. Flag patches: CV1 and CV3 show a US flag on the shoulder; CV2 and CV6 show a grey flag-like patch. CV5's right-side view has blond hair (brown in the other views). |
| CV7_small, CV8_small | cadets 7 and 8 | **512 × 288 only** | good drawings; **download again one at a time at full size** |
| R05-dark_small, R05-lit_small | the Greenhouse redo, dark and lit (beds empty) | **512 × 288 only** | content right; download again at full size |
| R13-dark_small, R13-lit_small | the Sick Bay redo, dark and lit (cupboard empty) | **512 × 288 only** | content right; download again at full size |

Still to make (11): R08 lit; R01, R02 and R14 lit with doors open; C4b; C3b, C5, C6; C7; D3x; R15x.

## The second part (Marc, 30 November): 10 more, all full size

| File | What | Verdict (main thread) |
|---|---|---|
| R01-lit-open, R02-lit-open, R14-lit-open | the Observatory, Listening Room and Food Storage, lit, sealed doors open | keep; each lines up with its batch 2 lit copy (0 px shift) |
| C4b | the Supply Chief with her stick, four views | keep; the same woman as C4; bandaged ankle |
| C3b | first-aid box, cocoa tin (plain label), folded map, walking stick, notebook | keep |
| C5 | three dry plants, the same three healthy, one sprout | keep; each dry plant has its healthy twin |
| C6 | badge, sticky note, folded sheets, printer strip, all blank | keep (the strip's holes show the key colour: the cut makes them see-through) |
| C7 | the crew's photo, four crew in blue | keep; the Chief matches C4 |
| D3x | the Docking Bay, lit, cargo door open | keep; only the cargo door changed (checked side by side) |
| R15x | the Hangar, lit, space doors open | keep; only the space doors changed |

**Still needed:** R08-lit (Gemini says it made it; not sent yet), and full-size downloads of CV7, CV8, R05 dark and lit, R13 dark and lit.

## The full-size re-downloads (Marc, 30 November)

R05-dark, R05-lit, R13-dark, R13-lit: full size, kept; each dark/lit pair lines up at 0 px (the `_small` files are now superseded). CV7 and CV8 full size.

**The cadets checked against C1 (the row of eight, batch 1), left to right:**

| C1 place | Who | File | Note |
|---|---|---|---|
| 1 | boy, brown hair | CV1 | matches |
| 2 | girl, braids | CV2 | matches |
| 3 | boy, straight black hair | CV8_small only (512 px) | **no full-size sheet yet** |
| 4 | girl, red hair, freckles | CV3 | file name is 3, C1 place is 4 |
| 5 | boy, curly brown hair | CV4 | file name is 4, C1 place is 5 (blue gloves, as in C1) |
| 6 | girl, curly hair | CV6 | matches |
| 7 | boy, blond | CV7 (new, full size) | matches (orange gloves; C1 has blue-grey) |
| 8 | girl, hair in two puffs | CV8 (new, full size) | matches |
| — | boy, brown hair (blond in one view) | CV5 | a near-copy of cadet 1, not in C1 |

So 7 of the 8 C1 cadets have a full-size sheet. Missing: the boy with straight black hair (C1 place 3). CV5 is a spare.

## The last three (Marc, 30 November)

| File | Verdict (main thread) |
|---|---|
| CV3 | **keep**: C1 place 3 (the boy with straight black hair), four views, full size. All 8 cadets now have full-size sheets. |
| CW1-B | **keep**: cadet 1 walking away; passes `rooms_walkcycle_measure.py` (feet within 6 px, helmets 419, legs differ 0.20-0.32). |
| R08-lit | **does not match R08-dark**: a new room from another camera (the door further in, the engine smaller and further back, the right wall's pipes and vent gone, low walls added at the front). A lit copy must line up with its dark copy. Redo once with only R08-dark attached; fallback: the game lights R08-dark itself. |

**Correction (main thread, 30 November):** saving the new cadet 3 as `CV3.webp` overwrote the earlier `CV3.webp`, which was C1 place 4 (the red-haired girl). The painted rooms thread restored it from commit 9356527 as `CV3_first_C1place4.webp`. So now: `CV3.webp` = cadet 3 (black hair); `CV3_first_C1place4.webp` = cadet 4. The table above that says "CV3 = C1 place 4" refers to the restored file.
