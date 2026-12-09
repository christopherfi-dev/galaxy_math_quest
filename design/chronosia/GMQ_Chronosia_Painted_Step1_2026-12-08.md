# Painted Chronosia, step 1: the whole world on the test page

**Date:** 8 December 2026. **From:** the painted Chronosia builder. **For:** the main thread, then Marc.
**Branch:** `claude/chronosia-painted-2026-12-08`. **The game is not changed in step 1** (see section 7 for the one exception the
handoff itself asks for: the rooms piece is copied into the game file, where Chronosia's rooms are never built).
Everything is **[Proposal]** unless it says [Source] or [Built] (in the class game, 124.21).

**Try it:** `docs/rooms/?world=chronosia` (on GitHub Pages: `rooms/?world=chronosia`). Add `&debug=1` to see the walk maps.

---

## 1. What is done

- **Every screen walks.** All 19 outdoor screens, the 7 places you step into, and the tower top's view: 28 rooms on the test page
  (the Rapids has two: its near bank and its far bank, one picture). Each has its own walk map, measured on Marc's picture.
- **The ways out are the board's** [Source: the prompt book's boxes, which Marc ran, 29 and 30 November]. The test-only joins are
  gone (Tower Square to the Portal Terrace, Tick Lane to Tower Square, the Portal Terrace to Tower Square). The picture of each
  screen, with its walk map, ways out and taps, is in `pictures/` (section 9).
- **The people and creatures stand where the story puts them** (section 3).
- **The faces Gemini painted blank are drawn by the game** (section 4): the eight clocks, the great clock at 5:04, Tick Lane's door
  clocks, the birth clocks, the danger meter's needle, the signs and boards (as faint writing), the notches, the count stone,
  the makers' marks, the quake roll, the Stabilizer's dials, the eggs in the nest.
- **The day turns** on the test page's Evening switch: Marc's six evening pictures (KD2, KB2, KN2, KB1, KB4, KP8); the game's dusk
  on the other screens; the runners go home, the children come out, the baker and the family meet at the Hollow Tree, the digger
  sits in the sun.
