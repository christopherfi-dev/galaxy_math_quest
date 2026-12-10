# Tamber, part 1, in the game: version 127

**Date:** 9 December 2026. **From:** the Tamber builder. **Branch:** `claude/tamber-build-2026-12-09`. **For:** the main thread, then Marc.
Everything is **[Proposal]** unless it says [Source] or [Conflict].

## 1. What a child can do now

- **Arrive.** "Go to Tamber" in the Teacher menu, or "land tamber" in Galaxy Metrica. Pine Ridge, at the end of the Long Day. No ship is drawn (as on Chronosia); "fly" leaves from any screen on the surface.
- **Walk the valley.** All 12 surface screens, on the package's paths [Source: `world_graph.json`]. Every thing in the pictures answers a tap and typed look at, under, behind and in.
- **Go down.** The pit asks first ("Go down the ramp", "Lean over the edge"). At the bottom the click stone sinks and the slab rolls shut [Source: the package's words, shortened]. From then on the pit says the slab is shut.
- **The near hall.** Hum at the lantern wall (its picture changes to TC02b). The mat, and the humming top under it. The spare sledge, and the runner tag under it. The rack's three channel pieces. The listening nook and its bench (a small tile under it).
- **Puzzle 1, the water feed** (TC03, over TU1). The gap is 1¼ m; the keepers' rod lies beside it (0, 1 m, quarter marks). The pieces are ¼, ½ and ¾ m. Tap a piece to lay it; "Let the water run". Only ½ + ¾ fits.
- **Puzzle 2, the bridge** (TC06, over TU2). The rings' notches (6 and 8) drawn on Marc's pillar; set the peg (− / box / +), pull the lever; both arms turn a notch a tunk, the chimes ring (high for the near arm, low for the far). 24 opens the gate; "Lock the bridge". 48 (or any later both-home minute) says "look for a smaller minute" and costs no miss [Source: the package]. Needs the water feed first (the flap stays dry).
- **The far ledge.** Hum the great lantern (TC07b). Turn the fallen tile over: a close-up with the game's curl (a spiral), a small three-fingered hand and a jar. The watch steps and the sealed door (Hum: the seal brightens; the door never moves).
- **Puzzle 3, the shutter** (TC07, over TU3). The review's numbers (5 beats open; 3 high treads of 2; 4 flat slabs of 1). The keepers' dots on each stone show its beats. "Watch the shutter" is free. Through by the flat slabs; the catch holds it open (TC07c).
- **Puzzle 4, the lift** (TC09 to TC11, over TU4 and TU5). Take the nine stones from the rack. The share balance tells you what you weigh (level at 20). At the lift: tap a stone, then the bin, your Bag or the floor. "Let go of the brake" (the bin must outweigh the platform's 12); "Step aboard and ride down" (bin = 32 + what you carry); the reset rope. Below: the warm plug (4); leave stones on the shelf; "Ride up".
- **The escape.** The plug in the socket ("Try something from your Bag", Marc's choice A of 9 December): the frost melts (TC09b). The service passage: lift the bar (TC12b, and the listening nook's door, TC05b). Push the hatch: out at the knoll (TS10x). The knoll is then a way back in.
- **Not yet (part 2), in story words:** Ilvo ("You do not know what to tell it yet..."), Fessk and its dust, the working cradle, the map frame. Their places walk and their things answer.

## 2. Help after a miss [Source: Marc, 8 December, choice A]

| Puzzle | A miss | After one miss | After two misses, or "Show me" | Then |
|---|---|---|---|---|
| Water feed | short: the water spills into the gap left; long: the last piece will not drop in | "Show me" offered | the clay spout, a ¾ m gap: the game counts the quarters; together the ¼ piece; the child finds the ½ | back to the channel, pieces lifted out |
| Bridge | where each arm stopped ("2 notches past its mark", "halfway round") | "Show me" | the model bridge, 4 and 6 (a second time 4 and 10): the game lists the first arm's homes; together the second's next; the child names the first meeting (the product is a wrong choice) | a fresh pair glows on the rack: 6 and 9, then 6 and 10 |
| Shutter | the last light goes out at beat 5, one beat to go | "Show me" | the stepping game: the game times two high steps (4 beats); together the child taps three flat stones (3); the child says which is sooner | back to the shutter |
| Lift | too light (the brake holds) or too heavy (the crank will not move) | "Show me" | the share balance: a jar of 7; the game adds 4, together the 2, the child levels with the 1; then swaps the jar for 4 + 2 + 1 | back to the lift |

## 3. How it is built

- A third copy of the rooms piece (`GMQRoomsMake`, world `'tamber'`). Tamber's rooms (`TMR`) are measured on Marc's pictures and passed in through `HOST.rooms`: the shared piece is unchanged, so Tally Station's test page and painted Chronosia are untouched.
- The state lives in the save (`S.tam`): screen, spot, Bag, flags, each puzzle's state and misses.
- The puzzles fill the picture (`#tamjob`: Marc's close-up backdrop, the game's SVG on top). The desk holds only words and buttons. On a phone the desk's words are repeated in the toy (the phone hides the log while buttons show).
- Pictures: `checks/tamber_make_images.py` made `docs/rooms/img/tm_*` (39 pictures, 1180 and 2360, WebP and JPEG) and cut the six sheets into `tp1_` to `tp6_` pieces. **Found and fixed:** every cut piece had a thin magenta rim (2 to 6 in 100 of its pixels, the balance ropes purple); the script now turns those pixels to ink.
- **Two visible-thing lines changed** to match the pictures: the TC03 wash basin has water in Marc's picture (the line said dry); Pine Ridge's landing patch said "Your ship stands here" (no ship is drawn).

## 4. Tests

- **Ran, pass:** `tamber_test.js` (122 checks, at iPad sideways; landing also upright and phone), `tamber_number_check.py` (60), `tamber_visible_check.py` (1059), `tamber_vis_sync.py`, `parse_check.js`. The shared-engine tests: see the send-back message (they were still running when this was written).
- **Looked at as pictures:** every screen with its walk map drawn (debug), every puzzle at iPad sideways, upright and phone.
- **Not run:** a real iPad; WebKit (Safari); classmates on Tamber (the server does not know Tamber: a child there is not seen by others, and sees none).

## 5. What could prove this wrong, and what is not done

- **Guessing.** The shutter has two ways, so a child can be through on the second guess without counting. The bridge can be tried minute by minute, but each miss costs, and two bring the example. [Proposal, for Marc:] before the run, ask "How many beats will this way take?" (a box), and only then run it.
- **Phone:** the lift's stones are small to tap on a phone (12 to 25 px). Fine on an iPad (26 to 56 px).
- **Not drawn yet:** the family signs on the blank plaques in the scenes (only on the tile's close-up); the four-fingered print on the great cradle and the sealed door (the words name it; the picture's patch is blank); water running along the mended channel in TC03 and over the flap in TC06; the tipping bowl tipping (TP4's tipped bowl is cut, not used); the bridge arms in TC06 after the lock (the gate goes; the painted arms stay).
- **Typed words only (no box to tap):** 22 things, mostly doorways the way out already covers (the pit, the outlet, the frosted door, the barred door, the low doorway); the jars' nuts and cake (through "Lift a lid"), the rack's stones (through the rack); the tunk (a sound). Listed by `tamber_visible_check.py`.
- **Open, not mine:** the ship upgrade's reward (the TC12 locker stays shut: "not today"), the fog region, who made the four-fingered mark.

## 6. New lines, all DRAFT

Every new line is marked `DRAFT` in the code (search `TMW` and the TAMBER block). The main ones: the landing ("You land on Tamber, a small moon in Galaxy Metrica..."), each screen's arrival line (`TMW.arrive`), the "not yet" lines for Ilvo, Fessk, the dust, the cradle and the map frame, the escape, each puzzle's set-up, every "what your answer did" line, and the examples' words. The package's own words are marked [Source] where used.

## 7. Version 130: the shutter asks the beats first (10 December)

[Source: Marc, 10 December, agreed to the Proposal in section 5.] The child picks a way, types how many beats it will take, and only then pulls the lever.

- **A wrong count** never runs. The child steps the way out slowly, with no lever pulled. The picture shows where those beats end (on the stones, or at the door). The words say "short of the door: this way takes more beats than that" or "you reach the door before your beats are done: fewer". They never say the count. It is a miss.
- **A right count** runs. On the high treads (6) the shutter falls at beat 5: "Your count was right... This way is too slow." No miss. On the flat slabs (4) the child is through.
- **After two misses, or "Show me":** the stepping game done together, then back to the shutter.
- Leaving, or closing the game, during the ask comes back to the same way and the same ask. Typed: "high", "flat", a number, "watch".

**Choices for Marc [Proposal]:**
- **A. What a wrong count shows** (built): where those beats end, and "more" or "fewer" in words. Cost: the walker's spot hints at the answer (two treads for 4 beats). **B.** Only the words "That is not how many beats this way takes." Cost: the child learns less from the miss. **C.** Run the shutter anyway with the wrong count, so the child sees the truth. Cost: the run shows the real beats, so the count no longer matters.
- **Whether watching the shutter needs counting too** (built: no; watching is free, as the package says).

## 8. Version 130.1: the known gaps (10 December)

- **Drawn now** (the game's layer over Marc's blank faces): the family signs on the plaques above the lantern columns, the shelves, the Cold Store sections, the terrace plaque, the curl plaque, the big dome's tag and the watch tiles; the four-fingered print on the great cradle's rim and at the sealed door's centre; the curl lantern's small three-fingered print (in its close-up); water in the mended channel (TC03) and down to the flap (TC06).
- **On a phone** the balance's and the lift's stones are also buttons on the desk (50 px, with where each one is), and the places to put them. The desk scrolls a little on the lift (about 35 px at 390 x 844).
- **Still not drawn:** the three-fingered prints on every lantern rim of the wall (too small to see at the wall's size; the curl lantern's close-up shows one); the tipping bowl tipping; the bridge arms in TC06 after the lock. Which column is the curl family's: the one at x 700 on the wall (the lit lantern under it is the "smallest lantern still glowing"). [Proposal]
- New lines (DRAFT): the channel, the gap, the puddle and the flap once the water runs (`TMVLATE`); the phone's "Into the bin", "Into your Bag", "On the floor", "On the shelf".
