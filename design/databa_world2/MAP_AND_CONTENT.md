# Hethra: the map and every screen

**Date:** 10 December 2026. **From:** the Databa writer. Everything is **[Proposal]**; places come from Draft A unless marked *added*.
**The size:** 12 screens, like Orrindell and Pomberra. **The camera:** a stage, as in Tamber; ways out at the edges; the bottom eighth plain.
**The paths:** `data/world_graph.json`. Left pairs with right, back with bottom. Checked by `checks/hethra_numbers_check.py`.

```
                     HE01 Landing shelf
                            │
   HE04 Teffin's home ── HE02 Hollowside lane ── HE05 Oolu's home
                            │
   HE06 Gumbal fold ──── HE03 Weighing Stone square
                            │
   HE08 Lowfold mouth ── HE07 The fork ── HE10 The ridge path
        │                                     │
   HE09 Lowfold floor                    HE11 Thornmouth
                                              │
                                         HE12 Thornmouth's far end
```

## The screens

| Code | Screen | Ways out | What the child sees and does |
|---|---|---|---|
| **HE01** | Landing shelf | bottom → HE02 | A shelf of red stone. Grit hisses across it. Below, tall red rock fins with round doors on one side of each. A thin streamer flies over the roofs. |
| **HE02** | Hollowside lane | back → HE01; left → HE04; right → HE05; bottom → HE03 | A sandy lane between rock fins. Round stone doors, all on the sheltered side. Stones tied under a bench. A child's grit-hood on a peg. |
| **HE03** | The Weighing Stone square | back → HE02; left → HE06; bottom → HE07 | A round open square. In the middle, **the Weighing Stone**, taller than an Ammick, with **year lines** carved up one face. **The streamer pole** beside it, with **four storm jars** at its foot, each painted with its side's sign (a rising sun, a setting sun, a snowflake-like frost sign, a flame). Under a low stone shelter, **the pebble board** (four rows of eight holes). |
| **HE04** | Teffin's home *(inside)* | right → HE02 | A floor that slopes down to the door. Orange blankets on the walls. **The pebble pouch** on a hook. **Marking chalk** in a jar by the cooking fire. **The grass stick** on a shelf. A wide cup on a low table. |
| **HE05** | Grandmother Oolu's home *(inside)* | left → HE02 | Smaller, older. A loom with half a blanket. A bowl with a stone tied under it. A grit-hood, very old, folded. Oolu by the fire. |
| **HE06** | The gumbal fold *(added)* | right → HE03 | A walled yard against a rock fin, a gate, a trough. Gumbals snoring in the lee of the wall. Nub. A pile of shorn fur. |
| **HE07** | The fork below the village *(added)* | back → HE03; left → HE08; right → HE10 | The path splits: down into a deep cleft (Lowfold), or up over a ridge (Thornmouth). A stack of fresh banded poles waiting to be planted. |
| **HE08** | Lowfold mouth | right → HE07; back → HE09 | The valley's narrow mouth. The walls rise steep and high. The wind drops to a whisper. |
| **HE09** | Lowfold floor | bottom → HE08 | Short, soft, very green grass. Old **drift poles** along the floor, grit to different bands. A half-buried **herder hut** (inside: a shearing comb with a cracked handle, reed bedding, an empty water skin, scratched words on the wall). |
| **HE10** | The ridge path *(added)* | left → HE07; back → HE11 | The path climbs over a bare ridge into the full Scour. Grit-hoods down. |
| **HE11** | Thornmouth | bottom → HE10; back → HE12 | Wide and open. Long tough grass in clumps. **Snagthorns** with grit heaped behind them on one side. **Curved stone walls.** Fewer drift poles. |
| **HE12** | Thornmouth's far end *(added)* | bottom → HE11 | A fallen wall, stones scattered. The last drift pole, leaning. The ground bare on one side of every bush. |

## Things a child can take

| Thing | Where | Used for |
|---|---|---|
| The pebble pouch | HE04 | Carrying pebbles for the jars and the board (D1, D3, D4) |
| Marking chalk | HE04 | Marking which blades have been measured (D4) |
| The grass stick | HE04 | Measuring grass (D4) |
| A grit-hood | HE02 | Walking in the full Scour on the ridge path (HE10). Without it: "The grit stings your eyes. You turn back." |
| A fresh banded pole | HE07 | Planting a new pole (D2) |
| The shearing comb | HE09 | Teffin mends it; a thank-you, not a puzzle |

## States: what changes in the pictures

- **HE03:** the streamer flies a different way in each storm (a cut-out the game turns). The jars fill and empty (the game draws the pebbles in a close-up). The board's holes fill (the game draws them).
- **HE03, every afternoon:** the Scour rises (a grit layer the game draws over the picture).
- **HE09, HE11:** grit on the poles (the game draws the grit's top, per child).
- **HE06:** gumbals come home in the evening (cut-outs).
