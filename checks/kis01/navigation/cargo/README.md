# Cargo Load · What will this change weigh?

20 December 2026 · [Try the lift](../../archive/2026-12-20-cargo-lift/Cargo-Lift.html) · [Station](../../archive/2026-12-20-cargo-lift/KIS-Cargo-Lift.html) · [First day](../../archive/2026-12-20-cargo-lift/KIS-First-Day-Cargo-Lift.html) · [Build 8f86946](https://github.com/christopherfi-dev/galaxy_math_quest/commit/8f86946dcd61b793a3d2e0390c3d3e1d49af82cf)

Start at Arrival Dock and go right to Navigation Bay. Inspect the trolley to the right of the fuel gauge. Choose seven supplies for Voltara including both starred crates. The lift to Power Bay requires 30 tons. A separate review of the standalone lift at `#swap` begins with seven crates already on the lift. The player still has to weigh them.

## What happened in the old walk

The [old guest](../../archive/2026-12-20-asteroids/KIS-Asteroid-Field.html) accepted only a valid shipment. But it answered [a correct 27](../../archive/2026-12-20-cargo-lift/evidence/before/1024-right.jpg) with “Too light.” Typing 30 once and changing crates left that [30 in the field](../../archive/2026-12-20-cargo-lift/evidence/before/1024-swap.jpg). A child could check it unchanged after each exchange until the lift opened. The [walk](../../archive/2026-12-20-cargo-lift/evidence/before.log) reproduced that route. It does not show how often pupils would use it.

## Trial with the same supplies

[<img src="../../archive/2026-12-20-cargo-lift/evidence/phone/390-right.jpg" width="174" alt="The lift recognises a correct 27 tons and asks for a heavier load">](../../archive/2026-12-20-cargo-lift/evidence/phone/390-right.jpg)
[<img src="../../archive/2026-12-20-cargo-lift/evidence/phone/390-change.jpg" width="174" alt="The scale shows 27 minus 5 plus 7 with a blank prediction">](../../archive/2026-12-20-cargo-lift/evidence/phone/390-change.jpg)
[<img src="../../archive/2026-12-20-cargo-lift/evidence/phone/390-resume.jpg" width="174" alt="The unfinished 2 and the exchange are still there on return">](../../archive/2026-12-20-cargo-lift/evidence/phone/390-resume.jpg)
[<img src="../../archive/2026-12-20-cargo-lift/evidence/phone/390-ready.jpg" width="174" alt="New weights compare against the checked 29">](../../archive/2026-12-20-cargo-lift/evidence/phone/390-ready.jpg)

The child can add the highlighted crate weights, make tens or keep track of a change. A correct weight becomes a reference. A real change clears the prediction. A rejected eighth crate leaves the work in place. Show the total removed and added only after the learner has supplied a correct weight for seven eligible crates. They may change several crates before weighing again. An incorrect number never becomes a reference. A valid load on the first attempt still opens Power Bay.

**Observe.** After the first correct subtotal, wait. If needed ask “What will happen if you swap those two?” A child can point to the item coming off, the item going on and the amount they expect to gain. In the 27-ton case none of the 20 possible exchanges preserving both starred crates reaches 30 on its own. No particular exchange is required. Repeatedly typing 30 by hand still works if the child eventually selects an exact load. Completion alone cannot establish addition or planning.

**Checks.** [Rules](../../archive/2026-12-20-cargo-lift/evidence/node.log) cover 330 seven-crate sets, 11 valid solutions and all 15,876 comparisons between eligible loads. [Visual checks](../../archive/2026-12-20-cargo-lift/evidence/sizes.log) covered six sizes. The [first small phone layout](../../archive/2026-12-20-cargo-lift/evidence/early/320-guide.jpg) overflowed by 16 pixels. The [revision](../../archive/2026-12-20-cargo-lift/evidence/sizes/320-guide.jpg) keeps the controls in view. [Phone](../../archive/2026-12-20-cargo-lift/evidence/phone.log) and [tablet](../../archive/2026-12-20-cargo-lift/evidence/station.log) walks entered Power Bay, including a prior 27-ton draft and a saved partial answer. These were scripted Chromium routes with synthetic saves. The next evidence needed is pupil reasoning and a physical device.

## Reproduce from checks/kis01

Use the [station packer](../../connected/README.md#rebuild-the-local-walk) for the two station guests. Keep the [previous standalone design study](../README.md) available separately.

```sh
set -e
d=archive/2026-12-20-cargo-lift
old=archive/2026-12-20-asteroids/KIS-Asteroid-Field.html
out=$(mktemp -d)
python3 -B navigation/cargo/pack.py "$out/game.html"
cmp "$out/game.html" "$d/Cargo-Lift.html"
node navigation/cargo/model.test.js
node ../../mechanics/world.test.js
python3 -B navigation/cargo/check.py "$out/game.html" "$out/sizes"
python3 -B connected/check.py "$old" cargo --prior --out "$out/before"
python3 -B connected/check.py "$d/KIS-First-Day-Cargo-Lift.html" cargo --width 390 --out "$out/phone"
python3 -B connected/check.py "$d/KIS-Cargo-Lift.html" cargo --previous "$old" --out "$out/station"
python3 -B archive/verify.py "$d/files.tsv"
```
