# Tamber part 1: the build plan (version 127, for the preview)

**Date:** 9 December 2026. **From:** the Tamber builder. **Branch:** `claude/tamber-build-2026-12-09`.
**Job** [Source: Marc, 9 December, "Do option B"; `HANDOFF_Tamber_Build_2026-12-09.md`]: land on Tamber, walk the valley, go down the pit, and escape the cave through its four puzzles. Everything below is **[Proposal]** unless marked.

## 1. How it is built

- **A third copy of the rooms engine** (`GMQRoomsMake`, world `'tamber'`), as painted Chronosia is. Tamber's rooms are passed in through `HOST.rooms`, so the shared rooms piece (and the Tally test page) does not change.
- **Its own state** in the save (`S.tam`): the screen, the spot, the Bag's Tamber things, each puzzle's state and misses. It travels with the save, so closing the game and opening it again comes back to the same place.
- **The pictures:** Marc's 45, made into 1180 and 2360 wide, WebP and JPEG, as `docs/rooms/img/tm_*` by a new `checks/tamber_make_images.py` (new files only; nothing else in `docs/` changes).
- **The puzzles fill the picture.** Each is a close-up drawn by the game (SVG) over Marc's plain backdrop (TU1, TU2, TU3, TU4, TU5). The desk holds only words and buttons. No number or word is painted; the game draws every one.
- **Visible things:** the 218 things (211 on the screens, 7 everywhere) of `design/tamber/tamber_visible_things.json` answer tap and typed look at, under, behind, in (synced into the game by `checks/tamber_vis_sync.py`). Buttons only where a thing invites it, in its own verb (Marc's rule, 8 December).
- **"Go to Tamber"** in the Teacher menu, beside "Go to Chronosia". Tamber in Galaxy Metrica: typed "land on Tamber" there, as Chronosia and Xylophora.

## 2. The screens, in the order I build them

1. **Arriving** (TS01 to TS12): all 12 surface screens walkable, every thing looked at. Ilvo (TP1) at the Frost Combs and Fessk (TP2) at the Humming Houses stand there and answer; their quests say "Not yet" in story words (part 2).
2. **The way down** (TS10 to TC01): the pit's ramp; the click stone; the entrance slab rolls shut (cut-out, TP6). No way back up.
3. **The near hall** (TC02 to TC06): Hum at the lantern wall (TC02 to TC02b); the shelves, the pool and the tipping bowl; the sledge bay and the rack of channel pieces; the listening nook.
4. **Puzzle 1, the water feed** (TC03, close-up on TU1): a gap of 5 quarters; the pieces 1, 2, 3 quarters, taken from the rack (TC04) and laid. 2 + 3 fits; 1 + 3 is short (water leaks); all three will not seat.
5. **Puzzle 2, the bridge** (TC06, close-up on TU2): arms of 6 and 8; put the peg in a minute, pull the lever, watch the preview. First shared return 24; 48 is "later" (no miss); the gate rises on 24, then "Lock the bridge".
6. **The far ledge** (TC07, TC08): hum the great lantern (TC07b); the face-down tile; the watch steps and the sealed door (looked at, never opened).
7. **Puzzle 3, the shutter** (TC07 to TC09, close-up on TU3): the review's numbers: open 5 beats; 3 high treads of 2 (6, too slow); 4 flat slabs of 1 (4, through). Planning preview with beat lights, no quick fingers.
8. **Puzzle 4, the lift** (TC09 to TC11, close-ups on TU4 and TU5): weigh yourself on the share balance (20); platform 12; stones 16, 16, 8, 4, 4, 2, 2, 1, 1. Load the bin, carry stones, ride down, take the insert (4), leave stones worth 4, ride up.
9. **The escape** (TC09 socket, TC12, TS10): the insert opens the frosted door; the passage; the hatch; out at the knoll (TS10 open). The knoll then stays a way back in.

## 3. Help after a miss [Source: Marc, 8 December, choice A]

The first try is the child's own. After a miss: what the answer did (the leak, where each arm stopped, the shutter falling at beat 5, the needle). After a second miss, or "Show me": the review's example done together (the drip spout's 3-quarter gap; the model bridge 4 and 6; the stepping game; the share balance), then back to the job, with fresh numbers where the job allows (the bridge: 4 and 10, then 6 and 9, as the review says).

## 4. Tests and checks

- `checks/tamber_number_check.py`: every puzzle case of `puzzle_cases.json` and the review's numbers, every lift load of the nine stones (all 512 subsets), the bridge for every minute 1 to 60.
- `checks/tamber_test.js` (play-through as a child, wrong answers first, close and reopen), `checks/tamber_walk_test.js` (every way out, every floor), `checks/tamber_visible_check.py`.
- The rooms, Tally and Chronosia tests too, so the shared engine still works.

## 5. Needs Marc? Not to start

Nothing blocks part 1. Left open, as the handoff says: the ship upgrade's reward (the locker in TC12 stays shut, in story words), the fog, who made the four-fingered mark. The surface quests and the map panes wait for part 2.
