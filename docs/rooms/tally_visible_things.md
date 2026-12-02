# What a child can see in each Tally Station room

**Date:** 2 December 2026. **From:** the painted rooms thread. **For:** the Stardust builder, and the main thread.
**The data:** `tally_visible_things.json`, beside this file, made by `checks/rooms_visible_build.py` from `checks/visible_data/`.

## Why

Marc, after playing 121: "Anything that mentions in a description... it must be something we can look at... the world I'm looking at is not actually there." Each room knew 7 to 9 things. The pictures show far more.

## What is in the list

For each of the 16 rooms, every thing a child can make out in the lit picture:
- a short id;
- the words a child might type, everyday ones and plurals;
- a box on the same 2000 × 1125 picture as the spots;
- what it sits on or in;
- whether a child could carry it: `carry`, `big` (it moves, but is too big), `fixed`, or `gap` (a space to look into);
- one plain sentence of what the picture shows. It says nothing about what is under or inside a thing, and no finds: those are the builder's and the story thread's.
- `existing`: the spot it already is in the game (`null` if it is new), so nothing is counted twice.

| Room | Things | New (no spot yet) | Things a child could carry |
|---|---|---|---|
| Docking Bay | 18 | 9 | none |
| Entry Hall | 17 | 9 | the suit |
| Hangar | 18 | 7 | none |
| Observatory | 18 | 10 | the pillows |
| Listening Room | 17 | 5 | none |
| Control Room | 17 | 10 | none |
| Power Room | 16 | 7 | none |
| Greenhouse | 17 | 7 | none |
| Living Quarters | 29 | 17 | four pillows, the blankets, two pairs of slippers |
| Common Room | 22 | 13 | a mug, a potted plant, the playing cards |
| Engine Room | 13 | 7 | none |
| Water Room | 14 | 7 | none |
| Galley | 24 | 11 | the mug, a tin on the counter |
| Fuel Store | 18 | 9 | none |
| Sick Bay | 25 | 16 | the pillow, the two pill bottles, the tray |
| Food Storage | 19 | 10 | none |
| **All** | **302** | **154** | |

Big things a child might try to move (`big`): the Galley chairs, the Common Room stools, the Control Room chairs and green case, the Listening Room chair, the Sick Bay tray table and step, the Docking Bay crates, the Hangar wheel blocks, the Food Storage crates, the Chief's blankets.

**Answers to the main thread's test lines:**
- Sick Bay:
  - "pills" is `pills`: two small white bottles on the bedside table.
  - "tray" is `tray`: a small flat tray, empty.
  - "pillow" is `pillow`.
  - "bedside table" is `trayTable`.
- Living Quarters:
  - "slippers" is two pairs, `slippersLeft` and `slippersRight`.
  - "blanket" is `blankets`.
  - "lockers" is `lockers`. The third locker is `chiefLocker`, and its padlock is `padlock`.
- Galley:
  - "plates": there are no plates in the picture (see below).
  - "chairs" is `chairs`: four, around the table.

## Named in the game's words, but not in the picture: 26

The JSON's `namedOnly` lists each one, with where the words are and what the picture shows instead. For each, the builder either makes it real or changes the words. The biggest:
- **Living Quarters, `chiefLocker`:** the words say "a slot for a key card". The picture shows a gold padlock. **[Conflict]**
- **Common Room, `seat1` to `seat3`:** the words say "an empty seat at the card table". These spots are the three sofa seats; the card table has four stools. **[Conflict]**
- **Hangar, `floorHatch`:** the words say "a small square hatch in the floor of the empty bay". The spot is a slatted grate by the Stardust; nothing like a hatch is painted in the empty bay.
- **Power Room, the lever:** TTAKE says it is "fixed to the generator". It is on the power board.
- **Things that are not there:**
  - Ravi's desk: headphones and a cup of tea;
  - Ravi's bunk: a book of puzzles;
  - the Common Room: a screen in front of the bike, and two charts by it;
  - the Entry Hall: a spare boot under the bench, and a crooked frame (it hangs straight);
  - the Sick Bay: the crew's four marks on the height chart;
  - Food Storage: the Chief's shelf of foods (all four shelf units are empty);
  - the Greenhouse: a grow-light.
- **The locker names** (ADA, TEO, RAVI, NOK): the name plates are painted blank. The game could write the names on them.

## Dark and lit

The dark pictures show the same things, except one: the Listening Room's round window is a closed metal shutter in the dark picture and dark glass in the lit one.

## What I could not make out

- Small things painted too small to name: the coloured lights and buttons on the power board, the console and the radio. They are listed as one thing each, with everyday words.
- Whether the Sick Bay's two bottles are pills or something else. The picture shows only small white bottles with grey lids. The words say "bottles". Whether there are pills in them is the builder's (it is inside a thing).
- The Galley's tins: no labels can be read.

## How it was checked

Every box is drawn on its picture (the contact sheets) and looked at. Five boxes were moved a few units after that look. Boxes that cover a whole room (pipes, lamps, walls) are not drawn on the sheets.

## Later, 2 December: four drawn pieces

The builder needed three named things to be real, because a job happens at them. They are drawn by code (`checks/rooms_draw_props.py`), in the rooms' style, and laid on the pictures (`props2` in each room's data) **[Proposal: one small Gemini sheet could replace them]**:
- **Common Room, `bikeChart`:** a sheet pinned on the wall behind the bike, with two blank chart panels (faces `bikeChartLeft` and `bikeChartRight`, where the game draws J3's two charts).
- **Greenhouse, `growLight`:** a lamp bar on two arms over the back-left bed. There is an off picture, an on picture (pink), and a soft glow on the soil. Also `growTimer`, a small box with a screen (face `growTimer`) for J10.
- **Sick Bay, `heightMarks`:** four faint pencil lines on the height chart.

So the list now has 302 things, and 26 are named only: the grow-light, the bike's charts and the height marks are real now. The other named-only entries are as of 121; the builder has since changed those words (its message of 2 December).
