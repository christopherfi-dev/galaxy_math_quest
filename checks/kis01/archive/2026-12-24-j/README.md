# Engine Bay and Weapons Bay · 24 December 2026

Marc’s Gemini pictures, saved as he sent them: [KIS-J.zip](originals/KIS-J.zip). Nothing is installed. Each room waits for its turn and for Marc’s word.

Every picture was looked at. Both rooms were set beside their [floor plans](../2026-12-23-room-art/plans).

- **J1 · Engine Bay.** Right door and open front are on the planned sides. The floor and left wall are clear.
- **J2 · Weapons Bay.** One door at the back. The floor is clear.
- **J3 · Pip’s workshop.** Cupboard shut and open, plug board, cooling pipes, bench and fan. One hook is empty for the wrench.
- **J4 · Practice equipment.** Rack, canister, turntable, target, display frame and bin.

**When installing** · The painted side door sits a little lower and nearer than the plan. Fit the walking path to the painting. The open cupboard shows a craft knife with its blade out. Paint it off the board. A second picture from Gemini isn’t needed. In J1, a loose blue piece with bolts sits at the left edge of the painting. Paint it out. The right door leans, so straighten it with [arch.py](../2026-12-23-h/arch.py). The back walls are narrower than now, so keep objects off the corners. Paint out the thin panel line high on the side walls if it falls towards the back, and lay every sign on its wall with `on_wall` in [looks.py](../../revision/looks.py).

**Walls and door tops** · Before fitting, run each painting through `aim_tops` and `raise_walls` in [hang.py](../2026-12-23-h/hang.py). They remove the side ceilings that Kaem saw zigzag, and aim the door tops at the one far point. Then use `surround` in [surround.py](../2026-12-23-h/surround.py) for the outer door frames. Then draw the lines over the picture and look.
