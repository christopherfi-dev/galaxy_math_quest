# Engine Bay and Weapons Bay · 24 December 2026

**Both rooms are fitted and wait for their turn.** Marc agreed on 24 December, “Ok do so”. They’re `NEXT` work in [build.py](../../revision/build.py), so they aren’t on his link. He plays the rooms one at a time, and only he can call one finished.

Build a copy to play from `revision/`:

`python3 -B build.py --next trophyroom --next enginebay --next weaponsbay --out DIR`

## Engine Bay

![Before and after](evidence/engine-ipad.jpg)

- [engine.py](engine.py) fits the painting. The window is narrower, with the same pipes behind it, because it left no wall to hang anything on. The loose blue piece and the outline of a second door are gone.
- The plug board hangs left of the window and the four cooling pipes hang on the right, where the words put them.
- Pip’s red cupboard and his bench stand under the window. The toolbox is on the bench. It used to sit on the floor.
- The steaming pipe comes out of the left wall. Turn the wheel and the steam stops, so the note can be read.
- [parts.py](parts.py) paints the craft knife out of the open cupboard and makes four straight pipes from Marc’s copper one. They turn blue once they’re cool.
- Pip moved a little to the right, clear of the toolbox.

## Weapons Bay

![Before and after](evidence/weapons-ipad.jpg)

- [weapons.py](weapons.py) carries the side walls straight up. The painted side ceilings sloped the wrong way.
- The ammo rack is one shelf made taller by [rack.py](rack.py), so all five colours fit. It’s still left of the door.
- The target wall has nine of Marc’s targets. Four light up, because Nia says to hit the lights.
- Nia’s model lies on the turntable. Fire one cannon and it turns there. Fire both and it points ahead.
- The ammo box stands by the left wall and the rusty drone by the right one. Nia moved a little to the right, clear of the turntable.

[Both rooms on a phone](evidence/phones.jpg) · [Both rooms with everything done](evidence/finished.jpg)

No words, sums, cards, finds or secrets changed. The fan, the orange canister and the red bin aren’t used. Nothing in the words mentions them, and a child who tapped one would get no answer.

**Code** · [enginebay.py](../../revision/enginebay.py) uses save layout 11 and [weaponsbay.py](../../revision/weaponsbay.py) uses 12. Older saves step clear of the new walls and furniture. The parts display is `wideBoard(system)`, for any room with a side wall free.

## Checks

On the scratch copy `3efcc78b…`, with Trophy, Engine and Weapons in. The [later copy with all five rooms](../2026-12-24-k/README.md#checks) passes too, after the [look check](../2026-12-24-k/README.md#the-look-check) moved the steam pipe and the target board:

- **Everything tapped** in both rooms on iPad sideways, iPad upright and two phone sizes. Sideways, everything was tapped again with the tasks done, the boxes open and the steam off.
- **Every open door walked both ways** on iPad upright and phone. The tunnel, the blue door and the lift to Power were still locked for a new cadet, as they should be. The discovery walks below reach the Old Store and Power. A separate run on a phone went from the magnet to the key, through the blue door and back.
- **The five discovery walks pass**, including all 18 finds, the drone flying off and a reload.
- **Older saves:** all 8,776 old standing spots in Engine and 8,821 in Weapons open on clear floor. The first try left 7 spots inside the ammo box. That’s fixed.
- **400 standing spots in each of the 12 rooms** open again after a reload.

The game on Marc’s link is still `a66919b7…`. **Not done yet:** the full 107 runs, which come when each room joins, and a real iPad.

## The pictures as they came

Marc’s Gemini pictures, saved as he sent them: [KIS-J.zip](originals/KIS-J.zip).

Every picture was looked at. Both rooms were set beside their [floor plans](../2026-12-23-room-art/plans).

- **J1 · Engine Bay.** Right door and open front are on the planned sides. The floor and left wall are clear.
- **J2 · Weapons Bay.** One door at the back. The floor is clear.
- **J3 · Pip’s workshop.** Cupboard shut and open, plug board, cooling pipes, bench and fan. One hook is empty for the wrench.
- **J4 · Practice equipment.** Rack, canister, turntable, target, display frame and bin.

**Notes from before the fitting** · The painted side door sits a little lower and nearer than the plan. Fit the walking path to the painting. The open cupboard shows a craft knife with its blade out. Paint it off the board. A second picture from Gemini isn’t needed. In J1, a loose blue piece with bolts sits at the left edge of the painting. Paint it out. The right door leans, so straighten it with [arch.py](../2026-12-23-h/arch.py). The back walls are narrower than now, so keep objects off the corners. Paint out the thin panel line high on the side walls if it falls towards the back, and lay every sign on its wall with `on_wall` in [looks.py](../../revision/looks.py).

**Walls and door tops** · Before fitting, run each painting through `aim_tops` and `raise_walls` in [hang.py](../2026-12-23-h/hang.py). They remove the side ceilings that Kaem saw zigzag, and aim the door tops at the one far point. Then use `surround` in [surround.py](../2026-12-23-h/surround.py) for the outer door frames. Then draw the lines over the picture and look.
