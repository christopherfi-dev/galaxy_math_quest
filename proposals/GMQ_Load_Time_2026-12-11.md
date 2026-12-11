# How long a child waits, on a busy school network

11 December 2026. The help-after-a-miss builder, for the main thread. This is a measurement only. Nothing in the game was changed.

## How it was measured

- **Throttled** to about 1.5 Mbps down and 0.75 Mbps up, with a 150 ms round trip and a CPU 4 times slower (Chromium's own throttling). 1.5 Mbps is one iPad's share when 14 iPads share about 21 Mbps.
- **Every run starts with a cold cache**, in a fresh browser.
- **Served on this machine, with text gzipped,** as GitHub Pages serves it. No outside host was contacted: every request to another host was blocked, including the server named in the class link.
- **Two screens:**
  - pixel ratio 1;
  - pixel ratio 2, as on an iPad. The painted worlds then choose their 2360-wide pictures.
- **"Tap works"** is the first moment a typed "look" gets an answer.
- **"First picture"** is the first picture file to finish. For the painted worlds, "arrival painting" is the room's own painting.
- **The script:** `checks/load_time_measure.js` (`DPR=2` for the iPad run). Its results, with every picture each place loaded: `checks/visible_data/load_time_2026-12-11_ratio1.json` and `_ratio2.json`.
- **The pages:**
  - the class link, `docs/index.html`, as it is now (read only);
  - the game file, `prototypes/kis_station_sketch.html` (version 145).
- For each world, the clock starts when the child enters it. The page is already loaded by then.

## What a child waits for

**Opening the game.** Before anything shows, the page itself must arrive: about 1 MB gzipped (3.4 MB unzipped).

| | Page ready | First tap works | All first-screen pictures |
|---|---|---|---|
| Class link, iPad (ratio 2) | 7.3 s | 8.2 s | 8.1 s (8 cadet portraits, WebP, 256 KB) |
| Game file, iPad (ratio 2) | 8.0 s | 8.7 s | 14.3 s (8 portraits as PNG, 1,018 KB, plus 8 as WebP, 256 KB) |
| Game file, ratio 1 | 6.7 s | 7.0 s | 13.5 s |

**Entering each world, on an iPad (ratio 2).** Times are from the moment of entering.

| World | A typed "look" answers | Arrival painting | All its pictures | Pictures |
|---|---|---|---|---|
| Voltara, Brindaro, a small world | 0.3 to 0.4 s | drawn by the game | 0.8 to 1.1 s | 1 (the cadet, 23 KB) |
| Xylophora | 0.4 s | drawn by the game | none | 0 |
| Tally Station | 0.5 s | 5.3 s (151 KB) | **46 s** | 91, **8.2 MB** |
| Chronosia | 0.3 s | 11.5 s (324 KB) | 38 to 89 s | about 200, 6.8 MB |
| Tamber | 0.4 s | **13.9 s** (421 KB) | 17 s | 19, 2.9 MB |
| Ossaline | 0.4 s | 3.8 s (108 KB) | 13 s | 19, 2.2 MB |
| Orrindell | 0.2 s | placeholders (no paintings yet) | 12 s | 18, 2.0 MB |

At ratio 1, Tally needs 4.0 MB (24 s) and Tamber's arrival painting comes at 5.1 s.

**What the child sees while waiting.**
- Typed words work almost at once in every world.
- In the painted worlds, the room stays dark or empty until its painting arrives, and the cadet appears when its sprites arrive.
- While a world's other pictures are still coming, every new room waits its turn behind them.

## What makes the wait

1. **The page: 1 MB gzipped, about 6.5 to 8 s before the first screen.**
   - Most of it is the game's own code.
   - The biggest single parts:
     - the battle page, embedded as text (252 KB, 71 KB gzipped);
     - Chronosia's things list (141 KB);
     - Tally's things list (62 KB);
     - Tamber's things list (47 KB).
   - The notes in the code are about 128 KB gzipped (about 12%).
2. **The cadet in the painted worlds: 15 or 16 PNG sprites, 1.9 to 2.1 MB, in every painted world.**
   - WebP copies of all 136 cadet files are already in `docs/rooms/img/`, at about a fifth of the size: `cadet_6_front.png` is 152 KB, `cadet_6_front.webp` is 33 KB.
   - The PNGs load alongside the arrival painting and slow it down: Tamber's painting comes at 13.9 s.
3. **Tally loads every room at once:** 26 room pictures, lit and dark, which is 6.3 MB at ratio 2. Only the arrival room is needed first.
4. **Chronosia's 17 tree pictures are PNG: 3.7 MB.** A WebP copy exists for at least one of them (`kx8_weeping.webp`).
5. **The 2360-wide pictures on iPads are about 2.5 times the bytes** of the 1180-wide ones (Tally: 8.2 MB against 4.0 MB).
6. **The game file's first screen loads the 8 cadet portraits twice,** as PNG (1 MB) and as WebP (256 KB). The class link loads only the WebP.

## Proposals

Each is marked with what it saves at 1.5 Mbps (about 190 KB a second), what it costs, and whose work it is. The pictures in `docs/rooms/` belong to the painted rooms thread, so the picture steps are proposals for it.

| | [Proposal] | Saves | Costs | Whose |
|---|---|---|---|---|
| 1 | The painted worlds use the cadet's WebP sprites, not the PNGs (the files already exist), and load the standing sprite first, the walking ones after. | About 1.5 MB, about 8 s of busy network in each painted world. The arrival painting comes several seconds sooner (Tamber's would come close to its ratio-1 time, about 5 s). | Small: one file name pattern in the rooms code. Check the soft edges look the same. | The painted rooms thread |
| 2 | Tally loads the arrival room and its neighbours first, and the rest once the child is playing. | The first room is ready while 6 MB still waits. Each new room comes when it is needed, not behind 25 others. | Medium: the rooms code asks for every room now. | The painted rooms thread |
| 3 | Chronosia's tree pictures as WebP (`kx*.png`, 3.7 MB). | About 3 MB, about 16 s. | Small, if the WebP copies are complete. Chronosia is on hold. | The painted Chronosia builder |
| 4 | On iPads, a middle size (for example 1600 wide) instead of 2360, or 2360 only once the room is shown. | About 40 to 60% of every painting's bytes. | Small to medium. A little less sharp on a 2,360-pixel iPad screen: that trade is Marc's call. | Marc, then the painted rooms thread |
| 5 | The game file's first screen uses the WebP portraits only, as the class link already does. | About 1 MB, about 5 s, on the very first screen. | Small. | The main thread |
| 6 | The battle page loads only when a battle opens, as its own file. | 71 KB, about 0.4 s, on every first load. | Small to medium (`docs/battle/` exists already). | The battles thread |
| 7 | The class link is published without the notes in the code (a copy made at publishing; the working file keeps its notes). | About 128 KB, about 0.7 s, on every first load. | Small: a step in the publishing script. The notes stay in the working file. | The main thread |
| 8 | A small offline cache (a service worker), so that pictures and the page stay on each iPad between lessons. | The second lesson opens in about a second, and a world already visited opens at once. On a shared network this is the biggest win over a term. | Medium. Each new version must replace the old cache cleanly, or a child keeps an old game: it needs a version key, and a test. | Marc's call, then the main thread |
| 9 | Load the next world's arrival painting early, while the child is in space or on the station. | The arrival painting is ready when the child lands. | Small, but it spends shared bandwidth on worlds a child may not visit. Only the arrival painting, and only after the page is idle. | The painted rooms thread |

