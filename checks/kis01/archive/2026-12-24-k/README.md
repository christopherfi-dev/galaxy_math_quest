# Navigation Bay and Power Bay · 24 December 2026

Marc’s Gemini pictures, saved as he sent them: [KIS-K.zip](originals/KIS-K.zip). Navigation Bay is fitted in a scratch build only (`build.py --next navigation`). The normal build doesn’t include it. Power Bay waits.

Every picture was looked at. Both rooms were set beside their [floor plans](../2026-12-23-room-art/plans).

- **K1 · Navigation Bay.** Left door, back door and open front are on the planned sides. The middle is clear for cargo.
- **K2 · Power Bay.** One door at the back. The right wall is plain.
- **K3 · Cargo and chair.** Scale, trolley, freight case, chair, bolt and gauge. The scale’s screen is blank.
- **K4 · Navigation desk and Power Bay.** Drawer shut and open, circuit board, bench, battery rack and power cell.

**When installing** · The painted left door sits a little lower and nearer than the plan. Fit the walking path to the painting. It also leans, so straighten it with [arch.py](../2026-12-23-h/arch.py). The back doors are shorter than the ones drawn now. The Power fuse box needs tilting to follow its wall. The back walls are narrower, so keep objects off the corners. Paint out the thin panel line high on the side walls if it falls towards the back, and lay every sign on its wall with `on_wall` in [looks.py](../../revision/looks.py).

**Walls and door tops** · Before fitting, run each painting through `aim_tops` and `raise_walls` in [hang.py](../2026-12-23-h/hang.py). They remove the side ceilings that Kaem saw zigzag, and aim the door tops at the one far point. Then use `surround` in [surround.py](../2026-12-23-h/surround.py) for the outer door frames. Then draw the lines over the picture and look.

**Navigation Bay, as fitted** · [bay.py](bay.py) makes [K1.webp](doorways/K1.webp) from Marc’s picture. It straightens the left door, aims both side walls at the far point, clears the ceiling rails off the back wall and keeps the window. [navigation.py](../../revision/navigation.py) places the things:

- Star map and chart drawer to the left of the Launch door. Fuel gauge to the right.
- Cargo lift front left. Trolley in front of the Power Bay door until the crates are loaded, then parked where the lift stood, clear of the left door and the way to Power Bay. Chair on the right.
- The two starred crates have a big gold star on the lid. They stay on top of the pile and at the back of the lift, so nothing covers a star.
- The crates a child chooses now stand on the lift, so the “3 / 7” on it is true. All sums and words are the same.
- The freight case is the crate picture. The game still draws each crate’s own sign, star and tick.

**A fault found here that other rooms share** · The game checks the saved spot when it opens. The route finder could not reach some clear spots beside walls and corners, so a child who stopped there could not open the game again. [routes.py](../../revision/routes.py) fixes it. Only the scratch build has it so far.
