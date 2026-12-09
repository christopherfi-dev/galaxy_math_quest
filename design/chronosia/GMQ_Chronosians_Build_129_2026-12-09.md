# Chronosia's people in the game: version 129

**Date:** 9 December 2026. **From:** the painted Chronosia builder. **For:** the main thread, then Marc.
**Branch:** `claude/chronosia-painted-2026-12-08`. The game says "Sketch version 129". It is for the preview only.
**The brief:** `HANDOFF_Chronosians_Build_2026-12-09.md`.
**Labels:** [Source] is Marc's or the brief's. Everything else is **[Proposal]**. Every new or changed line a child reads is **DRAFT**.

---

## 1. The pictures

- **`checks/chronosians_cut.py`** cuts Marc's sheets P1 to P11 by grid cell, so a part drawn apart stays with its view (Alex's robot dog, the family's quick parent).
- **The edge.** The edge is unmixed from the magenta. The sheets were saved compressed, so magenta also bled into the dark outlines. In a thin band along the edge, the spill is taken out and the edge pulled in by one pixel. No edge pixel is magenta now.
- **One scale a person.** Their tallest view is 600 px, so the body keeps its size when it turns or runs.
- **What it writes:**
  - `docs/rooms/img/cp_<who>_<view>` as webp and png (138 pictures). Side, running and talking views are mirrored for facing left.
  - `chronosians.json`: for each view, its shape, its height and where the feet are.
  - The same table in the rooms piece (`CPMETA`).
- **The runners' badges.** The cutter finds a cream face inside a gold ring and fills it plain. All 8 front views are blank, and so are most side and running views. A few running badges (blue, coral) keep a faint mark at full size. In the game they are about 6 px.
- **Marc's redrawn sheets.** Put P1b, P2b or P5b in `proposals/pictures_chronosians_2026-12-09/`. Then run `python3 -I checks/chronosians_cut.py P1 P2 P5` and `python3 -I checks/tally_rooms_sync.py --write`.
- **Pictures for checking:** `proposals/pictures_chronosians_129/` holds the contact sheet, the runners' badges, every person's screen at three sizes (day and evening), Tick Lane and the sundial.

## 2. The people in the game

- **Replaced.** Every old person (`kq1` to `kq4`) is replaced, with the same ids, so the story code is unchanged.
- **Sizes [Proposal].** They are all in one table, `PEOPLE`.
  - A quick grown-up is about two-thirds of a slow one (the Watcher and the Keeper, Tim and Sara, the baker and the climber: 0.65 to 0.66).
  - The runners go from 100 to 165 cm against the cadet's 130.
- **They turn to face the cadet.** They use the side view (mirrored for left), the front view, or the back view when the cadet is behind them. A turn holds for 0.35 s, so it never flickers.
- **They talk.** A person takes the talking pose while their words show, at most 6.5 s a line. The pose ends when the cadet walks away. A tap also starts it.
- **They move a little.** A slow sway and breath, quicker for quick folk. It is off with "reduce motion".
- **The runners run home** when the day turns while the cadet is on the square, using their two running steps, off the side they wait on. They all start together, so the quick ones are far ahead.
- **The children run out** of their doors the first time the cadet sees Tick Lane in the evening. They do it only once, and the save remembers it.
- **Moved [Proposal].** Marc's pictures are wider, so several people moved to stay 120 units clear of every way out (the rooms test's rule):
  - the eight runners: the broad, slow ones wait on the left of the square, the slim, quick ones on the right;
  - the Keeper; the family and the baker;
  - one dress piece (the flowers);
  - a few stand points, and the Chart Room's walk-in point.

## 3. Tick Lane: L1 and L2

- **The pictures.** L1 and L2 replace KN2 and KN2-evening, with no shift.
- **The door clocks.** Five of the six drawn clocks sat on their painted rims. The bakery's sat 18 units right, and is moved. I checked each one in a close-up.
- **The sundial** [Source: Marc, B's frozen shadow].
  - The game draws its own plate over L1's (the faint painted shadow is covered), with the gnomon and the shadow.
  - The shadow is stuck until the great clock runs. Then it moves on slowly from the clock's time.
  - No line reads the time.
- **New things, measured on L1.** Each answers look at, under, behind and in (DRAFT):
  - the five small doors (each beside its big door, with its own steps);
  - three split benches with the tail gap, and the hollow behind the right one;
  - the long stone bench with its seat hollows;
  - two stone cups for tails;
  - the barrel;
  - the washing's tail slits.
- **Walk blocks and fronts** are added for the benches, the stone bench, the sundial and a cup.
- **Found:** most of the lane's old lines described KN2, not L1 (teal, green and blue doors; faces at the windows; a striped awning; a bakery door). They are rewritten against L1. In the evening (L2) the windows glow.

## 4. The words (all DRAFT)

**The people, against the pictures:**
- **The Keeper:** slow, tall and broad, mossy shoulders, keys.
- **The Watcher:** quick and small, very tired, with a log book. The pencil is in the scarf, not behind an ear.
- **Sara:** slow and tall, spectacles, the map.
- **Tim:** quick and small, goggles, star charts.
- **Alex:** a tool vest, no pack.
- **Zara:** a white coat and a lilac scarf, not a purple robe.
- **The climber:** slow and strong, with rope and a stick. She *stands* at the mountain's foot; the climber's blanket is gone (it is not in the picture).
- **The baker:** quick, flour-dusted.
- **The family:** a tall, slow parent holding the baby, and a small, quick parent.
- **The eight runners** and **the four children.**
- **Feet.** Only the climber wears boots. Everyone else is barefoot, with a tail.

**The story** [Source: Marc's change: "they could meet, but arranging to meet was hard"]:
- **The Keeper's second line** keeps its tested words and adds: "...and gives one time back to everyone. Quick folk and slow folk can always meet. Agreeing when to meet is the hard part. Without the great clock, nobody can."
- **The runner in peach:** "We all start together when the great clock strikes. Not before!"
- **The bakery:** "Nobody knows when it opens now." In the evening: "The bakery is open at last. Everyone in the lane came for bread at the same time."
- **The baker:** "I opened when the great clock struck, and everyone came at once."
- **The Watcher:** "She taps her log." is now "The Watcher taps the log." (no "she").

**Found and fixed, in typed looks:**
- "look at sundial" in Tick Lane said "You do not see that here." (the Quake Hill sundial find took the word). Now a thing named in full on this screen wins.
- "look behind bench by the door" answered for a door. Small words ("the", "by") are now ignored on both sides.

**The game's own reading check** caught one line of mine with 11 words in a sentence (the climber). It is shorter now.

## 5. Tests

See the send-back message for the final results.
