# Hethra: the five parts of the Watching, their numbers, and their help

**Date:** 10 December 2026. **From:** the Databa writer. Everything is **[Proposal]** unless marked.
**Standards** [Source: the conductor, 10 December]: 3.MD.3 (picture and bar graphs with scales; one- and two-step "how many more / how many less"), 3.MD.4 (measure lengths to halves and quarters; show them on a line plot).
**The rule** [Source: the conductor]: "The data must be something the world's people really need to collect and read for a reason, and the child gathers it, not only reads a finished chart."
**Checked by:** `checks/hethra_numbers_check.py` (10,000 seeds). Every number rule below is tested there.

## Where the data lives in the world

| Maths | The world's own reason and tool | What the child gathers |
|---|---|---|
| Picture graph with a scale (3.MD.3) | The pebble board. Its rows are too short for this year's storms, so the families agree: one pebble for two storms. | Live storms: reads the streamer, drops a pebble in the jar. Empties the jars onto the board. |
| Bar graph read in equal units (3.MD.3) | Drift poles: equal bands, one hand each. | Reads the grit's top on each pole in each valley. |
| Bar graph with a scale (3.MD.3) | The count pole for the Weighing Stone: each band stands for two gumbals, because a pole has only ten bands. | Sorts the herd in the fold (full or thin) and paints the bands. |
| Line plot, halves and quarters (3.MD.4) | The grass stick (notches, halves, quarters) and a marked plank. | Measures blades in each valley and puts a pebble above each length. |
| "How many more" questions (3.MD.3) | Weighing Day: the families ask. | Answers from their own board, poles and plank. |

No line names graphs, scales or measuring as a lesson.

**The unit is the notch** [Proposal, the conductor's decision on 10 December; Marc can change it]. It is not called an inch, because a length on a screen cannot match a real inch (Brindaro's ruler says the same of its centimetres). 3.MD.4's skill is measuring to the half and quarter and plotting those lengths. The notch keeps that skill whole.

## D1. The storm watch (slice 1; 3.MD.3)

**Story reason:** the families will not guess. Lowfold's mouth faces the sunset side. If most storms come from the sunset, grit pours into Lowfold. Oolu says it has always been "mostly the cold side". Teffin says not. Nobody has emptied the jars yet this season.
**The tools:** the streamer pole and four storm jars (sunrise, sunset, cold, warm); the pebble board, four rows of eight holes.

**Part 1, gather (the child's own data).** Three afternoons, three live storms (each child's sides come from the seed). The grit comes streaming in from one side of the picture. The child reads it and drops a pebble from the pouch into that side's jar.
- **Show-how, once, before the first storm** (a new tool; no answer given): Teffin points at the streamer. "The streamer flies away from the storm, the way your hood flaps behind you when you walk into the wind. The pebble goes in the jar the grit comes *from*."
- **After a miss** (the jar the streamer points to): "That's the side the streamer is flying toward. The grit is coming from the other side." The pebble comes back out; the storm is still blowing.

**Part 2, the board.** The jars are emptied one at a time onto a cloth. The child counts each side's pebbles (the game draws them loose, not in groups). Oolu counts the holes: "Eight in a row. That sunset jar would never fit." The families agree, by Ammick custom, with hands flat on the ground: **one pebble on the board for every two storms.**
- The child places, for each side, half that side's storms.
- **After a miss:** one for each storm → if it runs out of holes: "The row is full and there are still storms left. The families said one pebble for two." If it fits: "That's one for each storm. The families said one for two." Too few or too many by another amount: "That row shows *n × 2* storms. The jar held *c*."
- **Second miss, or "Show me" (together, smaller, a different thing):** Nub's friends in the fold. "Six calves. One pebble for two calves. Here's one pebble: two calves. Let's do the next together: two more calves, a second pebble. You finish." (three pebbles). Then back to the board.

