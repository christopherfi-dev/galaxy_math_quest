# Five bays for five ship parts

21 December 2026 · [First Day](../archive/2026-12-21-display-guide/KIS-First-Day-Displays.html) · [Station](../archive/2026-12-21-display-guide/KIS-Displays.html) · [Walk screenshots](../archive/2026-12-21-displays/evidence/walk/) · [Ship progression](SHIP.md)

Start in Arrival Dock. Take the left door. In Shield Bay, inspect the four emblems above the robot. Tap the gold shield and then the green one. Leave through Back to bay and try the equipment anywhere in the room.

## Where the idea came from

Marc’s [2023 Google Site](https://sites.google.com/view/g3c-2023-space-math-quest) gave the five parts separate pages. Each described the purpose, four starting versions with Health Points and Attack Points, then later enhancements. The [text archive](../../../reference/gmq-site-2023/README.md) preserves those pages and addresses. The original page captures report zero images. All 20 pictures in this guest are new temporary SVG art. The physical displays are an adaptation of Marc’s idea for KIS.

[Public KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) grouped three tasks in each bay. It supplies the current equipment values. For example, the [2023 weapon page](../../../reference/gmq-site-2023/pages/ship-parts__weapons-system.txt) listed 30 AP for Supernova Arsenal. [KIS 07](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L4505-L4516) uses 20 AP. The display reads PVER from the existing game. The part table and tier definitions matched the reference across all eight archived files. Neither the odds nor the battle numbers changed.

## How much walking?

The nine-room guest keeps 12 activities in their home bays. Three have a reason to happen elsewhere. No activity moved in this pass. The short walks below are suggestions for the design team. Players can find the objects in a different order.

| Home and original page | What the cadet can try | Why leave the room? |
|---|---|---|
| [Engine Core](https://sites.google.com/view/g3c-2023-space-math-quest/ship-parts/engine-core) · [left wall](../archive/2026-12-21-displays/evidence/walk/768-engine.jpg) | Match the plugs to the sockets. Check which pipes need the most cooling. | In Survey, plan a practice flight on the star map. A longer route needs more cooling water. Check whether a player can connect the two rooms without a task label. |
| [Shield Generator](https://sites.google.com/view/g3c-2023-space-math-quest/ship-parts/shield-generator) · [left wall](../archive/2026-12-21-displays/evidence/walk/768-shield.jpg) | Stop rocks and redistribute energy when a section fails. | The incoming repair call at the dock belongs to Shuttle 3. The five lights on its display refer to shield sections. They still risk looking like five earned parts. |
| [Weapons System](https://sites.google.com/view/g3c-2023-space-math-quest/ship-parts/weapons-system) · [left wall](../archive/2026-12-21-displays/evidence/walk/768-weapons.jpg) | Make pairs on the racks. Charge the two cannons. Fire one and then both on Nia’s model to see why it turns. | A real pair of practice cannons waits at Launch. Try the lock and come back to Nia. This is the strongest existing example of the same idea in two rooms. |
| [Navigation System](https://sites.google.com/view/g3c-2023-space-math-quest/ship-parts/navigation-system) · [right wall](../archive/2026-12-21-displays/evidence/walk/768-nav.jpg) | Plot Scout’s last signal, compare fuel and load the trolley. | Keep all three here. Clearing the lift already gives a reason to go to Power. Scout remains missing. |
| [Power Module](https://sites.google.com/view/g3c-2023-space-math-quest/ship-parts/power-module) · [right wall](../archive/2026-12-21-displays/evidence/walk/768-power.jpg) | Connect wires, restore power to the robots and use reserve cells to run life support. | Keep all three here. A reply from Earth gives the cadet something to tell Jo back at the dock. |

Keep the Dining Hall for the crew, the sandwich and the photograph. Leave the Crawl Tunnel, Old Store and Trophy Room available to curious players. No displays block doors, replace existing props or disclose hidden routes. The [room comparison](WORLD.md) and the [headset test](headset/README.md) remain separate.

## What to look for

The same miniature appears on the wall and in the close-up. Players walk to the case before it opens. The four pictures share a short purpose line and a key for HP and AP. Tapping one shows its difference from Standard. Look at the [red and green engine choices](../archive/2026-12-21-displays/evidence/walk/768-engine-wall.jpg). The red reactor has more HP but adds no AP. Colour alone cannot answer which has more health.

The wall offers inspection only. The choice of a guaranteed part or a Lucky Draw belongs to the [three completed activities](SHIP.md#three-activities-earn-a-part). The connected guest still needs that award, the saved reveal, installation on the named ship and clearance. Keep the wall free of training buttons and permanent labels. A pupil observation to try after free play is “What does that part help you do? Show me which one would last longer.” Allow pointing before asking for words.

## What happened on the first visit?

An independent AI visitor got the [Station file](../archive/2026-12-21-displays/KIS-Displays.html) at a877a9f, the instruction to go left and a screenshot driver. No code or solutions. The assignment asked about shields, so this is a directed test. In [frame 006](../archive/2026-12-21-displays/evidence/visitor/006.jpg) the visitor noticed the four emblems, [tried a picture](../archive/2026-12-21-displays/evidence/visitor/008.jpg) and compared all four. They correctly explained the shield, HP and AP, preferred Nova and understood that looking earned nothing. [The tap record](../archive/2026-12-21-displays/evidence/visitor/taps.tsv) includes a tap on the static gold words “Lucky Draw”. The visitor wanted to know when that choice would arise. They also noticed the earlier naming message in the dock log. Check whether a child reads that old log entry as a current instruction.

In 86b3236 the words became the question **Standard or Lucky Draw?** [The answer](../archive/2026-12-21-display-guide/evidence/sizes/rule-390.png) explains the intended rule after three jobs. The player can return to the same comparison. The first pass [clipped the lower button](../archive/2026-12-21-display-guide/evidence/first-size/rule-320.png) at 320 × 568. [Shorter copy](../archive/2026-12-21-display-guide/evidence/sizes/rule-320.png) and adjusted spacing kept it visible. All [25 standalone combinations](../archive/2026-12-21-display-guide/evidence/sizes/sizes.log) fit. No fresh player has evaluated this new wording yet. This explanation does not enable a draw.

## Reproduce

[First display build a877a9f](https://github.com/christopherfi-dev/galaxy_math_quest/commit/a877a9fd3056be739504345a95b4c9eb7e4692b2) · [Export hashes](../archive/2026-12-21-displays/files.tsv) · [Room targets](../connected/display-walls.js) · [Close-up](../connected/exhibit.js) · [Checks](../archive/2026-12-21-displays/evidence/)

From checks/kis01 with Chromium, Playwright, Python and Node, write any new screenshots outside the archive.

```sh
d=archive/2026-12-21-display-guide
python3 -B archive/verify.py "$d/files.tsv"
node --test ../../mechanics/world.test.js connected/*.test.js
python3 -Bu connected/check.py "$d/KIS-First-Day-Displays.html" exhibits --width 768 --out /tmp/display-walk
```

The [768-wide run before the question was added](../archive/2026-12-21-displays/evidence/walk.log) used doors and actual touch targets, checked each variant, closed the exhibit, and checked that progress, equipment, cards and possessions did not change. It tested the locked lift, solved Cargo and returned to the dock. The runner knows the correct locations and numbers. The [390 and 1024 runs](../archive/2026-12-21-displays/evidence/comparison/) use the intermediate comparison export. Three shorter captions and one image height limit distinguish the final files. The [first run](../archive/2026-12-21-displays/evidence/early/) predates the shorter footer. The current files are in [the display guide archive](../archive/2026-12-21-display-guide/files.tsv).

[Placement tests](../archive/2026-12-21-displays/evidence/placement/) used a fixed starting point in each room and intercepted the close-up. The [standalone check](../archive/2026-12-21-displays/evidence/standalone/) used 25 combinations of family and screen size and 100 pictured selections. The first two measurements after the family in results.log describe overflow on the dialog. The third includes transparent SVG margins inside it. Both scripts take an output folder. The standalone script also takes the pinned Tally HTML path. The [46 regression tests](../archive/2026-12-21-displays/evidence/unit.log) and simulated touch do not establish real-device comfort or pupil understanding.

The [updated integrated walk](../archive/2026-12-21-display-guide/evidence/walk.log) on 86b3236 passed in simulated 768 × 1024 Chromium. The cadet walked to every wall, compared the four pictures, [opened the question](../archive/2026-12-21-display-guide/evidence/walk/768-rule.jpg), restored the comparison, left the room and returned through the dock after loading the lift. Progress and possessions were identical before and after each wall visit. Reproduce the updated standalone tests with `python3 -Bu connected/exhibit_sizes.py /tmp/kis-cases /path/to/tally.html`.
