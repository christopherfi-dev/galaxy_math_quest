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

## 9. Version 135: part 2 (10 December)

- **A little of noon (Ilvo).** Take the spare lantern from behind the rest stone (TS03). Set it in the working cradle: a close-up on TU7. Turn the cradle (↺ ↻) until its gold face-mark points at the low sun. The rod's shadow shrinks to a stub, and the bright patch fills the hollow. The lantern glows half, then full with a hum. At the Frost Combs, "Try something from your Bag" (Marc's choice A). The dark lantern: "Dark. I know dark well." The glowing one: "So this is a little of noon. Warm. Bright. And quiet... not loud at all," then Ilvo's memory of one dusk, which tells who the Oshari were and why they went into the hill. Talking again repeats it. Ilvo then carries the lantern.
- **A quiet place (Fessk).** "Hold out your hand": a few grains. Set down on any surface screen, they answer: the wind (most screens), the singing (the houses, the washing stones), frost (the Frost Combs, the fog ridge), the Breathing Stone's pull, or "too deep" underground. Only the alcove on TS08 passes. The colony then moves, the dome sings (TS05b), and Fessk lies settled in the alcove. Brushing the dust first scatters Fessk to a pile nearby; the quest goes on the same way.
- **The keeper's map (TC08).** A 6 by 4 frame over TU6. Tap a pane in the row below, "Turn the pane", then tap a square for its top corner. Tapping a placed pane lifts it out. A 6 by 2 pane with a 3 by 4 pane leaves a strip: "The pane will not fit anywhere in the space that is left." That is a miss. After two misses or "Show me": a 4 by 2 frame done together (two squares fill it; the long pane and a square do not). Full: the map lights and shows a mark under the listening nook's bench. If the tile was found, it says so, and nothing is given twice.
- **Picks [Proposal], as sent:** Ilvo gives its memory only; no reward items; the alcove is TS08; Fessk is offered a place through "a few of us".
- **Facts page:** every new line was read against the ten facts. Ilvo is "it" and never goes to noon. Fessk is "we". No living Oshari appears; Ilvo remembers one dusk and "That is all I know". There is no fire, no maths named, no school words.
- **Not built:** a journal (the game has none; talking again repeats the memory); the cradle's frost on a turned-away hollow ("Turn a cradle away from the sun, and its lantern hollow slowly frosts over"); the village chord changing as music (only the words and the picture change).

## Where I stopped (10 December, the Tamber builder)

The conductor paused the work for the week (Marc's tokens). Its messages arrived after I had already built 135.2, so 135.2 is on the branch too.

- **Head:** `a7f3734` on `claude/tamber-build-2026-12-09`. It holds 135.1 (`e320ec2`, merged by the conductor as noted) and, on top, 135.2 (`f358780`, `a7f3734`). 135.2 is **not merged** into the work branch. The next conductor decides whether to take it or leave it.
- **Done:** Tamber parts 1 and 2 (127 to 135.1). 135.2 adds the frost in the cradle's hollow when turned away and the Humming Houses' chord as sound. `tamber_test.js` 192, `tamber_number_check.py` 64, `tamber_visible_check.py` and `parse_check.js` pass on the head.
- **Waiting on Marc:**
  - the map's 8 by 4 square cells [Proposal]; the package's 6 by 4 is kept in `TMPN_PKG` for a one-line change back;
  - Ilvo's memory only, Fessk's grains place by place, and the alcove at TS08 [Proposal];
  - the upgrade locker's reward; the fog ridge (T12).
- **Left, not built:** a journal; the tipping bowl tipping; the bridge arms in TC06 after the lock; prints on every lantern rim of the wall. Not tested: a real iPad, WebKit, classmates on Tamber.

## 10. Version 135.3: the keepers' locker, and Tamber played again (10 December)

- **The locker** [Decided: the main thread on Marc's word]: after the hatch is pushed, its light melts the locker's frost; "Open the locker" gives **The Lantern Keepers**, a keepsake card (no battle numbers; its id is not in the battle list). It is given once, shown when the picture is free, and reads "What it is" in the card book. When: once the cave is done (the hatch pushed), so a child who has escaped can also come back in by the knoll and open it.
- **Played again, at 1180 x 745, 820 x 1180 and a phone,** every screen looked at. **Found and fixed:** the typing box's example said "like: push crate"; no Go words showed on Tamber (now the screen's ways out: left, right, back, down); the escape line said "the last light" twice.
- **Found, not fixed:**
  - On a phone the cadet is small on the outdoor screens (as on Chronosia).
  - Tamber's puzzles write nothing to the cadet's log (`S.log`), so the teacher's record does not show them. The package asks for first plan, preview, help used and completion as separate events. This is the main thread's call: it touches the teacher's reports.
  - Classmates do not see each other on Tamber (the server does not know it).
  - There is no journal for Ilvo's memory.

## Where I stopped (10 December, after 135.3)

The conductor paused again (Marc needs the shared usage). Head: `4c5be37` on `claude/tamber-build-2026-12-09`, holding everything to 135.3, all tests passing (section 10). Nothing is half done. Next, when Marc says go: the Numerix multiplying-and-dividing planet (writer, then builder), from the conductor's brief.

## 135.4: Tamber writes to the teacher's record (10 December)

- Each puzzle writes one S.log row when it is done: the channel, the bridge, the shutter, the lift, the map panes, the sun cradle, Fessk and Ilvo. The row gives the try it was done on, how often help was shown, and the beats, minute or weight where it matters.
- The start, each miss and each help are kept in `S.tam.rec`.
- **Why not a row for each event:** `gmqBattleCount` (and the server's twin) counts every different "what" as a finished job. A "started" row would earn practice battles for unfinished work.
- The Mission report also lists puzzles started and not done (`tmReportOpen`), in the same three columns.
- An old save gets one row for each puzzle already done, marked "done (before this record began)".
- `tamber_test.js` part N.