**Part 3, read it.** Teffin and Oolu ask:
- "Which side brought the most storms?" (the child taps the jar or the row).
- "How many more storms came from the *most* side than from the *least* side?" Answer: in storms, *c_max − c_min*.
- **After a miss:** half that number → "That's how many more *pebbles*. Each pebble stands for two storms." *c_max* → "That's all the storms from the *most* side. How many more than the *least* side?" Other → "Count the extra pebbles in the longer row, then think what each pebble stands for."
- **Second miss, or "Show me":** Oolu's loom. "Four pebbles for blue thread, two for red. Each pebble is two skeins. Blue has two more pebbles. Two pebbles, two skeins each: we say the first two skeins together, you say the rest." (four skeins).

**The child's numbers (from the seed):** four storm counts, all even, all different, from 2 to 16. The largest is at least 10, so one pebble a storm can never fit a row of eight. Each jar holds at least one pebble before the live storms. Every side can be the largest. The answers *c_max − c_min*, its half, *c_max* and *c_max + c_min* are always different.

## D2. The drift poles (slice 2; 3.MD.3)

**Story reason:** Teffin says Lowfold is filling with grit. Oolu: "One drift is not a year." The poles in each valley show how deep the grit is.
**What the child does:** reads four poles in each valley, in hands (equal bands); plants the fresh pole; answers "Which valley's deepest grit is deeper, and by how many hands?"
**Numbers:** each pole has **nine** equal bands, so "bands still showing" (9 − *g*) can never equal the grit (*g*); grit 1–8 hands; one deepest pole in each valley; the two valleys' deepest differ, and the difference is never equal to either valley's deepest (so its miss lines never clash). [Updated by `SLICE_2.md`.]

## D3. The herd (slice 3; 3.MD.3, scale)

**Story reason:** half the herd grazes a day in each valley; they come home full or thin.
**What the child does:** sorts each half in the fold (full or thin), paints the count pole (one band for two gumbals; a pole has ten bands, so one band a gumbal would not fit), and answers "How many more came home full from Lowfold than from Thornmouth?" (or the other way round).
**Numbers:** each half 14–20 gumbals (even); full and thin even, 2 or more; at least one pen holds more than ten (so one band a gumbal cannot fit a ten-band pole); the two valleys' full counts differ, and the difference is never equal to either count. [Updated by `SLICE_2.md`.]

## D4. The grass (slice 3; 3.MD.4)

**Story reason:** Lowfold's grass is sweet but short; Thornmouth's is tough but long. Will there be enough?
**What the child does:** measures eight blades in each valley with the grass stick. Each blade ends exactly on a whole, half or quarter mark (the game draws them so; no rounding in this first line plot). On a marked plank, from 1 to 4 notches in quarters, the child sets a pebble above each length. Questions: the most common length in each valley; how many of Thornmouth's blades reach three notches or more. (No "how much longer" question: subtracting quarters is beyond 3.MD.4.) [Updated by `SLICE_2.md`.]
**Numbers:** Lowfold blades 1 to 2½ notches, Thornmouth 2 to 4 notches; each valley has one most common length.
**After a miss** (a pebble on the wrong mark): the blade lies along the stick again and the game shows where its tip ends. **Show me:** a gumbal's ear tuft against the stick, together.

## D5. Weighing Day (slice 4; 3.MD.3)

**Story reason:** the families choose.
**What happens:** the child stands at the Weighing Stone with the board, the poles and the planks. Four families ask four questions (all storms this season; the grit difference; all thin gumbals; whose grass is mostly longer), answered from the child's data; the questions and their help are in `SLICE_2.md`. Then the families press their hands flat on the ground and choose.
**The verdict comes from the child's own data** [Proposal]: three findings each point to a valley (the storm side; the deeper grit; more full gumbals). The valley with two or three points is chosen. The check shows both valleys can win (about 6 seeds in 10 Lowfold, 4 in 10 Thornmouth). Oolu is right for some children and Teffin for others. The year line on the Weighing Stone is carved where this child's data says it will be.

## Order and levels

| Part | Level | Standards |
|---|---|---|
| D1 | First (gather, scale 2) | 3.MD.3 |
| D2 | First (read in equal units) | 3.MD.3 |
| D3 | Middle (make a bar graph, scale 2) | 3.MD.3 |
| D4 | Middle (measure, line plot) | 3.MD.4 |
| D5 | Middle-high (two-step questions across graphs) | 3.MD.3 |
