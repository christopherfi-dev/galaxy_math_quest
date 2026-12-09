# Painted Chronosia, step 2: version 126, for the preview

**Date:** 9 December 2026. **From:** the painted Chronosia builder. **For:** the main thread, then Marc.
**Branch:** `claude/chronosia-painted-2026-12-08`. The game says "Sketch version 126". **The class link is not changed**; the main thread puts 126 on the preview.
Everything is **[Proposal]** unless it says [Source] or [Built]. The plan: `design/chronosia/STEP2_PLAN.md`.

---

## 1. What a child sees now

- **Chronosia is painted.** Landing puts the cadet on the painted Landing Field. Every screen of the board walks, with the ways out as on the board, the ford (Marc's choice), and the places you step into. The map of squares is gone from the picture box; it is **the big map** (Marc's choice), opened with the HERE word "map" or by typing `map`, and closed with Back. It still shows the mist and the cadet's square.
- **Every task, find, lock and clue is at its place on its screen.** A tap looks (the game's own words). A thing that asks for help gets one button in its own verb (section 4), and it opens the same task as before: the same numbers, the same answer checks, the same lines.
- **People and creatures are where the story puts them,** and change with it: the runners wait in Tower Square until the day turns, then go home; the children come out in Tick Lane; the baker and the family meet at the Hollow Tree; the digger sits in the sun; the cougar leaves its rock for the portal once it has its key; the tin box lies on the grass once the boat's knots are untied; a hatchling sits by the nest; the broken lantern and the Long Spring go when taken.
- **The day turns:** Marc's six evening pictures, and the game's dusk on the other screens. The great clock reads 5:04 until then.
- **The cave is black** past the daylight until the cadet carries the lantern (rule R18); the tide table, the gear door, the workshop, the bolt, the Lamp Room and the stone door out work as before.
- **Typed words still work:** directions follow the screen's ways out (`go east`); `go to tower` takes the child to that screen; `look under`, `look behind`, `look in` answer from the visible-things list; `fly` leaves from any screen outside (no ship is drawn: Marc, 9 December).
- **The boat** (Marc, 9 December): a tap shows the time spell; its knots still untie (the key trail); then it drifts back to its post, still held; afterwards Marc's level-six line.

## 2. How it is built

- **The rooms piece is a factory** (`GMQRoomsMake`): the game runs one copy for Tally Station and one for Chronosia, in the same picture box (each shows its own stage). Shared-code changes, told to the painted rooms thread and the Stardust builder: light-filter ids per copy; the stage tagged with its world; **screens built only when needed** (the one the child is in and the ones next to it; the others are let go, so an iPad never holds all 28 pictures); the clock windows' text and the wisps from the host; a screen already built takes its evening picture when the day turns.
- **The game's Chronosia stays the model.** Each outdoor screen stands for a map square (the big map's "you are here", and the mist it clears). A find is used from its own stand square, so the game's own checks hold. A place is the same CSC place (Cougar Rock is the Cave Mouth's rock; an old save standing "at Cougar Rock" opens on the Cave Mouth). The code: `CHRONO PAINTED` in the game file.
- **The visible-things list is in the game** (`CVIS`, 133 KB, synced by `checks/chronosia_vis_sync.py`): typed looks, and a tap on a painted thing that is not a task.
- **Saves:** the screen and the cadet's place on it are kept in `C().pr`. A save from 124.21 or 125.1 opens on the screen of its square or in its place.

## 3. Lines for the main thread (every one DRAFT)

**Leaving, with no ship on the screen** (Marc, 9 December):
- typed `fly` (any screen outside): the game's own "You lift off from Chronosia..."; inside a place: "Step back outside first."
- `look ship`: "Your ship waits up above the stripes of sky. When you are ready to leave, type fly."
- `leave` outside: "To leave Chronosia, type fly."
- the hint when all is done: "Every job on Chronosia is done. You can still catch time wisps by the river. Or type fly to leave."
- the HERE words: "map: the big map", "fly: fly away".

