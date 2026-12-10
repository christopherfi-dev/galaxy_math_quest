# Galaxy Patternox's world (Ossaline): start here

**Date:** 10 December 2026. **From:** the writer of Orrindell, Pomberra and Hethra, now Patternox's.
**What this is:** Patternox's world, for 3.OA.9 (patterns in the tables, and why they hold) and 3.OA.5 (properties), made the Tamber way. **Asked by** the conductor, 10 December. Everything is **[Proposal]** unless marked.


## Changed after the sameness check (10 December)

- **Odrin Wey is Corvel Wey** (four old "O" keepers across the worlds). **Nobody is to blame for Kettle:** salt spray from the pans crusts in a resting spout's throat once in a long while (a child owning up is Orrindell's Tib). Pirro only lost his strip and a boot. No number changes; the check passes.

## Read in this order

| File | What it is |
|---|---|
| `STARTING_PROMPTS.md` | The two prompts: a seed that fixes less, the avoid list in both. |
| `WORLDS_ALREADY_MADE.md` | Every world so far (with Hethra and Algora) and the avoid list. |
| `drafts/` | A: Gusmarra (the turning winds). B: Ossaline (the Spout Flats). |
| `DRIFT_CHECK.md` | A drifts into Hethra; B is clean. |
| `COMPARISON_AND_CHOICE.md` | **B, Ossaline, chosen**; what Algora gives and what it must not repeat; the process finding. |
| `WORLD_AND_STORY.md` | The turning, the Thessli, the ollops, the places, the Broken Turning, the characters. |
| `MAP_AND_CONTENT.md` | 12 screens (OS01–OS12). Machine copy: `data/world_graph.json`. |
| `PUZZLES_AND_SCOPE_SEQUENCE.md` | P1–P5: where the patterns live, the per-child numbers, help after a miss. |
| `OSSALINE_Facts_To_Keep.md` | One page of facts to keep. |
| `SLICE_1.md` | **For the builder:** OS01–OS07, P1 and P2. |
| `SLICE_2.md` | **For the builder:** OS08–OS12, P3–P5, Kettle's rattle, the keepsake card. |

## Checks

- `python3 -I checks/ossaline_numbers_check.py`: P1–P5 rules on 10,000 seeds (the old turning's answer is never right for P1; Yawn's fires are always every fourth and even; Featherfall takes the even fires that are not Yawn's; the crossing's safe stones; 4 × g = 20 + 4 × (g − 5) and never 5 × g; Grumble's five-turning fires end in 1 or 6), and the map. PASS. Shown to fail when the P1 rule is removed.

## Decided

- **This writer builds Ossaline, end to end** (the conductor, on Marc's delegation, 10 December). Slice 1 is to be version 140.

- Ossaline is the choice; the reward is a keepsake card (the conductor, 10 December).
- Kept from Algora: the flickering wormhole as the reason the cadet comes; Marc's 25 November rule (a pattern is how the world works).

## Prompt books

- `GMQ_Ossaline_Prompts_Slice1_2026-12-10.md` (12 pictures, about 30 minutes, with its attach zip) and `GMQ_Ossaline_Prompts_Slice2_2026-12-10.md` (10, about 25), built by `checks/promptbook_slice2_build.py`.

## Built: version 140 (slice 1), 10 December

- **In the game:** `prototypes/kis_station_sketch.html`, between `OSSA-BEGIN` and `OSSA-END`; the way in is `teacher ossaline`. Test: `checks/ossaline_test.js`.
- **Placeholder pictures** (`checks/ossaline_placeholders.js`, `docs/rooms/img/os_*`) until Marc's Gemini pictures come. The game's boxes are measured on the placeholders; when Marc's pictures come, each room's boxes in `OSR` must be measured again on them.
- **Choices the build made** [Proposal, for Marc]:
  - **The Patternox wormhole stays closed** on the space map ("Wormhole broken. Closed."). Opening it so children can fly to Ossaline is Marc's decision.
  - **The camera faces north, towards the Flats** ("back" is north). `data/world_graph.json` was rewired to match the pictures; the number check passes.
  - **A tap looks, with at most two buttons** (Marc, 8 December): the thing's own verb, and "Look around it", which then offers under, behind and in, so looking under stays the child's own choice.
  - **Ollops are drawn only in the watch picture** (they roll off a rim before each fire); the stage pictures show the rims bare.
  - **The water skin** (slice 2) is not in slice 1, so the tubs answer "in" but give nothing yet.
  - **Lines changed to fit a phone's words box:** Corvel's ask and his line about the gatherers are shorter; the ending is told in two parts with "Go on"; a second wrong patch says "The rim that fired is ringed in the picture".

## Built: version 142 (slice 2), 10 December

- Slice 2 as `SLICE_2.md`, with the choices the build made [Proposal, for Marc]:
  - **The crossing** shows three big stones before each fire (the coming spout's, Kettle's cold green one, and a safe one), so the child decides; the picture shows the stones, not the whole Flats.
  - **P4's two lines:** Ivet's old strip is laid already (four rounds); the child lays rounds of the new strip until the two lines end together, so 4 × 5 = 5 × 4 is seen, not told.
  - **Number boxes** for P4 (fires) and P5 (Grumble's next fire), with the game's number pad on a phone.
  - **"pattern"** goes in the word book: Corvel says it just after the child explains why Grumble lands on 1 or 6.
  - **The keepsake card** "The Turning" has placeholder art (`os_card`), until Marc's picture.
  - **The water skin** comes from Ivet at the salt pans and is filled at the camp's barrel (the tubs in Kettlestep still give nothing).
