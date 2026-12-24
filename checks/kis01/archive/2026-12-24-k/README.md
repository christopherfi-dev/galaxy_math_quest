# Navigation Bay and Power Bay · 24 December 2026

Marc’s Gemini pictures, saved as he sent them: [KIS-K.zip](originals/KIS-K.zip). **Both rooms are fitted and wait for their turn.** They come after Trophy, Engine and Weapons in the scratch build, and the normal build doesn’t include them. The [Conductor notes](../../CONDUCTOR.md) have the build line.

Every picture was looked at. Both rooms were set beside their [floor plans](../2026-12-23-room-art/plans).

- **K1 · Navigation Bay.** Left door, back door and open front are on the planned sides. The middle is clear for cargo.
- **K2 · Power Bay.** One door at the back. The right wall is plain.
- **K3 · Cargo and chair.** Scale, trolley, freight case, chair, bolt and gauge. The scale’s screen is blank.
- **K4 · Navigation desk and Power Bay.** Drawer shut and open, circuit board, bench, battery rack and power cell.

**When installing** · The painted left door sits a little lower and nearer than the plan. Fit the walking path to the painting. It also leans, so straighten it with [arch.py](../2026-12-23-h/arch.py). The back doors are shorter than the ones drawn now. The Power fuse box needs tilting to follow its wall. The back walls are narrower, so keep objects off the corners. Paint out the thin panel line high on the side walls if it falls towards the back, and lay every sign on its wall with `on_wall` in [looks.py](../../revision/looks.py).

**Walls and door tops** · Before fitting, run each painting through `aim_tops` and `raise_walls` in [hang.py](../2026-12-23-h/hang.py). They remove the side ceilings that Kaem saw zigzag, and aim the door tops at the one far point. Then use `surround` in [surround.py](../2026-12-23-h/surround.py) for the outer door frames. Then draw the lines over the picture and look.

![Navigation Bay before and after](evidence/navigation-ipad.jpg)

**Navigation Bay, as fitted** · [bay.py](bay.py) makes [K1.webp](doorways/K1.webp) from Marc’s picture. It straightens the left door, aims both side walls at the far point, clears the ceiling rails off the back wall and keeps the window. [navigation.py](../../revision/navigation.py) places the things:

- Star map and chart drawer to the left of the Launch door. Fuel gauge to the right.
- Cargo lift front left. Trolley in front of the Power Bay door until the crates are loaded, then parked where the lift stood, clear of the left door and the way to Power Bay. Chair on the right.
- The two starred crates have a big gold star on the lid. They stay on top of the pile and at the back of the lift, so nothing covers a star.
- The crates a child chooses now stand on the lift, so the “3 / 7” on it is true. All sums and words are the same.
- The freight case is the crate picture. The game still draws each crate’s own sign, star and tick.

![Power Bay before and after](evidence/power-ipad.jpg)

[Both rooms on a phone](evidence/phones.jpg) · [Both rooms with the work done](evidence/finished.jpg)

**Power Bay, as fitted** · [power_room.py](power_room.py) makes [K2.webp](doorways/K2.webp) and [K4_3.webp](doorways/K4_3.webp) from Marc’s pictures. The side walls now run straight up, the slanted ceiling glass is gone, the cable trays aim at the far point and a rust stain is cleaned off. The circuit board is turned flat so it can lie along the wall. The door, floor and two wall frames are as painted. [powerbay.py](../../revision/powerbay.py) places the things:

- Wire board in the left wall’s frame. Parts screen in the right wall’s frame.
- Fuse box on the back wall, between the corner post and the bench, with its pipe running into the duct. The tap area round it is bigger than the box. The yellow robot screen stands on its bench, left of the door.
- Clean-air tank and fan stand on the battery rack, right of the door. The ribbon hangs until the fan runs.
- Floor lights in both skirtings. They light the floor once the fuse is in.
- The loose tile is part of the floor by the right wall. As before, it only shows once the lights are on. Lifted, it lies beside its hole, and the cadet and the repair robot walk round the hole.
- All words, sums, cards, finds and save rules are the same.

**A fault found here that other rooms share** · The game checks the saved spot when it opens. The route finder could not reach some clear spots beside walls and corners, so a child who stopped there could not open the game again. [routes.py](../../revision/routes.py) fixes it, and the normal build has it now.

## The look check

The look checker went over all five waiting rooms on 24 December. These faults are fixed in every picture above:

- **Navigation:** the crates now stand wholly on the trolley. The bolt and the open drawer have shadows that touch them. The fuel gauge ends above the skirting.
- **Power:** the wire board, both rooms’ parts screens and the tank and fan sit where they should. The desk screen no longer covers the cradle in front of it.
- **Engine:** the steam pipe meets the wall level with its foot.
- **Weapons:** the target board is clear of the corner and the strap.
- **Engine and Weapons on a phone:** the small pictures on the parts screens are smoother.

**Left as Marc painted them:** the curved feet of Power’s back door, the wooden rail in the Trophy Room and the Flying Pan photo there, which shows an older room.

## Checks

On the scratch copy `7f2d2f19…`, with all five waiting rooms in and the look fixes made, everything passes: 43 room runs and 14 whole-game routes.

- **Power’s three tasks, its finds and its doors, and Navigation’s crates, chair, bolt, drawer and doors,** played by touch on iPad sideways, iPad upright and phone, with reloads.
- **Navigation’s star map and fuel sums,** played by touch at the same three sizes, with a wrong answer and a reload in each.
- **All 14 whole-game routes** in `verify.py`.
- **Every open door in the station walked both ways** at the same three sizes. The blue door was opened with the key on a phone.
- **The five discovery walks,** including all 18 finds.
- **Older saves** in all five rooms open on clear floor. So do 400 standing spots in each of the 12 rooms after a reload.

The game on Marc’s link is still `a66919b7…`. **Not done yet:** touch play on the smallest phone size, the full 107 runs, which come when each room joins, and a real iPad. The new window in Navigation Bay has no words, so a tap on it does nothing.
