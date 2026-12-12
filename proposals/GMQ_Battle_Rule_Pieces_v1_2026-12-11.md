# The battle rule: every piece of work, for Marc to sort (11 December)

The help-after-a-miss builder, on the main thread's ask. This is a list and a design only. Nothing in the game or on the server has changed.

## Marc's new rule, in three steps (waiting for his yes)

[Source: Marc, 11 December, night; `INFO_FROM_MARC.md`, the last four entries] Read as three steps:
- **A job** (one station task, one Tamber puzzle, one small world) gives +1 battle, up to 3.
- **A mini-quest** (a bigger piece, about 10 to 30 minutes) fills the battles back up to 3.
- **A world or moon quest** (the one that gives its ultra card) adds +3 saved. Saved battles can go past 3.

Already decided: the small rewards stay +1, up to 3. The battles up to 3 are used before the saved ones. There is no top limit on saved battles. Each job counts once.

To choose, Marc needs to see what is a job, what is a mini-quest and what is a world quest. This note lists them.

## How I made the list

- **From the game's code, not the notes.** I found every place in `prototypes/kis_station_sketch.html` that writes a line to the record (`S.log`): 76 places.
- I took each line's "what" text as the code writes it. Where the text is built from a table (the station's tasks, Chronosia, Tamber, Orrindell, the small worlds), I read the table from the running game.
- **What the battle count does with these lines today** (`gmqBattleCount`):
  - It counts each different "what" once.
  - A line with `quest: true` is a quest. Every other line is a job.
  - It leaves out three lines: "Practice battle", "Practice credits turned in", and "Ship part: …".
  - Finds (secrets) and asteroid belts are counted from their own lists, not from these lines.
