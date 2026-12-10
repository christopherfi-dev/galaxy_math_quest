# Pomberra: the map and every screen

**Date:** 10 December 2026. **From:** the Numerix writer. Everything is **[Proposal]**; the places come from Draft B2 unless marked *added*.
**The size:** 12 screens, as Orrindell. **The camera:** a stage, as in Tamber and Orrindell; ways out at the edges; the bottom eighth plain.
**The paths:** `data/world_graph.json` holds them. Left pairs with right, back with bottom, and the boat with the boat. Checked by `checks/pomberra_numbers_check.py`.

```
   PM11 Bare Orchard ── PM10 Ondervale Fair Field ── PM12 Ondervale boat steps
        │                      │                            ┊ boat
   PM08 Rib Path         PM07 Springmoss plain        PM09 Reed Cut landing
        │                      │                            │
        └──────────── PM05 Wayhouse at Loamlip ─────────────┘
                               │
   PM06 Packing Room ── PM04 Sorting Barn
                               │
   PM03 Lower terraces ── PM02 Upper grove
                               │
                        PM01 Landing shelf  (the ship)
```
(PM05's four ways: left to PM04, back to PM07, right to PM08, bottom to PM09.)

## The screens

| Code | Screen | Ways out | What the child sees and does |
|---|---|---|---|
| **PM01** | Landing shelf | bottom → PM02 | A rocky shelf high on the hillside. Below, the grove's terraces step down the slope. Far off, the green springmoss plain, and on a low hill across it, small roofs: Ondervale. Grey clouds behind the far hills. |
| **PM02** | Upper grove | back → PM01; left → PM03; bottom → PM04 | Tumbletrees in straight rows, clusters of dusty-red pods under the leaves. A **spare pod rake** on the wall. An empty **shoulder basket**. A stone **water trough**. A pile of **empty nets** (under it: **the six-notch ring**). **Gisla Pundy**, with **Ondervale's message** (a scored wooden board; the game draws its words). |
| **PM03** | Lower terraces | right → PM02 | More rows. **Heaps of pods** rolled against the low terrace walls. A tumbletree with cracked pods in the grass under it, and a broken rake behind it. Sick pickers resting on a bench, sneezing. |
| **PM04** | Sorting Barn | back → PM02; right → PM05; left → PM06 | A barn on thick stone legs, walls of golden husk bricks. **The sorting table:** pods roll along it, and cracked ones drop into a bin. **The crates** at the packing end: wooden dividers make rows of square cells. **Bundle sacks.** **The weighing hook** with a pointer and a red mark on its post. **Tamsin Brack** on her high stool. |
| **PM05** | Wayhouse at Loamlip | left → PM04; back → PM07; right → PM08; bottom → PM09 | A long low shed on stone legs at the edge of the plain, a ramp at each end. **Sproddles** chewing. **Harnesses** on pegs, each with a gap in its frame. **A cracked ring** on a shelf. **Moss-sledges.** **A torn patch** of springmoss beyond the ramp (a moss-hopper pops out). **Fenn.** The three ways across. |
| **PM06** | Packing Room *(added)* | right → PM04 | Behind the barn: stacks of empty crates of different sizes, spare dividers, a crate-maker's bench, sacks hung in rows. Tamsin's ledger board (the game draws the marks). |
| **PM07** | Springmoss plain | bottom → PM05; back → PM10 | The straight way: green, flat, bouncy, wind ruffling the moss. Walkers go in a line with gaps between them. A torn hollow here and there. |
| **PM08** | Rib Path | left → PM05; back → PM11 | Long bare rock ridges curving round the plain like a giant's ribs. Cart ruts. Safe, slow, far. |
| **PM09** | Reed Cut landing | back → PM05; boat → PM12 | A narrow channel through tall reeds. **Small flat boats** at a jetty; each takes only a few crates. Ripples. Every splash is a danger to the pods. |
| **PM10** | Ondervale Fair Field | bottom → PM07; left → PM11; right → PM12 | The town's green on its low hill. Families waiting with trowels. Bunting of husk-brick beads (no letters). The planting plan board (the game draws it). |
| **PM11** | The Bare Orchard *(added)* | bottom → PM08; right → PM10 | Rows of cut stumps where the rotted trees stood. Fresh holes dug in rows, waiting. At the end of the quest, rows of new seedlings. |
| **PM12** | Ondervale boat steps *(added)* | left → PM10; boat → PM09 | Stone steps down to the Reed Cut's far end. Boats tie up here. |

## Things a child can take

| Thing | Where | Used for |
|---|---|---|
| Pod rake | PM02 | Picking clusters (N2) |
| Shoulder basket | PM02 | Carrying picked clusters to the barn |
| The six-notch ring | PM02, under the nets | Mending a sproddle harness (the sproddle route in N5) |
| A cracked pod | PM04, the bin | A smell, a lesson about splitting; not used |
| A bundle sack | PM04 | Filling a walker's load (N4) |
| Ondervale's message | PM02 | Kept in the Bag after N1, to read again |

## States: what changes in the pictures

- **PM02, PM03:** the trees full, then picked (clusters are cut-outs the game removes as the child picks).
- **PM04:** crates empty, then full (the game draws the pods in the cells: they are the task).
- **PM05:** a harness with its gap, then with the ring (a cut-out).
- **PM07, PM08, PM09:** the run played out (walkers, sproddles or boats as cut-outs).
- **PM11:** stumps and empty holes, then new seedlings in rows (the game draws the rows: they are the payoff and must match the order).
