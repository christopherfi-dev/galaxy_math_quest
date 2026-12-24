# Navigation Bay and Power Bay · 24 December 2026

Marc’s Gemini pictures, saved as he sent them: [KIS-K.zip](originals/KIS-K.zip). Nothing is installed. Each room waits for its turn and for Marc’s word.

Every picture was looked at. Both rooms were set beside their [floor plans](../2026-12-23-room-art/plans).

- **K1 · Navigation Bay.** Left door, back door and open front are on the planned sides. The middle is clear for cargo.
- **K2 · Power Bay.** One door at the back. The right wall is plain.
- **K3 · Cargo and chair.** Scale, trolley, freight case, chair, bolt and gauge. The scale’s screen is blank.
- **K4 · Navigation desk and Power Bay.** Drawer shut and open, circuit board, bench, battery rack and power cell.

**When installing** · The painted left door sits a little lower and nearer than the plan. Fit the walking path to the painting. It also leans, so straighten it with [arch.py](../2026-12-23-h/arch.py). The back doors are shorter than the ones drawn now. The Power fuse box needs tilting to follow its wall. The back walls are narrower, so keep objects off the corners. Paint out the thin panel line high on the side walls if it falls towards the back, and lay every sign on its wall with `on_wall` in [looks.py](../../revision/looks.py).

**Walls and door tops** · Before fitting, run each painting through `aim_tops` and `raise_walls` in [hang.py](../2026-12-23-h/hang.py). They remove the side ceilings that Kaem saw zigzag, and aim the door tops at the one far point. Then use `surround` in [surround.py](../2026-12-23-h/surround.py) for the outer door frames. Then draw the lines over the picture and look.