**Most of the wait goes, for least work, with 1, 3 and 5.** Of the larger steps, 2 and 8 make the biggest difference: 2 within one lesson, 8 from one lesson to the next.

## What I could not measure

- **A real iPad with Safari,** and a real school network. Chromium's throttling sends data at a steady rate; a real shared network has bursts and drops.
- **14 iPads entering the same world at the same moment** (as when Marc says "everyone go to Tally"). Each one's share could then fall well below 1.5 Mbps. If so, multiply the waits above.
- **GitHub Pages' own caching** (it lets a browser keep a file for 10 minutes) and its gzip were imitated here, not measured on the live site. Marc's server was not contacted.
- **The tap.** "Tap works" means a typed "look" got an answer. A tap on the picture uses the same code once the page is ready, but was not timed.

## After 144.4: before and after (proposals 1 and 5 built)

Measured again the same way (`ONLY=` picks the places; results in `checks/visible_data/load_time_2026-12-11_144_4_ratio2.json` and `_ratio1.json`). Times are from entering the world.

**iPad screen (pixel ratio 2):**

| World | Arrival painting | Cadet standing, loaded | All pictures | Bytes | Cadet pictures |
|---|---|---|---|---|---|
| Tamber | 13.9 s → **8.4 s** | 14.1 s → **2.4 s** | 17.4 s → **8.7 s** | 2,948 → **1,470 KB** | 15 PNG, 1,882 KB → 15 WebP, 404 KB |
| Ossaline | 3.8 s → **3.5 s** | 13.1 s → **2.1 s** | 13.4 s → **4.8 s** | 2,242 → **764 KB** | the same |
| Orrindell | placeholder (no painting yet) | 12.0 s → **1.2 s** | 12.0 s → **3.4 s** | 1,989 → **511 KB** | the same |
| Chronosia | 11.5 s → **11.0 s** | 19.1 s → 25.7 s | not comparable (below) | 6,815 → **5,361 KB** | the same |
| Tally | 5.3 s → 5.3 s | 42.6 s → 39.5 s | 46.4 s → 45.5 s | 8,179 KB (no change) | already WebP; now standing first |

