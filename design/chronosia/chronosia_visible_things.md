# What a child can see on each painted Chronosia screen

**Date:** 8 December 2026. **From:** the painted Chronosia builder (step 1). **For:** the main thread, then the Chronosia builder's step 2.
**The data:** `chronosia_visible_things.json`, beside this file. **The check:** `python3 -I checks/chronosia_visible_check.py`.
Everything is **[Proposal]**. The places, things and people are Marc's [Source: his Chronosia quest and his Gemini pictures of 29 and 30 November]; the sentences are new. **Every line is a DRAFT** for the main thread.

## Why

Marc, 2 December: "Anything that mentions in a description... it must be something that we can look at... I can see them... the world that I'm looking at... not actually there." So every thing in a Chronosia picture, every person and thing the game places there, every face the game draws, and every thing a screen's words name, answers look at, look under, look behind and look in.

## How to read it

- One entry per screen (the test page's room id), with its board code. Each thing has:
  - `id`, `words` (what a child might type), `box` (in the picture's 2000 × 1125 units, the same as the test page's taps), `where`;
  - `carry`: **carry** (could be taken), **big** (moves, too big to take), **fixed**, **gap** (a space to look into or walk through), **far** (seen far off);
  - `painted_in`: the board code (painted in the screen), a sheet code (a cut-out: KQ1 to KQ4, KX1 to KX7), or `null` (the game draws it);
  - `spot`: the test page's tap it is, or is part of. Every tap on every screen, the ways out included, is some thing's spot;
  - `at`, `under`, `behind`, `in`: the four lines a child reads;
  - `invites` [Marc, 8 December]: `null` for nearly everything. Where a thing invites a touch: a button in its own verb. A clear secret (something there, locked, stuck or out of reach) gets "Try something from your Bag", never its item's name. At most two buttons;
  - `states`: the changed `at` line after the day turns (`evening`) or once a find is done (`later`); `only`: a thing shown only then;
  - `note`: for the builder, never for a child.
- **Looking at a thing never does the looking under.** A find under, behind or in a thing is only in that line, and only where the game or the story already has it.
- **No line gives away a number a task asks for, and no line names the maths.** Writing (signs, notes, boards, the log book) is read in the game's close-up; a line says only that it is there.
- **No answer only says "nothing". No sentence is used more than five times** (the check counts).

## Count

<!-- COUNT: start -->
| Screen | Board | Things | Could be carried | Invite a touch | Drawn by the game |
|---|---|---|---|---|---|
| Mountain Foot | KA1 | 26 | 1 | 0 | 3 |
| Quake Hill | KA2 | 24 | 1 | 0 | 2 |
| The Meter Wood | KA3 | 20 | 2 | 0 | 3 |
| White Arch | KA4 | 24 | 3 | 1 | 3 |
| The Lookout | KN3 | 18 | 2 | 0 | 1 |
| The Quake Station | KP2 | 20 | 1 | 0 | 2 |
| Tortoise Grove | KP4 | 15 | 1 | 2 | 2 |
| The Lamp Room | KP7 | 10 | 0 | 0 | 0 |
| Hollow Tree | KB1 | 22 | 0 | 0 | 1 |
| Tower Square | KB2 | 27 | 0 | 0 | 1 |
| Chart House | KB3 | 17 | 0 | 0 | 0 |
| Council Hall | KB4 | 20 | 0 | 0 | 1 |
| Tick Lane | KN2 | 39 | 0 | 1 | 6 |
| The Clock Tower | KP1 | 18 | 0 | 0 | 3 |
| The Council Hall | KP3 | 19 | 0 | 0 | 2 |
| The Tower Top | KP8 | 11 | 0 | 0 | 1 |
| The Bridge | KC1 | 21 | 1 | 0 | 2 |
| River Walk | KC2 | 22 | 3 | 0 | 3 |
| Tin Box Bank | KC3 | 19 | 3 | 0 | 2 |
| The Portal Terrace | KC4 | 23 | 2 | 0 | 3 |
| The Still Pool | KD1 | 20 | 2 | 1 | 2 |
| The Landing Field | KD2 | 22 | 3 | 0 | 2 |
| The Cave Mouth | KD3 | 20 | 2 | 3 | 1 |
| The Ring of Stones | KD4 | 24 | 3 | 0 | 3 |
| The Rapids | KN1 | 21 | 1 | 0 | 3 |
| The Rapids, far bank | KN1 | 15 | 0 | 0 | 2 |
| The Dark Cave | KP5 | 15 | 3 | 0 | 1 |
| The Clockmaker's Workshop | KP6 | 24 | 3 | 2 | 1 |
| **All** | | **576** | 37 | 10 | 56 |
<!-- COUNT: end -->

## Where the words and the pictures disagree

The helpers who drafted the lines, and I, found these. Each is also in its thing's `note`. The test page's words were changed where they named something the picture does not show (marked *fixed*).

**Words of the test page that named something not painted (fixed):** the hut's sign "and the date of today" (rule R20 too); the
hut's log book in the first look (moved to "look in"); the climber "sits" (she stands); "one side still stands" of the arch (both
pillars stand); the stone door "round" seen from KA4 (it looks arch-topped there); the Quake Station's window "the hilltop grass"
(only bright light); "two drawers"; the danger meter's reading in the first look (it is the case's clue); Tick Lane's "garden
walls" and "chickens"; the runners "counting on her fingers" and "sitting"; the children "runs past" and "spinning"; the
dragonfly; "the sun has not moved" (no sun is painted: now "the light"); the workshop's "small barred window" (there are four);
the gear door's "handle"; the hatchling "blinking" (KX1 shows it tucked in its shell).

**Still open, for the main thread or the story thread** (the game's words, not the test page's):
- KA2: the sundial is on Quake Hill in the game and the picture; the story's 2d puts it in the ring of stones (both exist in the game).
- KA4: "the arch stands whole" after its find, but the picture is broken. KA4's fruit "glows orange, then green" on today's map; painted plain.
- KA3: "A note says: Past one half..." on the meter's post: no note painted.
- KP4: the leaf that never lands and the glint in the pond are not painted (the game could draw both).
- KC4: the portal's dial and "a log book hangs beside it": no dial; the book is on a stand.
- KC3: "a tin box with a number lock": KX5 draws a plain catch. The box rolls up at C3, upstream of the boat (D4).
- KD4: the nest needs "warm sand" (FINDS) or warm stones (story 2d).
- KP3: "papers wait on" the round table: painted bare. The Council's eyes on KQ2 differ from the game's data.
- KP5: the wall table of times is cut in the slab (task 9): the slab is painted blank (the game must draw it when the lantern is lit).
- KP6: "gears turn on every wall" (painted still); the spring's label; no pinned paper shows the cougar plan.
- KQ1, KQ4: the Watcher and the baker are "her" in the words; the sheets read as men. The list uses "the Watcher" and "the baker".
- KN2: the doors' evening state (shut or open) is not settled.

**Not in any picture, but in the story** (Proposals): the valley plates under the eight clocks; the year wheel at the tower top; the
Keeper's rope to the great clock; Sara's old map to the Bag "when the cadet agrees to help".

**How it was made:** three helpers drafted the lines from one brief (each looked at every picture and cut-out it wrote about), and
I merged, fixed and checked them. The checker cannot judge a dull line; read a few screens aloud.