**The boat** [Source: Marc, 9 December: "the boat is tied by a time spell. [When your] Engine Core reaches level six, come back and see if you can break it."]:
- before the find: "A little wooden boat, tied to a post in the water. The air round it shimmers, and it does not bob at all. A time spell holds it to its post. Its ropes are tied in knots."
- the find's open line: the game's own ("You say {n}. The knots fall loose. The boat bumps the bank. A tin box rolls onto the grass."), then: "Then the boat drifts back to its post, as if something pulls it. The time spell still holds it."
- after: "The little boat is back at its post. The time spell holds it there. When your Engine Core reaches level six, come back and see if you can break it."
- ringPost: "A short wooden post stands in the water, nearer the far bank. Off the ford, the river is deep and slow. You cannot reach it from here." (not changed in the code; yours to place)

**No he or she** (decisions 4 and 13; the code still has the game's words):
- the Quake Station: "A Watcher stands by a thick log book. Beside her is a tall machine..." → "The Watcher stands by a thick log book. Beside the desk is a tall machine of brass coils: the Time Stabilizer."
- the Watcher's last nudge: "The Watcher shakes her head." → "The Watcher shakes a tired head."
- the baker (the test page's line, fixed): "The baker has carried a round loaf here. It is still warm. 'Now the evening is ready too.'"

**Words the picture can't show** (decision 12; not changed): the workshop's "Gears turn on every wall." → "Gears cover every wall, still and dusty." Drawn instead (no word change): papers on the round table, the note on the meter's post, the tin box's number lock, the spring's label, the portal's dial.

**Each find's own verb** (new labels): Kneel by the burrow; Touch the water; Read the stone; Look into the hollow; Warm the eggs; Try to lift a block; Look at the rings; Read the log book; Read the notice; Talk to the climber; Read the portal's log; Study the big map; Read the dial; Read the words round its edge; Untie the knots; Try the lock; Open your casebook. Places: Talk to the Keeper; Set the clocks; Talk to the Watcher; Tap the glass; Open the log; Use the Stabilizer; Open the book; Talk to Sara (Tim, Alex, Zara); Sit down at the table; Read the timetable; Touch the bark; Talk to the tortoise; Wade in; Pick up a warm stone; Wind its clock; Try something from your Bag (the cougar's keyhole: a clear secret); Pick it up (the broken lantern); Read the wall; Go down the passage; Step into the dark; Turn a tiny gear; Find the cougar's plan; Take the spring; Look in the coat's pockets; Slide the bolt; Taste a fruit; Dig in the ring. A wrong thing at the cougar: "You hold up the {thing}. The cougar sniffs it, and looks away."

## 4. Found while building (for you or Marc)

1. **The White Arch's blocks and its lock** [Conflict]. The lock asks a sum of two piles of **101 to 498 blocks each** [Built: FLOCK sum]. KA4 paints about eight big blocks on the grass. A child who counts the painted blocks gets a number far from the question's. Options: (a) the question's words say the blocks were carried off and piled out of sight ("the Council's builders stacked the fallen stones in two yards"); (b) small stones, not blocks, in the words; (c) a different lock for the arch (the story thread's). The mended picture (Marc's KA4-whole) swaps in by a flag once it comes (`C().pr.archWhole`, `ROOMS.arch.alt`).
2. **The Hollow Tree's clocks and its lock** [Conflict, the same kind]. The lock asks "There are 6 branches. Each has 6 clocks. How many clocks in all?" (2 to 9 of each) [Built: FLOCK times]; KB1 paints seven tiny clocks in the hollow, which the game draws ticking. A child who counts sees 7. Options as for the arch: the words say most clocks hang out of sight, higher up the trunk; or the game draws the task's own number of clocks while the task is open.
3. **The great clock after the day turns** [Proposal]: it shows 6:10 (just after the seventh quake, 5:34 to 6:09) and its close-up says "It runs again. Tick, tock." (DRAFT). Tick Lane's door clocks follow it (rule R12). Marc may want a different time.
4. **Classmates on Chronosia** (124.18) were drawn on the map of squares; on the painted screens they are **not drawn yet**. The piece can show them (as on Tally Station); the game must place each classmate on their painted screen. Not built in 126.
5. **Two sundials, the tin box's drift, story things not painted** (decisions 3, 10, 14): unchanged, as you asked.

## 5. Tests

**New**
- `checks/chronosia_painted_test.js` (221 checks, in the spirit of `story_sample_test.js`):
  - landing at three sizes, and all 70 ways out walked in the game (the shut ones answer until the story opens them);
  - every find tapped where it lies, with its verb, and its task opened and answered with the game's own `fQ`;
  - the key trail (sundial, boat, tin box), the places, the day turning, typed words and the big map;
  - closing and reopening, old saves from 124.21 and 125.1 at five stages, and the moved box.
- `checks/chronosia_walk_test.js`: the furniture check the painted rooms thread asked for (every stand and every way out can be reached on foot; nobody stands inside a thing).
- `checks/chronosia_vis_sync.py`: the game's `CVIS` is the visible-things list.

**Changed, and why**
- The tests of the map of squares and its model now switch the painted view off (`gmq-cpaint`), because they walk the map of squares. The model they check is unchanged. Painted Chronosia is checked by the new test. They are `chronosia_test`, `chronosia_story_test`, `chronosia_links_test`, `case_test`, `finds_test`, `lantern_chain_test`, `time_wisps_test`, `near_tile_test`, `false_endings_test`, `standards_build_clock_test`, `standards_build_stretch_test`, `music_wire_test`, `tap_words_test` and `small_keyboard_test` (its Go buttons on Chronosia's map).
- `story_sample_test`: an old save must open "in 125 or later" (it asked for 125; the game now says 126).
- `rooms_test`: the board route; the cave now leads into the dark cave.
- `rooms_sheet_cut.py`: KQ1 and KQ2 (the papers), and the mirrored keeper_back.

**Passed** (on 1b5689d; the merge of `claude/charming-darwin-bm6rjs` brought no change to the game, the rooms piece or the checks):
- the painted tests: `chronosia_painted_test` and `chronosia_walk_test`;
- the rooms tests: `rooms_test`, `rooms_dress_test`, `rooms_alive_test`, `rooms_life_test`, `rooms_doors_book_test` and `rooms_stardust_walk_test`;
- the Chronosia tests: `chronosia_test`, `chronosia_story_test`, `chronosia_links_test`, `case_test`, `finds_test`, `time_wisps_test`, `lantern_chain_test` and `false_endings_test`;
- the near tests: `near_tile_test`, `near_crowd_test` and `near_places_test`;
- the layout and play tests: `moved_box_test`, `one_screen_test`, `small_keyboard_test`, `still_picture_test`, `tap_words_test`, `tally_test`, `tally_look_test`, `station_playthrough_test`, `story_sample_test` (375 checks), `standards_build_clock_test`, `standards_build_stretch_test` and `music_wire_test`;
- the number and sync checks: `tally_rooms_sync.py`, `chronosia_vis_sync.py`, `chronosia_visible_check.py`, `upgrade_numbers_check`, `chronosia_t1_check` to `chronosia_t4_check` and `parse_check`.
- `setMates` is still 2 in `docs/rooms/index.html`.

**Found by the tests and fixed**
- My change for "papers above the table" had turned the end of one line into a comment, so **no screen with drawings could be built**. `chronosia_painted_test`, `rooms_test` and `rooms_dress_test` caught it. It is fixed, all three were run again and pass, and the play pictures were made again after the fix.

**Not run**
- `class_update_test`: it needs the class copy and the new copy (it runs before the class link is updated, which is the main thread's step).
- The rest of the full set: battle, server, live, Voltara, Xylophora, small worlds and the other Tally jobs tests. This work touches only Chronosia and the rooms piece.
- A real iPad, and WebKit (Safari's engine). All runs are on Chromium on Linux.

**Shortcuts**
- `music_wire_test` checks Chronosia's music on the map of squares. With the painted view on, I did not check by ear that the Chronosia music still plays.
- Two lanes ran side by side. No test failed only for timing.
