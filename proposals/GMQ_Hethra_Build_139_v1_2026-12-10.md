# Version 139: Hethra, slice 1 (the landing to the full pebble board)

Built by the Stardust builder on 10 December, for the main thread (session `session_0175gYCWnqmhimTPLRgn4xeh`).
- **Branch:** `claude/stardust-build-2026-11-30`, from d660969.
- **Built from:** the Databa writer's package in `design/databa_world2/`: `START_HERE.md`, `SLICE_1.md`, `HETHRA_Facts_To_Keep.md`, `MAP_AND_CONTENT.md`, `PUZZLES_AND_SCOPE_SEQUENCE.md` (D1). The renames after the sameness check are used: Grandmother Hussa, the Grit Stone, Hands Day.
- Everything is **[Proposal]**. Every new line is marked DRAFT in the code, for the story editor.

## What a child does

1. **Getting there.** In space at Galaxy Databa, the words now offer "land on Hethra" beside "dock at Tally Station". Typing "hethra" there lands too. Tapping the galaxy still docks at Tally Station.
   - [Proposal, the smallest choice] Hethra is open from the start, as Tamber is, not after Tally Station.
   - The teacher bar has "Go to Hethra", and typed "teacher hethra" works.
2. **HE01 Landing shelf.** The ship on red stone, grit heaped on one side of the rocks, a streamer far below. The child can look around at once.
3. **HE02 Hollowside lane.**
   - The first time, Teffin's door stands open. If the child goes in (HE04), Teffin is home. If the child comes back without going in, he comes out.
   - In his own words he tells the herd, the two valleys and Hussa, and gives the pebble pouch. His long lines are told in parts, with "Teffin goes on" between.
4. **HE05.** Hussa: "Lowfold. Always Lowfold..." Asked again, she says nothing.
5. **HE03, the Grit Stone square.**
   - The game draws the year lines on the stone (one far above the rest), the jar signs and the streamer.
   - At the pole, Teffin's show-how, once: the streamer, never which jar.
6. **Three storms.** The child taps "Wait for the Scour".
   - The storm fills the picture: a red wash, grit streaming in from its side, the streamer flying the other way.
   - The child taps the jar on the side the grit comes from. The jars stand on the four sides of the pole: sunrise on the right, sunset on the left, the cold side at the back, the warm side in front [Proposal].
   - The jar the streamer points to gives the package's miss line. A side jar gives its own line (DRAFT). The pebble comes back out.
   - No walking away during the Scour.
   - Between storms the child may wander.
7. **The cloth** (close-up HU2). Each jar is poured out in turn. The pebbles lie loose, never in rows or groups.
   - The child counts and types the number. A tap marks a pebble with chalk, so none is counted twice.
   - A wrong count says "You said n. That's fewer/more...".
8. **The board** (close-up HU1).
   - Hussa counts the holes. The families agree, hands flat: one pebble for two storms.
   - The child taps a row to put a pebble in, and taps a pebble to take it out. The child's own count stands by each row's sign.
   - The package's three miss lines: the row-full line, the one-for-each line, and "That row shows n storms. The jar held c."
   - After two misses, or on "Show me": the calves, done together (I do one pebble for two calves, we do the second, the child does the third). Then back to the board, with the child's rows kept.
   - Teffin names the word **key** after the board is right.
9. **The questions.**
   - Teffin: which side brought the most? (A miss line.)
   - Hussa: how many more storms from that side than from the side with the fewest? Half gives the "pebbles" line, c_max the "all the storms" line, anything else the "count the extra pebbles" line.
   - After two misses, or on "Show me": Hussa's loom, done together.
   - Hussa names the word **difference**.
10. **The end.** Hussa's hand on the highest line ("I chose by guessing"), her verdict from the child's own board (sunset or not), then Teffin: "Then we go and look at the grit."
    - `S.log` gets "Hethra: the storm watch".
    - HE03 → HE07 stays shut: "Not in the Scour, not without knowing which way."

**Take, use, leave:**
- **Can be taken:** the grit-hood (and put on), the pebble pouch (from its hook, or from Teffin), the marking chalk and the grass stick.
- **The lost pebble** under the shorn fur, but only after the child chooses "Look under the fur".
- **Put back:** each thing goes home.
- **Nub** follows the child out of the fold.

