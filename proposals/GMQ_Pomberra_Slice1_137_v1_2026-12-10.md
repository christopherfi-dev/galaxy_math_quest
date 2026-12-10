# Pomberra, slice 1, in the game (version 137)

10 December 2026. The help-after-a-miss builder, from the writer's design in `design/numerix_planet/` (START_HERE, then SLICE_1).
It is in the work branch's file, so the label reads "Sketch version 140" (Ossaline's number, the highest).

Every new line a child reads is **DRAFT**.

## How to see it

- Teacher > **Go to Pomberra**. Preview only: there is no way to fly there yet.
- Or type `teacher pomberra`.
- Pictures at three sizes: `proposals/pictures_pomberra_137_2026-12-10/`.

## What is built

**Five screens, each with a placeholder picture.** [Proposal: the placeholder layouts are mine.]
- The screens are PM01 (the landing shelf), PM02 (the upper grove), PM03 (the lower terraces), PM04 (the Sorting Barn) and PM06 (the packing yard).
- Each placeholder is drawn by the game and says "placeholder" and the screen's name in its top corner.
- Marc's paintings replace them by file name (`docs/rooms/img/pm_<screen>_1180` and `_2360`, WebP or JPEG). The prompt book is `design/numerix_planet/GMQ_Pomberra_Prompts_Slice1_2026-12-10.md`.
- When the paintings come, the floor, the ways out and the boxes to tap need measuring again on each picture.

**The game draws, over the picture:**
- the pod clusters on the trees;
- the rake, the basket and Ondervale's message in PM02;
- the crate and its cells in PM04;
- the weighing hook on its post, with the pointer and the red mark (its use is slice 2) — **not yet: see "Where I stopped"**;
- the moss strip, whole, and torn at the end;
- things the child has put down.

**Every thing the child can see answers four looks:** look at, under, behind and in. The words are the writer's list (`PMVIS`).

**The way to PM05 is shut.** Tamsin says: "The Wayhouse ramp is up until there's a load to carry."

## N1: how many pods to send

1. Gisla Pundy's lines come first, in parts.
2. Then "Look at the message". It fills the picture: the words, and one mark for each family. It shows no number.
3. The child sets the order on the tally board in the side panel. There is a quiet "Show me" beside it.
4. Only 10 × (families) is right. Each miss says what the child's answer did:
   - **the number of families:** "That's one pod for each family. A family plants a whole row."
   - **10:** "That's one family's row. Ondervale has more families than one."
   - **families + 10:** "That's a pod for each family and one more row. Each family wants a whole row."
   - **families × 10 × pods in a cluster:** "That's a whole cluster in every hole. One pod in a hole grows one tree."
   - **anything else:** "That's not the whole order. Count the families on the message again, and one row for each."
5. After a second miss, "Do one together" appears: **Fenn's hay stalls.** [Proposal: Gisla tells Fenn's way.]
   - The numbers are 10, 20 and 30. The child's order is always 60 to 90, so no number is the child's.
   - The game does the first stall. The second stall is done with the child. The child finishes the third.
   - Then the child goes back to the message.
6. A right answer: Gisla says the child's number back, whistles down to the barn, and the message goes in the Bag.

## N2: fill a crate exactly

1. Tamsin's lines come first: "R rows of five...". Then "Look at the crate".
2. The child takes the rake and the basket in PM02. Each tap on a cluster rakes one cluster into the basket (at most 12).
3. At the crate, the child chooses "Pour the basket in". The pods roll into the cells one by one.
   - **Too few:** those cells fill, and the line says how many are still empty. The crate keeps those pods.
   - **Too many:** the crate fills, and the line says how many pods are left over. Then Tamsin tips the crate back into the basket, so nothing is lost. [Proposal: the writer's design leaves this open. I chose to tip back so the child can try again.]
   - **Exactly the crate:** Tamsin's "right" line. Then "array" goes into the word book (`learnWord`), after the child has done it.
4. "Take a cluster out" puts one cluster down, to fix a basket with too many.
5. After a second miss: **the moss-hopper's nest box,** done together. [Proposal: the sizes are chosen for each child.]
   - The box is 2×3, 2×4, 3×4, 2×5 or 4×4.
   - The box's number of pairs is never the child's number of clusters. Its number of hollows is never the crate's.
   - The game does one pair. The second pair is done with the child (its two hollows are marked). The child finishes the box.
6. The end: the crate goes to the moss, and the moss tears. Tamsin: "...And Ondervale wants T. ... Then we split them small." (Slice 2 is N3 and N4.)

**Nothing gives the answer away.** No picture or line shows T, C or C ÷ p before the child answers. The crate's cells show the crate's size, which is the task itself.

## Kept across leaving and reloading

- Stepping back from the crate, or closing the game, keeps the basket and the crate.
- Stepping back in the middle of a pour keeps the basket. The basket is saved only when the pods have landed. (Found while checking pictures.)
- The seed gives the same numbers after a reload.
- The teacher's report has Pomberra rows: misses and done, for N1 and N2.

## Found while checking pictures, and fixed

- **The nest example showed the child's crate, not the nest box.** The crate's pour timer drew over the example. Now the crate's timers never draw while an example is open.
- **The nest's "second pair" box ran off the box** when a row held only three hollows. Now its two hollows are marked one by one.
- **The weighing hook is a box to tap with nothing drawn in it.** Tamsin looks at it in the ending. The drawing is written but not yet applied (see "Where I stopped").

## Known and left

- On the placeholder in PM04, the cadet stands in front of the drawn crate. That layout is mine and is measured again with the painting.
- On a phone, the number pad covers the bottom of the side panel. It can be moved ("move me"), as everywhere else in the game.

## Proposals for the writer or Marc

- [Proposal] Too many pods: the crate tips back into the basket.
- [Proposal] Fenn's hay stalls, told by Gisla, as N1's example.
- [Proposal] The nest box's size is chosen for each child.
- [Proposal] The placeholder layouts, floors and tap boxes are mine.
- [Proposal] PM04's right-hand way is a thing called the "ramp", with Tamsin's line, until PM05 is built.

## Tests

- `checks/pomberra_test.js` (new): the slice's acceptance checks at 1180×745, 820×1180 and 390×844. PASS.
- `python3 -I checks/pomberra_numbers_check.py`: 38 cases, 10,000 seeds, 12 map screens. PASS.
- The wider run on the merged file: see the results below.

**The wider run on the merged file (label 140, commit 3bb4c02), all PASS:**
- `pomberra_test.js`, `ossaline_test.js`, `tamber_test.js`
- `help_after_miss_test.js`, `help_after_miss_planets_test.js`, `log_more_test.js`
- `story_sample_test.js` (536 checks), `one_screen_test.js`, `still_picture_test.js`, `station_playthrough_test.js`
- `pomberra_numbers_check.py`, `ossaline_numbers_check.py`

**Not run:** an iPad, WebKit, the rest of the full list. The reopen fault (135.5) did not show.

## Where I stopped (WIP, paused on Marc's word, 10 December)

- **Not done:** the weighing hook's drawing. The edit is ready in `proposals/pomberra_137_hook_edit_WIP.py` (run it from the repository root; it adds one line in `pmMarks` for PM04). After applying: rerun `pomberra_test.js` and look at `pom_10_end` at three sizes.
- **Not done:** the RUN_ALL entry, the HANDOFF §1 line and the INFO_FROM_MARC entry; the zip beside this note; the "137 ready" report.