- **Times are guesses** [Proposal]. I judged each piece by:
  - the number of steps the child takes;
  - how much there is to read;
  - whether it is one answer or a puzzle with parts;
  - whether it is done away from the iPad (a "real-life" task with a teacher's code).

  The sizes are about 5, 10, 20 and 30 minutes. A real class will differ, child by child.

## 1 and 2. Every piece that writes a record line

Each row gives: the exact "what" text; whether the line has `quest: true` ("Q" in the table); a rough time (a guess); and why.

### The KIS Station: the 15 tasks

The "what" is the task's name from `TASKS`, written by `taskWon` (and, for five tasks, by an older path with the same words). None has `quest: true`. Four tasks are "real-life": the child does them at a table or a wall and the teacher gives a code. Each of those four also has an iPad version, which writes the same "what".

| What | Part | Q | Time (guess) | Why |
|---|---|---|---|---|
| Asteroid Field | Shield | no | 10 | Rows and rocks, a few answers, a picture puzzle. |
| Energy Grid | Shield | no | 10 | Share cells into sections, then check. |
| Shield Calibration | Shield | no | 20 (real-life) | Tokens on a mat, shown to the teacher; or the iPad version, about 10. |
| Alien Artifacts | Engine Core | no | 10 | Count, then open the cage. |
| Alien Species | Engine Core | no | 10 | Build a bar graph from a scan. |
| Star Map | Engine Core | no | 30 (real-life) | Paint a star map on paper, then add; the iPad version, about 15. |
| Weapons Coding | Weapons | no | 10 | Odd and even, at the cannons' lock. |
| Ammo Count | Weapons | no | 5 | Make each rack even. |
| Target Practice | Weapons | no | 20 (real-life) | Throw, keep a running total; the iPad version, about 10. |
| Fuel Calculation | Navigation | no | 10 | Subtract, with steps on the gauge. |
| Coordinate Plotting | Navigation | no | 10 | Hops on a grid. |
| Cargo Load | Navigation | no | 10 | Choose crates to make exactly 30. |
| Circuit Connection | Power | no | 10 | Place value, wire by wire. |
| Power Allocation | Power | no | 30 (real-life) | Base-ten blocks with a partner; the iPad version, about 15. |
| Emergency Power | Power | no | 10 | Regroup to an exact amount. |

Not counted: "Ship part: …" (the Lucky Draw choice after each part's three tasks).

### The asteroid belts (space)

| What | Q | Time (guess) | Why |
|---|---|---|---|
| Asteroid belt, level 1 to 14: to (galaxy) / practice | no | 2 to 3 a run | 10 quick answers against a clock. One line for each run, **passed or not**. |

Today a passed belt also counts in the belt list: 2 belts give +1. So a belt line counts twice, once as a job and once as a belt. A failed run still writes a line, and it counts as a job. See "Found" below.

### Skill stars (anywhere a skill check is offered)

| What | Q | Time (guess) | Why |
|---|---|---|---|
| The skill's name, for example "Times tables to 10", "Round to the nearest 100" (72 names in `LADDER`) | no | 5 | A short ladder of answers. One line each time a star is earned or tried. |

### Planet Voltara

| What | Q | Time (guess) | Why |
|---|---|---|---|
| Gumblefish Shells | no | 5 | Add 2-digit numbers. |
| Cross the river | no | 10 | Round to the nearest 100, on stepping stones. |
| Count the energy | no | 10 | Regroup, with blocks. |
| Home Street needs / Market Street needs / Factory Row needs | no | 5 each | Add many numbers on a street's board. |
| Is there enough? | no | 10 | Round, estimate, then subtract. |
| The energy plan, day 1, day 2, … | no | 10 each day | Choose places to light within the supply. |
| Morning report, day 2, day 3, … | no | 10 each day | Find the difference, then add, over several steps. |
| The hidden town | no | 10 | Rows of equal groups. |
| The Council's choice | no | 10 | Subtract, choose, and give a reason (or the real-life version). |
| Voltara: mud rats on Home Street / Market Street / Factory Row | no | 2 | A quick hazard of sums. One line, **beaten or ran away**. |
| Voltara: glass for the Clockmaker's lantern | no | 10 | Grams, times a ten, two steps. |
| Voltara: the Clockmaker's lantern, mended | no | 30 over three planets | The code calls it "A mini quest across three planets". |
| **Voltara shines** | **yes** | the whole planet: 60 or more, over several days | Both goals in one day. |

### Galactic Trade

| What | Q | Time (guess) | Why |
|---|---|---|---|
| Galactic Trade: scanned Planet A … T (up to 20) | no | 3 each | Round to 10 and 100, two boxes. |
| Galactic Trade, season 1, trip 1, … | no | 10 a trip | Plan a route, pay fuel, add what was earned. |
| **Galactic Trade: supplies for Voltara** | **yes** | 30 to 45 in all | Buy and sell within a budget. |

### The 20 small worlds

| What | Q | Time (guess) | Why |
|---|---|---|---|
| Star seed on (name) (Planet A … T), one for each of Ello, Veta, Tatian, Luellu, Lerusha, Ixixlu, Ruriya, Ixlumi, Molu, Zivale, Soum, Rinalo, Tavean, Tazu, Fimi, Molo, Firium, Shaziix, Shazium, Tamo | no | 5 to 10 each | Land, look around, answer the lock (round, add or subtract). The world's seed is also a find. |

### Planet Xylophora

| What | Q | Time (guess) | Why |
|---|---|---|---|
| Xylophora: four roofs | no | 10 | Cover a rectangle with squares. |
| Xylophora: four buildings | no | 15 | Area and perimeter of four rectangles. |
| Xylophora: the giant's skin | no | 10 | Area of a shape made of two rectangles. |
| Xylophora: the herder's field | no | 10 | Equal parts; one quarter. |
| Xylophora: the offcuts | no | 10 | Kinds of four-sided shapes. |
| Xylophora: more Homes | no | 10 | Sharing into equal groups. |
| Xylophora: the cutters' strips | no | 10 | Split a rectangle to multiply. |
| Xylophora: stone paths | no | 10 | Equal groups under a limit. |
| Xylophora: the giant hums / the leaf print | no | 1 each | Secrets (no maths). |
| **Xylophora: the colony** | **yes** | the whole planet: 60 to 90 | A map with a key. |

### Planet Brindaro

| What | Q | Time (guess) | Why |
|---|---|---|---|
| Brindaro: the measuring rod | no | 10 | Fractions on a number line. |
| Brindaro: Unit Alignment, eight things measured | no | 20 | Eight things measured to the half centimetre. |
| Brindaro: the line plot | no | 10 | Show and read measurements. |
| **Brindaro: the Chaos Guardian** | **yes** | 15 (the planet in all: 60) | Measure exactly, and compare with a claim. |

### Operation Stardust: Tally Station

| What | Q | Time (guess) | Why |
|---|---|---|---|
| Tally Station: Handbook check, chapter 1 … 5 | no | 5 each | Short checks after reading a chapter. |
| Tally Station: the visitors' book | no | 15 | A tally, then a picture graph. |
| Tally Station: the shuttle's log | no | 10 | Two bar graphs read together. |
| Tally Station: the warmth chart | no | 10 | A bar graph; outside a range. |
| Tally Station: the power board | no | 15 | How many more, in two steps. |
| Tally Station: the star count | no | 15 | A live tally, then a picture graph. |
| Tally Station: sorting the sealed stores | no | 10 | Sort the same things two ways. |
| Tally Station: what the crew ate | no | 10 | Two bar graphs; which fell the most. |
| Tally Station: the plants | no | 10 | Litres; two steps. |
| Tally Station: packing the food | no | 20 | People × months, labels, tally, check. |
| Tally Station: the tanks | no | 10 | A fraction on a gauge; litres. |
| Tally Station: the grow-light | no | 10 | Read a line graph. |
| Tally Station: the seedlings | no | 15 | Measure, a line plot, "at least". |
| Tally Station: the map in the beeps | no | 15 | A pattern; points on a grid. |
| Tally Station: the crew's scoreboard | no | 10 | A picture graph with a key. |
| Tally Station: Ravi's recording (the birthday hunt's end) | no | 10 | A tally, then a bar graph. |
| A game of cards with Chief Nok | no | 10 | A card battle, **won or lost** (not maths). |
| **Operation Stardust: launched** | **yes** | the whole station: 3 to 4 hours, over many lessons | Every job on the main road. |

### Tamber

The "what" is from `TMLOG`. It is written once, when the puzzle is done. **No Tamber line has `quest: true`.**

| What | Q | Time (guess) | Why |
|---|---|---|---|
| Tamber: the broken channel | no | 10 | Quarter metres that fill a gap. |
| Tamber: the turning bridge | no | 15 | Multiples; when two counts meet. |
| Tamber: the falling shutter | no | 10 | Stones × beats, before the run. |
| Tamber: the counterweight lift | no | 10 | Equal weights. |
| Tamber: the keeper's map | no | 15 | Area: panes that fill a frame. |
| Tamber: the sun cradle | no | 10 | Turning toward the low sun. |
| Tamber: a quiet place for Fessk | no | 20 | "A quest": out of the wind, the singing and the frost. |
| Tamber: a little of noon for Ilvo | no | 20 | "A quest": the lantern filled with light (the world's end). |

### Orrindell

The "what" is from `ORLOG`. **No Orrindell line has `quest: true`.**

| What | Q | Time (guess) | Why |
|---|---|---|---|
| Orrindell: which panel is gone | no | 15 | Cells, sides and square corners. |
| Orrindell: whose step holds the light | no | 10 | Four-sided shapes. |
| Orrindell: Bram's round mirror | no | 5 | Reasoning from a shape. |
| Orrindell: binding the panel home | no | 10 | The way round a shape. |
| Orrindell: sharing the light | no | 10 | Four equal parts, each a quarter (the world's end, slice 2). |

### Ossaline

[Corrected 12 December] Since 140.1 (merged after this list was first written), Ossaline writes one line per puzzle, from `OSLOG`. **No Ossaline line has `quest: true`.**

| What | Q | Time (guess) | Why |
|---|---|---|---|
| Ossaline: the new turning | no | 10 | A turning of four, counted on to a fire number. |
| Ossaline: Yawn's fires | no | 10 | Even numbers and multiples of four, and why. |
| Ossaline: across the Flats | no | 15 | Which spout fires next, stone by stone. |
| Ossaline: the gatherers' strip | no | 15 | 4 × 5 = 5 × 4; turnings of four as fires. |
| Ossaline: Little Kettle | no | 15 | Multiples of five; when Grumble fires next (the world's end, with the keepsake card). |

### Chronosia (on hold, listed)

| What | Q | Time (guess) | Why |
|---|---|---|---|
| Chronosia: Fix the clocks / The seventh quake / Who goes where? / The Council timetable / The sleepy tortoise / Wind the Clockwork Cougar | no | 10 to 15 each | The six jobs (`CQ`). |
| Chronosia: the (find), for each of the finds with a puzzle (small burrow, carved stone, hollow tree, big nest, broken arch, time portal, chart house, danger meter, old sundial, little boat, tin box), and the backward mountain | no | 5 to 10 each | A puzzle at a find. A find without a puzzle (still pool, dark cave, stone door and others) writes the same kind of line, with the skill "A secret"; it counts as a job today. |
| Chronosia: the time portal case | no | 20 | Time, fractions, a grid, reasoning. |
| Chronosia: the flooded passage / the gear door | no | 10 each | A timetable; equal groups. |
| Chronosia: a time wisp | no | 2 | Quick practice, **caught or slipped away**. |
| Chronosia: the bottom of the slow pond / the Clockwork Cougar guards the time portal / the buried sundial | no | 1 each | Secrets. |
| **Chronosia: Timekeeper Cadet** | **yes** | the whole planet: 2 hours or more | Every job on Chronosia. |

### Not reachable by a child now (listed for completeness)

The old Operation Stardust mission ship writes these lines, but no child can reach it now (143.3):
- Stardust: the wall chart / the last-quarter locker / the fuel / what the crew ate / the greenhouse;
- Report home: …;
- Project Second Home: judge a planet (…);
- Stardust: the signal;
- **Stardust: cleared for launch** (`quest: true`).

## 3. My sorting, for Marc to tick [Proposal]

How I sorted:
- A **job** is one answer or one puzzle, about 5 to 15 minutes.
- A **mini-quest** is a bigger piece with its own small story, about 20 to 30 minutes, or a group of jobs that ends in something.
- A **world quest** is the one line that says a world is finished: it gives the ultra card.

| Piece | Job (+1, up to 3) | Mini-quest (fill to 3) | World quest (+3 saved) |
|---|---|---|---|
| Each of the 11 iPad station tasks | ☐ ✔ | ☐ | ☐ |
| Each of the 4 real-life station tasks (Shield Calibration, Star Map, Target Practice, Power Allocation) | ☐ | ☐ ✔ | ☐ |
| All 15 station tasks done (the ship ready) | ☐ | ☐ | ☐ ✔ (see unsure) |
| Each skill star | ☐ ✔ | ☐ | ☐ |
| Each Voltara job (Gumblefish Shells, Cross the river, Count the energy, the three streets, Is there enough?, The hidden town, The Council's choice, glass for the lantern) | ☐ ✔ | ☐ | ☐ |
| Voltara: the Clockmaker's lantern, mended | ☐ | ☐ ✔ | ☐ |
| Voltara shines | ☐ | ☐ | ☐ ✔ |
| Each Galactic Trade planet scan | ☐ ✔ | ☐ | ☐ |
| Galactic Trade: supplies for Voltara | ☐ | ☐ ✔ | ☐ |
| Each small world (its star seed) | ☐ ✔ | ☐ | ☐ |
| Each Xylophora job (8) | ☐ ✔ | ☐ | ☐ |
| Xylophora: the colony | ☐ | ☐ | ☐ ✔ |
| Brindaro: the measuring rod, the line plot | ☐ ✔ | ☐ | ☐ |
| Brindaro: Unit Alignment, eight things measured | ☐ | ☐ ✔ | ☐ |
| Brindaro: the Chaos Guardian | ☐ | ☐ | ☐ ✔ |
| Each Tally job (15), Ravi's recording, each Handbook chapter (5) | ☐ ✔ | ☐ | ☐ |
| Tally Station: packing the food | ☐ | ☐ ✔ | ☐ |
| Operation Stardust: launched | ☐ | ☐ | ☐ ✔ |
| Each Tamber puzzle (channel, bridge, shutter, lift, map, cradle) | ☐ ✔ | ☐ | ☐ |
| Tamber: a quiet place for Fessk | ☐ | ☐ ✔ | ☐ |
| Tamber: a little of noon for Ilvo (the world's end) | ☐ | ☐ | ☐ ✔ |
| Each Orrindell puzzle (4) | ☐ ✔ | ☐ | ☐ |
| Orrindell: sharing the light (slice 2's end) | ☐ | ☐ | ☐ ✔ (see unsure) |
| Each Ossaline puzzle (the new turning, Yawn's fires, across the Flats, the gatherers' strip) | ☐ ✔ | ☐ | ☐ |
| Ossaline: Little Kettle (the world's end) | ☐ | ☐ | ☐ ✔ |
| Chronosia (on hold): each job and find puzzle; the time portal case | ☐ ✔ | ☐ ✔ (the case) | ☐ |
| Chronosia: Timekeeper Cadet | ☐ | ☐ | ☐ ✔ |
| Small rewards: 3 finds, or 2 asteroid belts (already decided: +1, up to 3) | ☐ ✔ | ☐ | ☐ |

### Pieces I am unsure of, and why

- **The energy plan, day N; Morning report, day N; Galactic Trade, season S, trip T.** Each day or trip has its own words, so today each one counts again. The maths is new each day, but a child could replay days for more battles. Marc said each job counts once. [Proposal: one job for the first day's plan, one for the first morning report, one for the first trip; later days count nothing.]
- **Lines written for a try that failed:**
  - a belt run not passed;
  - mud rats that ran away;
  - a time wisp that slipped away;
  - a lost game of cards with Chief Nok.

  Today each failed try counts as a job, once. [Proposal: only a success counts. The line already says which.]
- **Asteroid belts count twice** today: as a job line, and as a belt. [Proposal: belts count only as belts (2 belts, +1).]
- **A game of cards with Chief Nok** is a card battle, not maths. [Proposal: it earns nothing.]
- **The station as a whole.** Finishing the 15 tasks writes no "quest" line today, and the station has no ultra card. Is the station a world quest (+3 saved), or is the ship itself the reward?
- **Galactic Trade: supplies for Voltara** is marked a quest, but it is a part of the Voltara trip, not a world. The class board draft gave it an ultra card. Mini-quest, or world quest?
- **Tamber and Orrindell have no world-quest line.** Ilvo's lantern (Tamber) and "sharing the light" (Orrindell, slice 2) end their worlds today. Orrindell is only two slices in, so its end may move.
- **Ossaline has no world-quest line** (its five puzzle lines came in 140.1). Little Kettle ends the world today.
- **Real-life station tasks** take 20 to 30 minutes away from the iPad, but they are "one station task" in Marc's own example of a job.
- **Skill stars** can be tried more than once. A different skill each time is a new line, so a child who does many short ladders earns more. Five minutes each seems fair as a job.
- **Times.** Every time above is a guess from the code. Marc knows his class; a time he gives wins.

## 4. What the save and the server would need (design only)

**Today.** The count is worked out from the save every time, in the game and on the server alike (`gmqBattleCount`; `engines/gmq-world/server/battle-count.js`; `api/gmq-world-count.php`; `checks/server_battle_count_check.js` compares the two on 5,000 games).

A page cannot claim more battles than its record shows, because the server works the count out again from the save. Order does not matter: battles = 3 + earned − used.

**Why the new rule needs order.** "Fill back up to 3" depends on when things happened. A mini-quest done when 3 battles are waiting gives nothing; done after the battles are used, it gives 3. So a sum is no longer enough.

**What I would do [Proposal]: replay the record in order.**
- **The record is already in order.** `S.log` is a list, newest at the end. Every job, mini-quest and world quest writes its line at the moment it is finished. Every battle that counts writes a line too: "Practice battle", for the computer and for live battles alike.
- So the two counts can be worked out by walking the record from the start, the same way in the game and on the server:
  - start: **up to 3** = 3, **saved** = 0;
  - a new job line (a "what" not seen before, and a success): up to 3 = min(3, up to 3 + 1);
  - a new mini-quest line: up to 3 = 3;
  - a new world-quest line: saved = saved + 3;
  - a battle line: use one from "up to 3" if there is one; if not, one from "saved";
  - a small reward (a third find, a second belt): the same as a job.
- **Two counts kept, nothing new stored.** "Up to 3" and "saved" come out of the walk; the save stores no number that a page could change. The server can still work them out from the save, as it does today.
- **Which piece is which step:** one shared table, from a "what" (or a pattern such as `Asteroid belt, level`) to job, mini-quest or world quest. It lives in `battle-count.js` and its PHP copy, and the check compares the two.
- **Two things the record lacks today, to add first:**
  - **Finds:** today they are kept only in their own lists (`S.secrets`, `S.sd.finds` and the others), with no time. Each new find would write a line ("Find: …"), so its place in the order is known.
  - **Live battles from another iPad:** the server counts them (`live_used`). If the server's count is more than the battle lines in this save, the walk takes the extra battles at the end.
- **An old save carries over** (Marc's reading, already noted):
  1. At the switch, work out today's "battles left" by the old rule.
  2. Write one line: "Battle count: new rule from here", holding up to 3 = min(3, left) and saved = left − that.
  3. The walk starts from that line. Every "what" before it is already counted, so it never counts again.
  4. The server reads the same line. A save with no such line is walked from the start with the old rule's answer as its start, so both sides agree.
- **The server stays the same as the game:**
  - The new walk goes into `battle-count.js`, with the same function copied into the game between its BATTLECOUNT lines and into `gmq-world-count.php`.
  - `server_battle_count_check.js` grows to compare them on 5,000 made-up games, now with shuffled orders, old saves, the carry line and extra live battles.
  - `battle_count_wired_test.js` checks the game's copy.
  - The class link can take the new rule only when Marc puts the new server file on his site at the same time.
- **What a forged page could still do:** reorder its own record to get the most refills. The most it can gain is bounded by the work it really has, as today (the server only counts lines the save holds). If that matters, the server can keep its own order: the time each save first showed each new line. That costs a small store per cadet. [Proposal: not needed for a class of 14.]

**The other way, and why not:** keep the two numbers in the save, and change them as things happen. That is simpler, but the server could no longer check them: a page could write any number. The server today never trusts a number the page sends.

## Found while listing

- [Corrected 12 December] Ossaline writes its five puzzle lines since 140.1; like Tamber and Orrindell, it has no `quest: true` line.
- **A failed try counts as a job today:** belt runs, mud rats, time wisps, Chief Nok's cards. This is under the old rule, which is Marc's, so I have not changed it. I am only reporting it.
- **Asteroid belts count twice today** (as jobs and as belts).
- **Day-by-day and trip-by-trip lines** (Voltara's plan and report, Galactic Trade's trips) earn again each day under today's rule.
- **Tamber, Orrindell and Ossaline have no `quest: true` line**, so none gives a quest's battle today.

## What I could not check

- How long each piece really takes a Grade 3 child. Every time here is a guess from the code.
- Whether a line can be written twice by two paths in a way the "count once" rule misses. The five old station widgets write the same "what" as `taskWon`, so they count once. I did not play every path.