**Looks:** every thing in the six screens answers look at, under, behind and in. Looking at never does the looking under.

## How it is built

- **The frame:** a fourth copy of the rooms piece (`GMQRoomsMake`, world `hethra`), as Tamber. The code is between `HETHRA: start` and `HETHRA: end`.
- **The numbers:** `heD1(seed)` is the D1 rule of `checks/hethra_numbers_check.py`, on the cadet's own seed.
- **Placeholder backdrops [Proposal, says what it touches]:**
  - `docs/rooms/img/he_he01` … `he_he06`, `he_hu1`, `he_hu2` (`_1180` and `_2360`, `.jpg` and `.webp`, as Tamber's). That is 32 picture files, about 1 MB.
  - They are drawn by `design/databa_world2/data/hethra_draw_placeholders.js` from `hethra_placeholder_layout.json`. That layout is also the game's tap boxes.
  - Each carries a small "Placeholder · HE01 …" label.
  - `docs/index.html` and `docs/next/` are untouched.
  - When Marc's pictures come, they replace these files under the same names, and every box is measured again on them.
- **What the game draws, not the painting:** the people (Teffin, Hussa, two family members), the gumbals and Nub, the jar signs, the year lines, the streamer, the storm and every pebble. The sheets HP1 and HP2 can replace the drawn people later.
- **HE03s** (the square in a storm) is not used: the game lays the storm over HE03, which `SLICE_1.md` allows.

## Checks

- **New `checks/hethra_test.js`** (about 3 minutes; with a folder, it takes pictures). It covers `SLICE_1.md`'s acceptance checks 1 to 9, and also:
  - getting there from Databa, and a real tap walking HE01 → HE02;
  - every look in every screen;
  - take and put back;
  - every miss line, and both examples done together;
  - no number in any line before the cloth, and no number in a jar seen close up;
  - a reload mid-storm and a reload mid-count;
  - the phone's jar and board buttons.
  - PASS, five runs in a row after two fixes to the test itself:
    - the sweep opened a jar close-up and did not close it;
    - a jar check assumed more than 4 pebbles, but a random seed can give 2 or 4.
- **The numbers:**
  - the game's own rule on 10,000 seeds (in `hethra_test.js`), with every side leading for some children;
  - `python3 -I checks/hethra_numbers_check.py`: PASS.
- **The words box:** `node -r ./checks/said_recorder.js checks/hethra_test.js`, then `node checks/words_box_fit_check.js <folder>`: 147 lines, 0 too tall, at 1180×745 and 820×1180 (box 107 px). `words_box_fit_check.js` now knows `hethra: 'goHethra()'`.
- **Pictures:** `proposals/pictures_hethra_139/`, at iPad sideways, iPad upright and a phone. Seen.

## Not done, or for the main thread

- **The drawn people are simple placeholder figures,** until the HP1 sheet comes.
- **Pictures are screenshots at device scale 1,** not 2.
- **The line "Your people call that a key, I think... We just say hands-down"** uses "key". The facts page says never to say "graph", "chart", "scale", "data", "measure" or "line plot" as a lesson. "Key" is not on that list, and it is said after the child has done it (134.2's way). It is a DRAFT for the story editor.

## Where I stopped (10 December, paused by the main thread)

**Ran and passed:**
- hethra_test (5 runs in a row), the words-box fit, the numbers on 10,000 seeds and the Python check;
- tamber_test (199), chronosia_painted_near, one_screen, small_keyboard, space_hazards, tally_test, story_sample (515), number_pad, tally_phone, class_update, tally_update, tamber_vis_sync, tally_rooms_sync;
- the standards tracker check (6fe0928).

**Open:** `chronosia_painted_test.js` failed in all 3 runs on 139, each a timeout at a `place` after the game is reopened. On the work branch without 139 it failed 1 of 2 (133's comparison). So it may be the same flaky step, or the fourth rooms copy may make it worse.

**Next:** run it 3 times with `goHethra` and `HE_HOST` taken out, to see whether Hethra changes it. Then send "139 ready".