- **The visible-things list:** `design/chronosia/chronosia_visible_things.json` and `.md` (section 5).
- **New tools:** `checks/chronosia_make_images.py` (the screens at the test page's sizes), `checks/chronosia_visible_check.py`
  (the list against the page and its rules). `checks/rooms_sheet_cut.py` now cuts KQ1 and KQ2, and mirrors the Keeper's back view.

## 2. The board, as built

```
                west                                                        east
   row A   KA1 Mountain Foot - KA2 Quake Hill - KA3 Meter Wood - KA4 White Arch - KN3 Lookout
              |                  |                 |                |
   row B   KN2 Tick Lane - KB1 Hollow Tree - KB2 Tower Square - KB3 Chart House - KB4 Council Hall
                             |                  |                 |                |
   row C   KN1 far bank - KC1 Bridge - KC2 River Walk - KC3 Tin Box Bank - KC4 Portal Terrace
                             | (the bridge)                                       : (the ford: Marc's choice)
   row D   KN1 near bank - KD1 Still Pool - KD2 Landing Field - KD3 Cave Mouth - KD4 Ring of Stones
   places  KP2 Quake Station (KA2's door) · KP4 Tortoise Grove (KA3's gap) · KP1 Clock Tower (KB2's door) → KP8 the view (the stair)
           KP3 Council Hall (KB4's door) · KP5 Dark Cave (KD3's cave) → KP6 Workshop (the gear door) → KP7 Lamp Room (the small door)
           → out by the stone door to KA4
```

- **Ways out on each screen** (edges and doors): KA1 3 (east, south; the trail up the mountain is the climb, a task, not a walk);
  KA2 4; KA3 4; KA4 4 (with the stone door, open once unbolted); KB1 4; KB2 5; KB3 4; KB4 4; KC1 4; KC2 3; KC3 3; KC4 3 with the
  ford, 2 without; KD1 3; KD2 2 (west, east; the ship: see 6.5); KD3 3; KD4 2 with the ford, 1 without; KN1 near 1, far 1; KN2 1;
  KN3 1.
- **Ways the story holds shut** (each has its own words when shut; the test page's "Locked ways" switch opens them, for testing):
  the cave needs a light; the gear door needs its turns; the small door's bolt is on the workshop side; the tower stair opens when
  the eight clocks are true [Built: CSC tower door]. In the game, `HOST.shut` decides (step 2).
- **Tick Lane's back and down paths, and the Lookout's path down** are painted, but the board has nothing there. Each is a tap with
  words saying why it goes no further (the lane's other houses are shut; the cliff path stops at a drop). See 6.7.
- **The Rapids' stones:** found by exploring, crossing them is still the story thread's [Source: story 14]. The far bank is
  reached from the Bridge's west path; the near bank from the Still Pool. The stones are a tap on both banks.

## 3. People, creatures and things, at their story places

| Where | Who or what | Sheet | When |
|---|---|---|---|
| KA1 Mountain Foot | the old climber | KQ3 | always |
| KP1 Clock Tower | the Tower Keeper; the pendulum, hanging still (rule R14) | KQ1, KX7 | always |
| KB2 Tower Square | the eight runners, waiting for the evening time | KQ3 | while the day is stuck |
| KP2 Quake Station | the Quake Watcher, by the log book | KQ1 | always |
| KP3 Council Hall | Sara, Tim, Alex (with the robot dog), Zara, round the table | KQ2 | always |
| KP4 Tortoise Grove | the Temporal Tortoise | KX1 | always |
| KB1 Hollow Tree | the family with the newborn; the baker with her loaf | KQ4 | the family always; the baker after the day turns |
| KN2 Tick Lane | the cat asleep on a step; four children | KX4, KQ4 | the cat always; the children after the day turns |
| KD2 Landing Field | the digger: peeks when the burrow is tapped; sits in the sun after the day turns | KX4 | |
| KD3 Cave Mouth | the Clockwork Cougar on Cougar Rock | KX2 | (in the game, until it goes on guard) |
| KC4 Portal Terrace | the cougar on guard | KX2 | later |
| KD4 Ring of Stones | the Clockmaker's boat at the post, far out in the deep water; a hatchling by the nest | KX6, KX1 | the boat always; the hatchling later |
| KC3 Tin Box Bank | the tin box on the grass | KX5 | later (after the boat) |
| KP5 Dark Cave | the broken lantern, in the daylight by the way in | KX5 | until it is taken |
| KP6 Workshop | the Long Spring on the bench | KX5 | until it is taken |

- **Every creature and person is clear of every way out, their tap comes before the ground's, and the cadet does not stand in
  front of them** where it stops (`checks/rooms_dress_test.js`, extended to every screen). One fix found by eye: the cadet first
  started in front of the Hollow Tree's family.
- **The Keeper's back view is mirrored** (his keys were on the wrong side) [Status note 4B]. The Watcher's and the Council's
  views are as painted.
- **Fixed after the helpers' read:** the broken lantern was behind a gate that needed a light; the story puts it in the daylight
  by the cave's way in. Now the Cave Mouth leads into the Dark Cave at once; the game draws the dark past the daylight (rule R18)
  until the cadet carries the lantern. The Rapids' stone tap was off the painted stones (it sat at 380 to 545 across; the stones are
  at 550 to 760): moved. The tower top's taps were measured on the wrong scale: re-measured. The boat sat on the near bank's grass:
  now in the water by the post. The cadet started in front of the tin box: moved.
- **Not placed, on purpose:** the rope and hook (Task 16's throw, a task to build); the capsule (it is at the top of the mountain,
  in an earlier year: not a screen); the glow stone (Voltara); the key (inside the tin box); the map (Sara carries it); the bottle
  (at the bottom of the pond: a find); the fruit (painted on the TimeTweak tree; the cut-out is for the Bag); the warm stones
  (painted at Cougar Rock).

## 4. Faces the game draws

| Screen | Face | What the game draws [Proposal] |
|---|---|---|
| KP1 | the eight round clock frames (blank) | each clock's own reading in a small window of number wheels: 3:67, 12:15 ... [Source: Marc's eight clocks]. See 6.1. |
| KB2 | the great clock (blank, 12 hour marks) | the hands at 5:04 and the 48 minute ticks (built 29 November) |
| KN2 | six door clocks (painted with hands) | a blank face, the ticks and 5:04 (built 30 November) |
| KB1 | seven tiny clocks in the hollow (painted with hands) | a fresh face each, with hands that move, each at its own time (rule R21) |
| KA3 | the danger meter (blank) | the needle, well past half. The reading is the case's clue, so step 2 takes it from the case |
| KA2 | the sundial (no shadow) | nothing while the day is stuck; the shadow once its find is done |
| KA1, KB4, KP3 | the sign, the notice, the case board, the timetable | faint lines of writing, and a pinned note on the case board. A child reads the words in the close-up (the game's) |
| KP3 | Sara's long history board | a line with two marks only: the portal (Year 184) and now (Year 267) [story 2d] |
| KA4 | the standing pillar | the notches: 9 rows of 10, and 4, then a small clock [story 2d] |
| KC4 | the count stone (smooth) | rows of carved numbers, the last one worn smooth. Step 2 carves each child's numbers |
| KP2 | the paper roll (blank); the Stabilizer's two dials (blank) | six wild lines, then calm; the dials marked ON and OFF, not set |
| KP6 | three pinned papers with faint lines; the stone panel (blank) | the three covered blank [Status 4B]; six makers' marks, a tally beside five [story 2d] |
| KD4 | the empty nest | a heap of pale eggs, until they hatch. Step 2 lays the task's own number |
| KC2 | the river | the time wisps, drifting low over the water; a tap catches one [Built: catching wisps] |

**Nothing gives an answer away:** no face shows a number a task asks for. The count stone's last row is smooth; the nest's eggs are
a heap, not a count the lock asks for (step 2 must check this again with the real number); the sign's height is read in the
close-up, where the climb problem gives it anyway.

## 5. The visible-things list

`design/chronosia/chronosia_visible_things.json` (the data) and `.md` (how to read it, the counts, the conflicts). Every tap on
every screen is in it. Every thing answers look at, under, behind and in. **Every line is a DRAFT** for the main thread.
Checked by `python3 -I checks/chronosia_visible_check.py`: every tap and cut-out covered; no answer only "nothing"; no sentence
more than five times; no line names the maths or the game; at most two buttons; a clear secret never names its item.

## 6. Decisions found (options, with what each costs)

1. **KP1's eight clocks are round, but their readings cannot be shown with hands** (3:67, 14:75, 25:00: rule R11, the wheels
   slipped). Today's task shows them as digits [Built: startClocks].
   - (a) **The game draws a small window of number wheels in each round frame** (on the test page now). Costs nothing more. A child
     sees the impossible times on the wall, as the words say. *My pick.*
   - (b) A Gemini redo of KP1 with digital clocks. One picture; the room would lose its old look.
   - (c) Blank faces on the wall; the readings only in the task. Then the words "Some show times that cannot be" name something
     the child cannot see.
2. **The White Arch "stands whole" after its find** [Built: FINDS arch, done], but KA4 is painted broken.
   - (a) Gemini paints KA4 with the arch whole (one picture, lined up with KA4, as the evening copies were).
   - (b) The words change: the blocks are stacked in their places, ready (a story change: the story thread's).
   - (c) Leave it: the words and the picture disagree after the find (breaks Marc's rule of 2 December).
3. **Two sundials** [Conflict]. The game has the sundial on Quake Hill (a find with a lock) [Built: FINDS sundial, at (5,3)] **and**
   one dug up in the ring of stones (`cDig`, `cDial`) [Built]. The story's 2d has one, in the ring. KA2 paints one on Quake Hill;
   KD4 paints an empty ring.
   - (a) Keep both; the game draws the dug-up dial in the ring (a cut-out is needed: none on any sheet).
   - (b) One sundial only, on Quake Hill, and the ring's dig finds something else (the story thread's).
4. **The Quake Watcher is "her" in the game's words** [Built: CSC quake, q7Nudge]; **Marc's KQ1 draws a man.** Either the words
   say "the Watcher" (no he or she), or the KQ1 Watcher is redrawn. The list uses "the Watcher".
5. **No ship on the Landing Field.** "Your ship" is a place on today's map [Built: CPL S]. KD2 was painted with no ship. Options:
   a cut-out of the cadet's ship (the mission ship's picture from Tally Station, if Marc likes it on grass), or a new Gemini sheet.
6. **Load: build one screen at a time in the game.** The test page builds all 28 rooms at once: 7 MB of pictures at iPad size
   (2.5 MB at the small size), plus about 4 MB for the eight cadets' cut-outs. One screen and its pieces is 0.3 to 0.9 MB (table in
   section 8). In the game (step 2), the piece should build only the screen the child is in and the screens next to it.
