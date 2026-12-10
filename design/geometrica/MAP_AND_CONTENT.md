# Orrindell: the map and every screen

**Date:** 10 December 2026. **From:** the Geometrica writer. Everything is **[Proposal]**; the places come from Draft B unless marked *added*.
**The size:** 12 screens for the first world. Tamber has 24, but Orrindell is Geometrica's first and is built slice by slice; more can join later.
**The camera:** each screen is a stage, as in Tamber and Chronosia. The child walks the open middle, the ways out sit at the edges, and the bottom eighth is plain for the game's bar.
**The paths:** `data/world_graph.json` is the machine-readable copy. A way out on one screen's left is the other screen's right, and back pairs with bottom (the same rule as Tamber, checked by `checks/geometrica_numbers_check.py`).

```
                 OR09 Glimmer Garden ── OR10 Helpers' slope
                        │                      │
                 OR07 Reed Causeway      OR08 Leaning Stones
                        │                      │
 OR04 Keeper's ── OR03 Hollowreach ──── OR05 Dark-step lane
      Lodge             │   ↑ladder            ↑ladder
                        │  OR06 Rope bridges  OR12 Dask porch
 OR11 Reed Beds ── OR02 Marsh path
                        │
                 OR01 Ironslate Landing  (the ship)
```

## The screens

| Code | Screen | Ways out | What the child sees and does |
|---|---|---|---|
| **OR01** | Ironslate Landing | back → OR02 | Land on black rock. The lean-to hut: a bench (a loose stone under it hides **the Notched Glass**, wrapped in reed cloth), a hook with **a hand mirror**, a basket of **splaywalks**. The tide pole with a high mud line. The mooring ring with a rope cut clean. The marsh shining away north. |
| **OR02** | Marsh path | bottom → OR01; back → OR03; left → OR11 | A moonlit path of hard glimmerstone with the shadows of tall reeds lying across it in stripes. **The first show-how** (no maths): a shadow is soft. The hand mirror's spot of blue light sets one soft stripe hard until you move it, so you can cross. A reed pole tests the mud. An ironslate rest stone: **wait** here, and the moon moves one step. |
| **OR03** | Hollowreach (the pool ring) | bottom → OR02; left → OR04; right → OR05; back → OR07; up the ladder → OR06 | A ring of stilt houses round a round pool that never hardens or softens. Rope bridges high up. **Doorsteps: some lit, some dark**, and under the dark ones the mud creeps up the ladders. A glint far down in the pool. Each lit step shows a patch of light; the patch's shape is its mirror's shape. |
| **OR04** | The Keeper's Lodge | right → OR03 | The tallest house, the biggest roof mirror (tipped wrong, to the sky). Under it **the mending table**: mirror pieces, reed glue, brass pegs with shaped heads, coils of **binding cord**, a small **practice frame**. **Ostra Vell**. **The Panel Book** on its stand (it fills the picture when opened). The notice post with scratched moons. |
| **OR05** | Dark-step lane | left → OR03; right → OR08; up the ladder → OR12 | The side of the ring where the steps are darkest. One ladder sunk to its second rung. A family's blankets and pots on a neighbour's porch. Dribbet trails looping under the steps. **The patches of light on four steps** (round, square, crooked, and one long four-cornered patch on the Dask step). Bram Dask by his ladder. |
| **OR06** | Rope bridges | down the ladder → OR03 | Up among the roofs. Every roof mirror up close: round mirrors on poles, the Lodge's great mirror tipped skyward. Looking down, the patches of light on the steps below. *(Optional: setting the Lodge's mirror right lights three more steps.)* |
| **OR07** | Reed Causeway | bottom → OR03; back → OR09 | The long way: a raised bank of firm glimmerstone, open, no tall rocks. Every step lit. Skeelers dance over it. A wait stone halfway. |
| **OR08** | Leaning Stones | left → OR05; back → OR10 | The short way: tall tipped standing stones, each throwing a long shadow across the path. Cross by stepping round shadows, lighting a gap with the hand mirror, or waiting at the ironslate for the moon to swing a shadow aside. On the way: scratch marks on one stone, a dropped glove (Tib's), a dribbet stuck halfway up a rock. |
| **OR09** | Glimmer Garden: the Moonwell | bottom → OR07; right → OR10 | The Moonwell, taller than three houses: a frame of reed-wood holding mirror panels side by side. **One gap near the bottom**: its peg hole has a notch. A reed ladder leans on the frame, its top rung snapped. Footprints in hardened mud: small, splaywalk-woven. **The gap fills the picture** when looked at (puzzle G1). |
| **OR10** | Helpers' slope | left → OR09; bottom → OR08 | The small helper stands round the Moonwell, each on a brass peg. **One lies on its side**, its mirror cracked, face down in soft mud at the foot of the hill. From here, a line of sight down to the Dask step. |
| **OR11** | Reed Beds *(added)* | right → OR02 | Where Pellifer children play: tall reeds, a swing of cord, a little raft on a puddle, now out of reach behind soft mud. Dribbets. *(Optional finds, a later slice.)* |
| **OR12** | Dask porch *(added)* | down the ladder → OR05 | The Dasks' porch, high on its stilts. Granny Wenna in her chair. **The roof pole**: its round mirror is gone; in its place, in a sling of cord, hangs a long four-cornered glass. Tib. |

## Things a child can take [Proposal]

| Thing | Where | Used for |
|---|---|---|
| Hand mirror | OR01, on the hook | Lighting a soft shadow to cross it (OR02, OR08) |
| Splaywalks | OR01, the basket | Crossing one small soft gap without light (slows the sinking) |
| The Notched Glass | OR01, under the bench stone | The Long Window's setting piece (G3) |
| Reed pole | OR02 | Testing mud ahead |
| Binding cord | OR04, the mending table | Sealing the panel into its frame (G3) |
| Tib's glove | OR08 | A clue: Tib was on the short way at Darkfall |
| Glass pieces for the helpers | OR04, cut by Ostra (G4) | Setting the helper stands right |

## States: what changes in the pictures [Proposal]

- **OR02, OR08: shadows in three moon positions,** high, middle and low, each a second picture that lines up. The child moves the moon one step by waiting.
- **OR03, OR05: doorsteps dark, then lit after the Moonwell is whole.** The game draws the patches of light (they are the evidence, and they must be exact).
- **OR09: the Moonwell with its gap, then whole** (a cut-out panel placed). The light it throws at Darkfall is drawn by the game.
- **OR10: the helper stand fallen, then standing** (a cut-out).
- **OR12: the roof pole with the Long Window in its sling, then the round mirror back.**
- **Darkfall** (the end): the moon behind the hills; the screens of the village in a third light, the Moonwell's. One extra picture each for OR03 and OR09.
