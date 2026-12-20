# What does the lock open?

20 December 2026 · [Nia’s cannon test](../../archive/2026-12-20-cannons/Nias-Cannon-Test.html) · [Station](../../archive/2026-12-20-cannons/KIS-Cannons.html) · [First day](../../archive/2026-12-20-cannons/KIS-First-Day-Cannons.html) · [Build 869d65e](https://github.com/christopherfi-dev/galaxy_math_quest/commit/869d65e32bdcadf53e7d0ddf8e8d36e9763a6f43)

From Arrival Dock, go right into Navigation Bay, then through the door at the back to Launch Bay. Let a new player look around before pointing out an object. Ask “What do you think will happen if you get this working?” Record what they point to before they try the lock. Leave time for them to walk away.

## The comparison

[<img src="../../archive/2026-12-20-first-day/evidence/day/1024-launch.jpg" width="350" alt="Earlier Launch Bay with a large loose padlock next to the blue door">](../../archive/2026-12-20-first-day/evidence/day/1024-launch.jpg)
[<img src="../../archive/2026-12-20-cannons/evidence/station/1024-launch.jpg" width="350" alt="The lock is on the practice cannons facing two targets">](../../archive/2026-12-20-cannons/evidence/station/1024-launch.jpg)

The [Tally visitors’ book](../../archive/2026-12-20-first-day/before/tally-back.jpg) gives the player a reason to count. They want to find a pilot. The [earlier KIS grid](../../archive/2026-12-20-first-day/evidence/day/1024-partly-lit.jpg) asked for odd numbers. The lock stood by a door, with no cannons in sight. A correct guess about the numbers could still leave a child expecting the wrong door to open.

**Existing decision.** The [job placement](../../discoveries/ROOMS.md) puts Weapons Coding in Launch Bay. The Weapons system owns the activity. The KIS 07 reference uses a six by six grid, 36 distinct numbers from 1 through 999, a hidden V of twelve cells and four more odd numbers. All sixteen odd numbers must be lit and all twenty even numbers must be dark. Preserve retries and the exact grid on return.

**Trial.** The child sees the practice cannons and two targets on the wall. The same picture is on the number screen. The V glows on success. All four other correct numbers keep their outlines. The player can leave or test both cannons. Testing turns both targets into gold stars. Those stars stay on the wall. In Weapons Bay the cadet can [ask Nia about the test](../../archive/2026-12-20-cannons/evidence/station/1024-nia.jpg). She [remembers both hits](../../archive/2026-12-20-cannons/evidence/station/1024-thanks.jpg). No conversation is required. The stars mark hits only. They award no cards or parts. The blue door, launch, Weapons Bay model and target wall are independent. This is a guest prototype. Classroom credit and graduation stay with the full game.

[<img src="../../archive/2026-12-20-cannons/evidence/station/390-start.jpg" width="168" alt="Light all the odd numbers to unlock both practice cannons">](../../archive/2026-12-20-cannons/evidence/station/390-start.jpg)
[<img src="../../archive/2026-12-20-cannons/evidence/station/390-help.jpg" width="168" alt="Six in three pairs and seven with one left over">](../../archive/2026-12-20-cannons/evidence/station/390-help.jpg)
[<img src="../../archive/2026-12-20-cannons/evidence/station/390-unlock.jpg" width="168" alt="The green V appears and the player chooses whether to test">](../../archive/2026-12-20-cannons/evidence/station/390-unlock.jpg)
[<img src="../../archive/2026-12-20-cannons/evidence/station/390-stars.jpg" width="168" alt="Both targets show gold stars after testing the cannons">](../../archive/2026-12-20-cannons/evidence/station/390-stars.jpg)

## Evidence and limits

- **Mistake and help.** Checking [one even number and one odd number](../../archive/2026-12-20-cannons/evidence/station/390-wrong.jpg) leaves the choices intact and reports how many are wrong or missing. Help models pairs, one left over and the last digit. Ask how the child decided about a three-digit number outside the V. A player could still use the counts and repeated guesses. A solved grid alone gives limited evidence.
- **Save continuity.** A 390 × 844 guest [left 63 lit](../../archive/2026-12-20-cannons/evidence/station/390-previous.jpg) in the previous build. The updated station retained all numbers and the selection. Tapping the lock end and target end opened the same panel. A round trip to Navigation kept the attempted answer. The player left after unlocking, checked the [blue door](../../archive/2026-12-20-cannons/evidence/station/390-still-closed.jpg), returned to test and reloaded into the [changed room](../../archive/2026-12-20-cannons/evidence/station/390-return.jpg).
- **Size.** The [first 320-pixel trial](../../archive/2026-12-20-cannons/before/320-clipped.jpg) cut off the bottom button. The [revised trial](../../archive/2026-12-20-cannons/evidence/sizes/320-start.jpg) fits. [Measurements](../../archive/2026-12-20-cannons/evidence/sizes.log) give horizontal and vertical overflow, right and bottom edges relative to the viewport, and minimum button width and height. Seven layouts passed for the initial grid and Help. Four also ran attempts and completion. Test the small digits in Safari on real hardware. Audio playback and pupil comprehension remain unverified.
- **Maths.** [Tests](rules.test.js) check 10,000 generated grids. They reject the V by itself, an extra even number, and an attempted shortcut with sixteen even numbers. The stand-alone practice file uses its own local save. It offers a new code after success. The walking guest keeps the completed code.

## Reproduce

Run from this directory with Node, Python, Playwright and Chromium. Build the connected walk using the [pinned client and assets](../../connected/README.md#rebuild-the-local-walk). The following commands use the same temporary work directory and `connected.html` from that build.

```sh
node --test rules.test.js ../../../../mechanics/world.test.js
python3 -B pack.py "$work/lock.html"
python3 -B check.py "$work/lock.html" "$work/sizes"
python3 -B ../../connected/check.py "$work/connected.html" cannons --width 390 --previous ../../archive/2026-12-20-first-day/KIS-Station-Opening.html --out "$work/room"
python3 -B ../../connected/check.py "$work/connected.html" cannons --width 1024 --out "$work/room"
```

Keep the [Tally demo](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/) and [KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) as released references. The next observation is whether a child can distinguish the five sections of the shield from the five systems needed to fly. Keep the owner's decisions on ship parts and launch intact.