7. **The painted paths that lead off the board:** Tick Lane's back and front, the Lookout's path down. Taps that turn the cadet back
   (as now), or new screens later (the story thread's).
8. **The ford: decided** [Source: Marc, 8 December, late: "I agree"]. Built on (section 7). The test page keeps a switch only to test.
9. **The old map of squares: decided, keep it as the big map** [Source: Marc, 8 December, late]. Step 2. On the test page a
   "Where am I?" button says the screen's name, its board code and its ways out.
11. **KD4's river is a narrow stream, so the boat looks reachable** [Conflict, found while checking the ford]. Measured on KD4: the
    water runs from about 525 to 595 down the picture (70 units, where a cadet standing there is about 135 tall: roughly a metre
    of water). The post stands in it at x 1570, a little nearer the far bank (about 25 units) than the near one (about 45). The
    game's words, "far out in the deep water", and Task 16's hook throw both want a boat clearly out of reach.
    - (a) A Gemini redo of KD4 with a wide river at the back (one picture; the ford, the wheel and the nest stay where they are).
    - (b) The words change: the water is deep and the bank crumbles at the edge, so a child cannot step close (true to nothing in
      the picture, so weaker).
    - (c) Keep it, and let Task 16 be a short throw (the maths does not need distance). The cheapest; Marc decides if it reads right.
12. **The faces the helpers found unpainted** (the game's words name them, the pictures do not show them): the portal's dial
    and "log book hanging beside it" (KC4 has a book on a stand: the list treats it as the log); "papers wait on" the Council's
    round table (painted bare); a "note" on the danger meter's post; the tin box's "number lock" (KX5 draws a plain catch); the
    spring's "label"; "gears turn on every wall" in the workshop (painted still). Each is in the list's `note`. Step 2 either draws
    them or changes the words (the words are the story thread's).
13. **People drawn differently from the words** [Conflict]: the climber stands (the words said "sits": fixed); the baker reads as
    a man in KQ4 while the story says "her"; the Council's eyes on KQ2 (Sara 3, Alex 2, Zara 3) differ from the game's data (2, 3, 2).
14. **Story things neither painted nor drawn** (Proposals, from the helpers): the valley plates under the eight clocks and the
    year wheel at the tower top (story 2d); the Keeper's rope to the great clock (after the clocks, before the quake); a glint in the
    grove's pond until the bottle is found; the leaf that never lands on the pond.
10. **The tin box rolls onto the grass at C3, upstream of the boat at D4** [Conflict, small]: the river is slow in the east and
    runs west to east (R2), so the box would float away from C3, not to it. The words could say the box washes up "by the bank" at
    D4, or the box is placed at KC3 by the boat's drift and the river's direction is not named. The story thread's.

15. **Two story calls the painted rooms thread asked me to lay out, not decide** [Proposal]:
    - **Can the cadet step over the Ring of Stones' low ring?** Now yes: the ring is a tap, and the floor runs through it. Keeping
      it walkable costs nothing; blocking it makes the cadet walk round (and the dig, if it stays there, needs a stand point inside).
    - **Where each found thing lies:** section 3's table is my placement, from the game's map squares and the story's 2d. Each
      is one line of data to move.
16. **ringPost's words, DRAFT for the main thread** (I have not changed them): now "A short wooden post, far out in the deep
    water. Off the ford, the water is deep and slow. You cannot reach it." True to KD4: "A short wooden post stands in the water,
    nearer the far bank. Off the ford, the river is deep and slow. You cannot reach it from here." (See decision 11: the river is
    narrow, so "far out" overstates it.)

## 7. The ford: what I see

[Marc's decision 3, decided 8 December: the ford. The story thread's condition: "If the pictures cannot keep the ford clearly away from the boat, the corners stay
short."] Measured on KC4 (Marc's redo, its sky softened) and KD4 (Marc's redo):
- **KC4:** a shelf of flat stones crosses the river on the left (x 300 to 700 of 2000), down off the bottom edge. The portal, the
  count stone and the book are on the right (x 1200 to 1770). No boat on this screen.
- **KD4:** the ford crosses the river at the back left (x 600 to 900). The boat's post stands far out in the water on the right
  (x 1570), beside the water wheel (x 1320 to 1450). **About 700 units apart: a third of the picture.** The boat (KX6) is placed at
  the post.
- **So yes: the pictures keep the ford clearly away from the boat**, and the main thread saw the same. **Marc chose the ford**
  (8 December, late). It is built: C4 has 3 ways out, D4 2. The test page's Ford switch is kept only for testing.
- **The main thread asked me to check the post.** It cannot be reached: the walk map stops at the near bank's edge, and the post's
  tap says "You cannot reach it from here." But the river at KD4 is narrow, so a child may feel it is close: decision 11.

## 8. Load size (measured on the files; nothing has run on an iPad)

| Screen | Picture (iPad, 2360 wide) | Its pieces (people, creatures, trees, sky life) |
|---|---|---|
| a quiet outdoor screen (KA3, KC2) | 220 KB | 220 KB |
| Tower Square (eight runners) | 343 KB | 581 KB |
| Tick Lane | 324 KB | 331 KB |
| an inside place (KP1, KP2, KP6) | 230 to 310 KB | 30 to 60 KB |
| the tower top (KP8) | 312 KB | none |
| **all 28 at once (the test page)** | **7.0 MB** | **about 1.5 MB** |

The cadet's cut-outs (all eight cadets, all views) are 3.9 MB; one child needs one cadet. A phone or a small iPad window uses the
1180-wide pictures (75 to 125 KB each). **Check on Marc's iPad:** the first screen's time to show, and the walk across two screens.

## 9. Pictures

`proposals/pictures_chronosia_painted_2026-12-08/`: for each screen, one picture with three views: iPad sideways with its walk map
(green: the floor; red: where the cadet cannot stand; yellow: each tap and its stand point), iPad upright, and a phone. Also the
evening and the "later" states of the screens that change.

## 10. Help after a miss: each Chronosia task's example now, and how it would work [no task is changed in this job]

[Marc, 8 December: help after a miss, choice A.] Today:

| Task | Its example or help today [Built] | After a miss (Marc's choice A) [Proposal] |
|---|---|---|
| The eight clocks (KP1) | an open sheet; a wrong sheet gets a count; three nudges from Hint | as now, plus "Show me" after two misses: one slipped clock on smaller numbers (a reading like 1:65), set together: the game turns the 60, the child carries the 1 to the hour, the child writes the rest |
| The seventh quake (KP2) | an open problem; nudges from the Watcher; three charges | as now; after two failed tries, the Watcher works one gap with the child on the first two quakes, then back to the seventh |
| Who goes where, the Council's day (KP3) | open sheets; nudges from Sara | as now; "Show me": one member's rule against one page, together |
| The sleepy tortoise (KP4) | a hint after a miss ("Count on to 4:00 first...") | already after a miss. Add what the answer did ("That is 4:70. A clock turns at 60.") before the hint; "Show me" an example on a different nap with smaller numbers |
| Wind the cougar (KD3) | **the Clockmaker's scratched clock, a worked example, BEFORE the third winding** | the third winding first; after a miss, what the answer did (`hintAt`); after a second miss or "Show me", the scratched clock done together: the game reads the hour, counts the first five minutes with the child, the child finishes |
| The flooded passage (KP5) | **a finished example (the bridge gate) shown first** | the table and the question first; after a miss, where the child's step-in time puts them (already said: "the water comes in"); after a second, the bridge gate done together |
| The gear door (KP5) | **a finished example (the wheel toy) shown first** | first try alone (the wheels turn as many times as the child says, so a miss shows itself); after a second, the toy done together |
| The mountain climb (KA1) | the climber's candle and snail story, told before; nudges | the story stays (it is the climber's, and it is the idea, not the numbers); the table is done together after a miss |
| The finds' locks (hollow tree, nest, arch, burrow, stone, sundial, boat, tin) | "That is not it. Read it again." No example | after a miss, what the answer did (for the nest: "That puts 5 eggs in each pit: 35 eggs. There are 42."); after a second, an example on smaller numbers, together |
| The case (KB4) | nudges from the board | as now |

## 11. What could prove this wrong

- **No iPad has run it.** The walk maps and sizes are checked by code and by eye on screenshots; finger taps on small things
  (the hut's sign, the notice post, the stone door far back on KA4) may be too small at phone size. The stone door is 95 x 90 units:
  on a phone that is about 18 x 17 points. Check it on Marc's iPad.
- **The inside places' sizes are set by eye** (one piece of furniture each). The Council Hall's first size made the cadet look too
  big beside the chairs; I lowered it. A child may still feel the Lamp Room's cadet is large.
- **Eight runners in Tower Square crowd its left side.** They had to stay clear of five ways out and two benches. If Marc finds it
  busy, four could wait inside the tower (with a cost: they would stand in front of the clock board).
- **The visible-things lines were drafted by three helpers** from one brief, then merged and checked by me and by the checker.
  The checker cannot tell a dull line from a good one; the main thread should read a few screens aloud.

## 12. Tests: which ran, and which did not

See the send-back message and `checks/RUN_ALL.md`. Step 1 changes the rooms piece (data, and generic code: props shown by the
story's state, a box for things on a wall, footprints for people and creatures, game-drawn faces, a view room, gates, wisps, the
dusk), the test page's switches and words, and new files. The piece is copied into the game (`tally_rooms_sync.py --write`), where
Chronosia's rooms are never built; the game's own code is unchanged.

**New checks:** `checks/chronosia_walk_test.js` (a Chronosia version of the furniture and walk checks the painted rooms thread
asked for) and `checks/chronosia_visible_check.py`. **Faults the new walk check found and I fixed:** the cadet could walk through
every person and creature standing on open ground (the runners, the Council, the family...): each now has a footprint, only while
it is shown.

### The run (8 December, late, on the merged tree: the work branch and the painted rooms thread's 55bab62 merged in)

- **PASS:** `tally_rooms_sync.py` (the game's copy is byte for byte the piece), `chronosia_visible_check.py`, `chronosia_walk_test.js`,
  `rooms_test.js`, `rooms_dress_test.js`, `rooms_alive_test.js`, `rooms_life_test.js`, `rooms_doors_book_test.js`,
  `rooms_stardust_walk_test.js`, `tally_look_test.js`, `tally_test.js`, `moved_box_test.js`, `station_playthrough_test.js`,
  `story_sample_test.js` (375 checks), `chronosia_test.js`, `chronosia_story_test.js`, `parse_check.js`, `upgrade_numbers_check.py`.
- **PASS before the last merge** (the merge touched only the rooms piece and rooms_test; not run again): `chronosia_t1` to `t4`
  number checks (10,000 seeds each), `chronosia_links_test.js`, `case_test.js` (5,000 cases), `finds_test.js`, `time_wisps_test.js`,
  `one_screen_test.js`, `small_keyboard_test.js`.
- **Not run:** nothing on a real iPad. The step 2 tests (saves from 124.21, the game's Chronosia on painted screens) wait for step 2.
- **Shortcut:** the visible-things lines were drafted by three helpers and checked by me and the checker, not each read aloud.
