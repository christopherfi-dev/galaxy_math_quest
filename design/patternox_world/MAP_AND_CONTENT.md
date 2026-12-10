# Ossaline: the map and every screen

**Date:** 10 December 2026. **From:** the writer. Everything is **[Proposal]**; places come from Draft B unless marked *added*.
**The size:** 12 screens. **The camera:** a stage; ways out at the edges; the bottom eighth plain. **Paths:** `data/world_graph.json`, checked by `checks/ossaline_numbers_check.py`.

```
                    OS01 Landing slope
                           │
   OS03 A home ──── OS02 Kettlestep rows ──── OS11 Rim Ledge, west
                           │                        │
   OS05 Bakehouse ── OS04 Bakehouse yard       OS12 Rim Ledge, east
                           │                        │
                    OS06 The Wait-House             │
                           │                        │
                    OS07 Flats' near edge           │
                           │                        │
                    OS08 Middle of the Flats        │
                           │                        │
                    OS09 The far edge ──────────────┘
                           │ (right)
                    OS10 The salt pans
```

| Code | Screen | Ways out | What the child sees and does |
|---|---|---|---|
| **OS01** | Landing slope | bottom → OS02 | Warm grey ground that ticks as it cools. Below, the pale cracked valley and five dark holes in a curve. A spout fires; mist drifts and thins. |
| **OS02** | Kettlestep rows | back → OS01; left → OS03; right → OS11; bottom → OS04 | Round orange-clay houses with wide brimmed roofs and gutters; clay pipes down to a stone tub by each door; copper pipes knocking. A path climbs right to the rim. |
| **OS03** | A Thessli home *(inside)* | right → OS02 | A warm floor; the **peg board by the hearth** (five painted pegs on a board; the game draws which peg is moved); a stone tub of warm water; a cot; a bowl of spout-bread. |
| **OS04** | Bakehouse yard | back → OS02; left → OS05; bottom → OS06 | The Bakehouse's door; a **bench** (under it: **the cloth strip**); the wash-house with racks over a vent that sputters; a cooling shelf of bread. |
| **OS05** | The Bakehouse *(inside)* | right → OS04 | The stone oven over a crack; **Quenna's bread paddle**; trays of black bread; Quenna. |
| **OS06** | The Wait-House | back → OS04; bottom → OS07 | A long open hall. **The wait-wheel** (five carved spouts, one arm); benches; **crossing boots** in rows; a tall **water jar**; **the crossing slate** with six names not rubbed off; Corvel Wey. |
| **OS07** | The Flats' near edge | back → OS06; bottom → OS08 | The edge of the Flats, the five spouts in a curve beyond. Painted stones start here. **The spouts fire here, one at a time** (P1). |
| **OS08** | The middle of the Flats | back → OS07; bottom → OS09 | Painted stones in lines from spout to spout; ollops on warm rims; **Little Kettle's rim**, cold, no ollops, bubbling far below; **a lost crossing boot** near Copperthroat; spreading orange crust. |
| **OS09** | The far edge | back → OS08; right → OS10; left → OS12 | A wooden marker post with a small wait-wheel nailed to it, its arm on green. |
| **OS10** | The salt pans *(added as a place)* | left → OS09 | Wide white salt pans; the gatherers' camp: sacks of salt, scrapers, a small fire; Ivet, Pirro and four more. |
| **OS11** | Rim Ledge, west | left → OS02; bottom → OS12 | A narrow path through brindletrees on the valley's high edge; bark peeling in sheets; the Flats far below. |
| **OS12** | Rim Ledge, east | back → OS11; right → OS09 | The ledge curving down to the far side; Grumble's mist can roll up here. |

## Things a child can take

| Thing | Where | Used for |
|---|---|---|
| The cloth strip (old turning) | OS04, under the bench | Seeing the old order; given back to Pirro |
| A blank strip and colour patches | OS06 (Corvel gives them) | Recording the new turning (P1) |
| Crossing boots | OS06 | Walking on the Flats (without them: "The crust is too hot through your shoes.") |
| A bowl of spout-bread | OS03, OS04 | A gift; Pirro is hungry |
| A water skin, filled at a tub or the jar | OS02, OS06 | Pouring into Kettle's throat (P5) |
| The lost crossing boot | OS08 | Pirro's; given back |
| A strip of brindle bark | OS11 | Nothing (it does not burn: the child can find that out at the oven) |

## States

- **OS07, OS08:** each spout firing (the game plays a column and mist over the picture); the ollops rolling (cut-outs).
- **OS06:** the wheel's arm and its five carvings (the game draws the arm and which carving is skipped).
- **OS08:** Kettle silent, then firing again (a column the game draws).
- **OS05:** black bread, then golden (cut-outs).
