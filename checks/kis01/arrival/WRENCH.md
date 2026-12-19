# What did the wrench change?

[Download the guest walk](../archive/2026-12-19-wrench/KIS-Wrench.html) · [Build and repeat](../connected/README.md) · [Code at f307f57](https://github.com/christopherfi-dev/galaxy_math_quest/commit/f307f57936ff52cd40135b6c15452a480d7e96e1) · [All evidence](../archive/2026-12-19-wrench/evidence/)

[Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Play Tally Station](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/)

**19 December 2026 · Conductor review.** The public games are unchanged. This separate study uses temporary art and a local guest save. On GitHub use **Download raw file**. The pictures below can be viewed on a phone without opening an HTML file.

## First, let a child explore

Start with a fresh guest. Say **“Show me something you want to look at.”** Wait. Do they choose a person, a door or something else? Let them leave. If they find something, ask **“Where would you look for it again?”** Record where they actually go. If they help someone, ask **“What changed?”** Listen for the child's own explanation before mentioning the arm or the power. A child who walks right past still has a station to explore.

## Looking and choosing

| Tally Entry Hall | KIS Arrival Dock |
|---|---|
| ![The suit pocket leads to a choice of taking the key card or leaving it.](../archive/2026-12-19-wrench/evidence/tally-find.jpg) | ![The small door reveals a wrench. Take it or leave it here.](../archive/2026-12-19-wrench/evidence/1024-find.jpg) |

In [Tally](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/tally-demo/index.html#L10939-L10968), the suit hints at a stiff pocket. Looking inside comes before deciding whether to keep the card. The [reference check](../connected/reference.py) places a guest in Entry, uses the suit interaction and declines the key card. Tally shows separate choices at the side in landscape. The walking study keeps the existing short reading panel under the room. Both preserve the choice. Compare readability and missed taps on an iPad.

[KIS 07](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L2601-L2625) already offers take or leave. It calls the door a hatch. Here a child can tap the [handle](../archive/2026-12-19-wrench/evidence/1024-handle.jpg) or inspect the ship and look under the wing. The larger route matters because the handle is small in portrait. The open door stays open. A wrench left there survives a reload. A wrench taken goes in the [Bag](../archive/2026-12-19-wrench/evidence/768-tools.jpg). There is no automatic pickup, arrow or prompt directing the child to a solution.

## Is the robot awake?

| Before tightening | After tightening |
|---|---|
| ![A light and a face are on. The arm hangs down.](../archive/2026-12-19-wrench/evidence/1024-talk.jpg) | ![The same robot in place with the arm raised.](../archive/2026-12-19-wrench/evidence/1024-fixed.jpg) |

In the [earlier recording](../archive/2026-12-19/04-robot.jpg), the robot changed from 11.9% to 6.8% of scene width and moved to the entrance. KIS 07 explained that the robot woke up when the wrench fixed its arm.

Here the robot can speak first. **“I can roll. I can’t wave.”** Looking at the arm reveals a bolt. Tighten it and only the arm lifts. The robot says it will come with you. Tally’s follower then uses your footsteps. The [landscape measurement](../archive/2026-12-19-wrench/evidence/repair-1024.log) found the same room point (352, 816), body size (82.37 × 84.63 CSS pixels) and top left (149.40, 362.11) immediately before and after. Ordinary changes in perspective as it travels are expected.

The [wall vent](../archive/2026-12-19-wrench/evidence/768-vent.jpg) has a matching bolt. Its [star chip](../archive/2026-12-19-wrench/evidence/768-shelf.jpg) may also be left or taken. This is separate from the Old Store ladder. Either job leaves the wrench in the Bag. Each pays its existing card once in this guest. The first test caught a drawing called “card” hiding the reward function. The build now passes that function explicitly. Both journeys acknowledge actual guest cards. No classroom credit or maths evidence is awarded.

## Why a passing test was insufficient

| Hidden companion | Obscured box | Return beside the ship |
|---|---|---|
| ![A cadet obscures the robot.](../archive/2026-12-19-wrench/earlier/crowded.jpg) | ![A name covers the corner of the stack.](../archive/2026-12-19-wrench/earlier/box-overlap.jpg) | ![The cadet walks on the right. All boxes and the robot are visible.](../archive/2026-12-19-wrench/evidence/1024-follow.jpg) |

The robot reached the right room both times. The second attempt made counting less fair. With the robot present, the local cadet now walks beside the nose. Recheck the right doorway when two real pupils are present. The cadet’s label comes close to the floor arrow.

## Scope of the checks

- [Landscape](../archive/2026-12-19-wrench/evidence/repair-1024.log) covered talking first, declining, reload, taking, an unrelated target, repair, Look, repeat use, the door, talking to the other cadet, [checking the stack](../archive/2026-12-19-wrench/evidence/1024-after-stack.jpg) and reload.
- [Portrait](../archive/2026-12-19-wrench/evidence/vent-768.log) covered trying by hand, cancelling, leaving the chip, returning after reload, using the tool a second time, trying the chip on the robot and finally using the wrench. Two different jobs gave two cards.
- The Dock runs in [landscape](../archive/2026-12-19-wrench/evidence/cradle-1024.log) and [portrait](../archive/2026-12-19-wrench/evidence/cradle-768.log) checked the ship, lights, example, Jo, cadet, zoom and Navigation return. The [locker run](../archive/2026-12-19-wrench/evidence/boxes-768.log) kept the clue off the [keypad](../archive/2026-12-19-wrench/evidence/768-code.jpg) and let the child return for the magnet.
- The [shared tests](../archive/2026-12-19-wrench/evidence/core.log) and [two-room starter](../archive/2026-12-19-wrench/evidence/starter.log) passed. These are offline Chromium checks with touch and the reading guard on. A second build matched the [archive](../archive/2026-12-19-wrench/files.tsv) byte for byte.

**Next comparison** · Bring the companion back to Shield. Can a child still inspect the floor grate, retrieve the key and reach the shield activity without the robot intercepting taps? Compare a second walk without the robot. Keep the optional discoveries separate from evidence of Grade 3 reasoning. KIS-01–03, the missing editable KIS 07 bundle, physical iPad checks and pupil observations remain open.
