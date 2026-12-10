# Galaxy Numerix, the multiplying-and-dividing world: start here

**Date:** 10 December 2026. **From:** the Numerix writer (the Tamber prompt-book thread).
**What this is:** the world for 3.OA.1–7 (3.OA.8–9 where they fit) and 3.NBT.3, made the Tamber way: two starting prompts, fresh writers, a drift check, one choice, then design files and slice 1.
**Asked by** the conductor, 10 December ("go").
Everything is **[Proposal]** unless marked [Source] or [Draft B2].


## Changed after the sameness check (10 December)

- **The grove-keeper Odda Venn is now Gisla Pundy** (Odda, Ostra, Hussa's old name Oolu and Odrin were four old "O" keepers; "Venn" was too close to Orrindell's "Vell"). Every line's speaker changes; the words stay.
- **She is middle-aged and busy, not old.** One slice-1 line changes: "My eyes are past small marks." becomes **"I've a grove of sneezers to see to. Count them for me: how many pods do we send?"** (an old keeper who can't do the job is Orrindell's Ostra).
- **The prompt book's people sheet (PP1)** now draws her sturdy and middle-aged with wild red hair. If Marc has already made PP1, only her cut-out needs redoing.
- No number, screen or puzzle changes. `checks/pomberra_numbers_check.py` passes.
- Full reasons: `design/SAMENESS_CHECK_2026-12-10.md`.

## Read in this order

| File | What it is |
|---|---|
| `STARTING_PROMPTS.md` | The two prompts, with the Numerix frame. |
| `WORLDS_ALREADY_MADE.md` | Fingerprints of the worlds already made, used for the drift check. |
| `drafts/` | A (Ossavel), B (Kettalune, sent back), B2 (Pomberra, the redraft). |
| `DRIFT_CHECK.md` | Each draft against the worlds already made. B drifted into Tamber and was sent back. |
| `COMPARISON_AND_CHOICE.md` | **B2, Pomberra, chosen**, with three changes (no rain deadline, Bram renamed, numbers within 100). |
| `WORLD_AND_STORY.md` | The world, the Querrans, the places, the Pod Run, the characters. |
| `MAP_AND_CONTENT.md` | 12 screens (PM01–PM12), ways out, things to take, picture states. Machine copy: `data/world_graph.json`. |
| `PUZZLES_AND_SCOPE_SEQUENCE.md` | The five jobs (N1–N5), where the maths lives in the world's machinery, the per-child numbers, help after a miss. |
| `POMBERRA_Facts_To_Keep.md` | One page of facts every writer and builder keeps. |
| `SLICE_2.md` | **For the builder:** N3, N4 and N5 to the Planting Fair and the keepsake card; all four looks for every thing; pictures to add; acceptance checks. |
| `SLICE_1.md` | **For the builder:** PM01–PM04 and PM06, N1 and N2, DRAFT lines, things with look lines, pictures, the "Before you build" list, acceptance checks. |

## Checks

- `python3 -I checks/pomberra_numbers_check.py`: all 38 number cases (40 before slice 2 dropped two that made N4's miss lines clash), 10,000 seeds, and the map's paired ways. PASS. Shown to fail when a carrier limit is cut (moss 5 → 3) and when the boat's way back is removed.

## The maths, in one line each

- N1: families × a row of ten = the order.
- N2: how many clusters fill a crate's cells exactly.
- N3: how many crates hold the order.
- N4: sacks from a crate, then sacks in all (two steps), found with the weighing hook.
- N5: the sacks shared evenly on the carriers of the route the child chooses.

## Decided (the conductor, on Marc's word of 10 December, night)

- **Pomberra is Numerix's world.** Ossavel is kept for later; "Mirrow" is renamed if it is ever used.
- **The Planting Fair's reward:** a keepsake card, like Orrindell's.
- **The builder:** the help-after-a-miss builder. The Numerix writer stays the writer.
- **Fixed after review:** N1 could be read two ways (a row of trees' worth of clusters). Gisla now holds up one pod ("One pod in a hole, one tree") before N1, and f × 10 × p has its own miss line.

## Status

Design files, facts page and slice 1 written. No prompt book for Pomberra yet; one can follow the Orrindell one.
