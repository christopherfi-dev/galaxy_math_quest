# Painted Chronosia, version 126.1: the mended arch and classmates

**Date:** 9 December 2026. **From:** the painted Chronosia builder. **For:** the main thread, then Marc.
**Branch:** `claude/chronosia-painted-2026-12-08`. The game says "Sketch version 126.1". It is for the preview only.
**Starting point:** 126 as the main thread merged it (3994dcc), with its fixes (fee0afd) merged in.
Everything is **[Proposal]** unless it says [Source] or [Built]. Every new line a child reads is **DRAFT**.

---

## 1. The White Arch mended (Marc's KA4-whole)

[Source: Marc's KA4-whole picture, 9 December; the main thread: "Wire it as ROOMS.arch.alt = { flag: 'archWhole', dark: 'ka4w' }".]

**What a child sees**
- Before the arch's find, the broken arch and its fallen blocks show, as before.
- The child answers the arch's lock, and the game says its own line: "The blocks roll back into place. The arch stands again."
- The picture changes at once to the whole arch, with no fallen blocks. The child does not have to leave the screen and come back.
- The grass between the two pillars is open now, so the cadet can walk through the arch. Each pillar's base still blocks the way, as the picture shows.
- The cadet passes behind a pillar correctly, because each pillar has its own front.
- It stays mended after closing the game and opening it again.

**The words** (all DRAFT)
- The arrival line: "The White Arch. It stands whole again." (It said "White blocks lie in the grass.")
- A tap on the arch: "The white arch stands whole. Its curve joins the two pillars. Tiny notches cover one pillar."
- The blocks: once mended, there are no blocks to tap. A tap on that grass walks there.
- If the child still types "look at blocks": "No blocks lie in the grass now. Each one is back in the arch."
- The visible-things list has mended lines for nine things on this screen:
  - the arch, the two pillars, the blocks and the chips;
  - the grass ("Cool earth, and tiny clover roots.");
  - the path ("Behind it, the white arch.");
  - the clouds ("Below them, the white arch.").
- A missing line keeps its own words. The notches are unchanged.

**The notches** (the main thread asked me to check the box [1042,380,1088,560])
- **Found: in 126 the notches never showed.** The game drew them under the pillar's own front copy of the picture (layer 1 against 690). This fault was in 126 as well, not only in 126.1.
- The box also began on the pillar's top (its capital), not on the shaft.
- Now they are drawn on the shaft, from 410 to 575 (box [1044,410,1090,575]), in both pictures, and just above the pillar's front.
- A cadet standing in front of the pillar is still drawn over them.
- I looked at close-ups of both pictures: 9 rows of 10, a row of 4, then the small clock, all on the shaft.

**How it is built** (in the rooms piece, so any room can use it)
- `alt.blocks` and `alt.fronts` take the place of the room's own while the flag is on.
- When a built screen's flag changes, its fronts are made again and its walk grid is rebuilt.
- Every built screen now follows its pictures at once. Before, only the screen the child stood on did; a neighbouring screen caught up when the child arrived, so a child never saw the difference.
- A draw can have `zAlt`, a layer for while the alt picture shows.
- The game tells the piece to refresh whenever the story's state changes (a find, a key, the Bag, the evening).

## 2. Typed looks at finds (a fault found in 126)

- **Found:** typing "look at" a find on its own screen often said "You do not see that here." It happened at the arch, the hollow, the nest, the boat, the sundial and the stump.
- **Why:** the map of squares wanted the find's own square, but the screen stands on a different square.
- **Fixed:** a typed look at a find on its screen now says what a tap on it says, and the cadet walks to it.

## 3. Classmates on the painted screens

[Source: the main thread, 9 December: "build it, as Tally Station does".]

**What a child sees**
- Classmates on the same painted screen are drawn as their own painted cadets, with their names, near where they stand.
- They walk when they move. They are gone when they leave the screen, and they show again when the child follows them.
- In a place it works the same way, and the tower and the top of the tower are told apart.
- A tap on a classmate, or "look at orbit", gives the same words as everywhere else: "Cadet Orbit is here too, on their own job."

**Where they never stand**
- On a find, on a find's stand point, or on a person or creature of the story: they are moved clear, as on Tally Station.
- In the black cave without a lantern, nobody is drawn, because the child could not see them.

**The server is not changed** (0.4.4, on Marc's site)
- The server knows Chronosia only as the map of squares (0 to 20 by 0 to 13) and as the old place names. So a painted game says where it is in those terms.
- **Outside:** it sends the screen's own square, plus where the cadet stands on the screen, as less than half a square away.
- **In a place:** across the screen (0 to 1), and which of the place's screens it is plus the height on it.
- The server keeps one decimal, so a spot is told to about 220 by 125 picture points. The classmate is then stood on the nearest open floor.
- **A game on the map of squares** (an older game, or `gmq-cpaint` off) still works both ways:
  - it rounds a painted classmate to the right square;
  - a painted game shows a classmate from the map of squares on that square's screen.

**The big map** still shows classmates on their squares, as before.

## 4. Marc's answers to findings 1 to 3

[Source: Marc, 9 December: "1) a 2) a 3) yes", through the main thread.] The lock numbers and the answer checks are unchanged. Every new line is DRAFT.

**1. The White Arch** (the picture shows only a few blocks; the lock counts 101 to 498 in each pile)
- The question now opens with the story: "The Council's builders piled up the fallen blocks. The two piles are out of sight. One pile has 366 blocks. The other has 269. How many blocks in all?"
- The look at the arch: "A broken arch of white stone. A few big blocks lie in the grass." (It said "Blocks lie all around.")
- A tap on the blocks: "...They fell from the arch this afternoon. The Council's builders piled up the rest. The two piles are out of sight."
- The blocks in the visible-things list say the same. "look at piles" now finds them.
- Once mended, the look at the blocks: "The grass is plain where the blocks lay, and the two piles are gone. Every block is back in the arch."
- The game's own check caught my first version: one sentence had 13 words (questions keep each sentence to 10 or fewer). It is two sentences now.
- The lock's own open line already agrees: "The blocks roll back into place. The arch stands again."
- To check: the question still begins with the game's own "Every block has its place. First you must count them." A child counts the piles by adding, not by looking. If Marc wants the word "count" gone there, it is one line.

**2. The Hollow Tree** (the picture shows 7 clocks; the lock is a "groups of" question)
- Looking in: "You look in. A few tiny clocks hang like fruit. Most hang higher up the trunk, out of sight."
- The question: "Up there, they hang on branches. There are 9 branches. Each has 7 clocks. How many clocks in all?" My first try said "out of sight" twice in a row, so I shortened it.
- A tap on the hollow, and the clocks, the hollow and the tree in the visible-things list, say the same: a few can be seen, and most hang higher up.

**3. The great clock:** 6:10 after the day turns, as built. Its close-up line is approved. No change.

Pictures of both questions at three sizes: `proposals/pictures_chronosia_painted_126_1/` (`arch_lock_*`, `hollow_lock_*`).

## 5. Tests

**New**
- `checks/chronosia_painted_near_test.js` (about 3 minutes; the real PHP server 0.4.4, four pretend iPads). It checks:
  - classmates on the same screen and on other screens;
  - a place (the Council Hall), and the tower against the top of the tower;
  - clear of a find's stand point, and nobody in the black cave without a lantern;
  - a tap and "look at orbit";
  - a game on the map of squares, both ways;
  - pictures at three sizes.
- `chronosia_painted_test.js` section J (14 checks): the mended arch, as listed in section 1, kept after closing and opening the game.

**Changed:** `chronosia_visible_check.py` checks the mended lines by the same rules as the others. `chronosia_vis_sync.py` carries them into the game.

**Passed**
- On 126.1 before Marc's answers, three lanes:
  - the painted tests: `chronosia_painted_test` (235 checks) and `chronosia_painted_near_test`;
  - the Chronosia tests: `chronosia_test`, `chronosia_story_test`, `chronosia_links_test`, `case_test`, `finds_test`, `lantern_chain_test`, `time_wisps_test`, `false_endings_test` and `chronosia_walk_test`;
  - the rooms tests: `rooms_test`, `rooms_dress_test`, `rooms_alive_test`, `rooms_life_test`, `rooms_doors_book_test` and `rooms_stardust_walk_test`;
  - the near tests: `near_tile_test`, `near_places_test` and `near_crowd_test`;
  - the layout and play tests: `tally_test`, `tally_look_test`, `story_sample_test` (375 checks), `moved_box_test`, `one_screen_test`, `still_picture_test`, `small_keyboard_test` and `tap_words_test`;
  - the sync and number checks: `tally_rooms_sync.py`, `chronosia_vis_sync.py`, `chronosia_visible_check.py` and `parse_check`.
  - `setMates` is still 2.
- After Marc's answers: `chronosia_painted_test` (235), `chronosia_test`, `chronosia_story_test`, `chronosia_links_test`, `standards_build_clock_test`, `rooms_test` and `chronosia_walk_test`.
- `finds_test` failed once: **the game's own check** found the arch question's 13-word sentence. I fixed it, and it now passes.
- After that fix: `finds_test`, `chronosia_visible_check.py`, both syncs and `parse_check`.

**Not run**
- `class_update_test`: it compares the class copy with the new copy, before the class link changes, which is your step.
- The battle, server, live, Voltara, Xylophora and Tally-jobs tests: this work doesn't touch them.
- `near_test` and `near_line_test`: they cover other places; Chronosia's map and places are covered by `near_tile_test`, `near_places_test` and the new test.
- A real iPad, and WebKit (Safari's engine).

**Shortcuts**
- The classmates test uses the server on this machine (PHP's own web server), not Marc's site.
- The tests' classmates stand still while they are checked. Walking between spots is the rooms piece's own, as on Tally Station.

---

## 6. Version 126.2: classmates clear of story people

[Source: the main thread's review of 126.1, 9 December: "classmates stand inside story people".]

**The fault:** in the 126.1 pictures, Cadet Lyra stood in front of the coral and teal runners, and Cadet Nova in front of the peach runner. The game kept a classmate's feet off a person's box, but not their whole picture.

**The fix**
- A classmate is stood only where their whole picture is clear of every story person or creature shown on that screen right now.
- That covers the runners, the baker and the family, the children, the climber, the cougar, the hatchling, the digger and the others.
- If they are not clear, the game stands them on the nearest open floor that is.

**The check** (in `chronosia_painted_near_test.js`)
- On Tower Square, on each of the three iPads, no classmate stands in front of or inside a runner.
- On every screen with story people (15 screens), Orbit is sent to stand on up to three of them, 17 spots in all. Each time, Nova sees Orbit clear of every one.
- PASS.

**Still true, not changed (a limit to know)**
- A classmate who moves walks to the new spot in a straight line, as on Tally Station. On the way, they can pass in front of a story person for a moment.
- **Options:** (a) leave it; (b) make a classmate step straight to the new spot when the line crosses a person. Option (b) changes the shared rooms piece, so the painted rooms thread would be told.

**Tests on 126.2:** `chronosia_painted_near_test` (with the new checks) and `chronosia_painted_test` (235 checks) pass. `parse_check` passes. The results of `near_tile_test` and `near_places_test` are in the send-back.