**Ratio 1:**

| World | Arrival painting | Cadet standing, loaded | All pictures | Bytes |
|---|---|---|---|---|
| Tamber | 5.1 s → **4.3 s** | 14.7 s → **2.3 s** | 15.7 s → **5.3 s** | 2,581 → **900 KB** |
| Ossaline | 2.3 s → **1.5 s** | 14.3 s → **1.8 s** | 14.4 s → **3.9 s** | 2,324 → **643 KB** |
| Orrindell | placeholder | 13.8 s → **1.2 s** | 13.8 s → **3.5 s** | 2,228 → **547 KB** |
| Chronosia | 4.7 s → **3.8 s** | 20.1 s → 20.0 s | not comparable | 6,341 → **4,684 KB** |
| Tally | 3.1 s → 2.5 s | 20.2 s → 17.1 s | 23.9 s → 22.7 s | 4,010 KB (no change) |

**The first screen of the game file:** 16 pictures, 1,274 KB (ratio 2) → **8 WebP, 256 KB**. All its pictures are in at 14.3 s → **9.6 s** (ratio 1: 13.5 s → 8.2 s). The first tap that works did not change (about 8.4 s at ratio 2; the page itself is most of it).

**What this shows:**
- In Tamber, Ossaline and Orrindell the cadet now stands on the painting about 2 seconds after arrival, not after 12 to 14 seconds. Tamber's arrival painting comes 5.5 seconds sooner on an iPad.
- **Chronosia's "all pictures" is not comparable:** its flying bird asks for the same small picture again and again (about 200 asks), so the time ends whenever the bird last flew (38 s before, 98 s after). Its bytes and arrival painting are the fair numbers. Its cadet still waits behind its 3.7 MB of PNG trees (proposal 3, on hold).
- **Tally: the cadet waits about 40 seconds on an iPad.** Tally's room shows at 5.3 s, but the cadet's own pictures queue behind all 26 room paintings (8 MB), and finish at about 40 s. Until then, the child sees the room with no cadet. Proposal 2 (the arrival room first) is what fixes this; it waits for 134.6.
- Found while measuring: the same timing gap also makes the arrival painting itself load as JPG, and the robot and things as PNG, in Chronosia, Tamber, Orrindell and Ossaline (for example `tm_ts01_2360.jpg`, 421 KB). A WebP copy may be smaller. Not changed: it was not asked for, and it needs its own soft-edge and colour check. [Proposal]
