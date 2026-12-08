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

