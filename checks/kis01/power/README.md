# Power Bay • What can a pilot do without a hint?

**Emergency Power** · [Match the value and count Pip’s tray](air/TRAY.md). The child’s verified tray reading stays visible beside the target. The actual remainder powers the second system. The gauge practice below is separate.

**Current trial** · [Break apart](swap/LIGHTS.md) lets the child share power between a light and a radio. Keep the three [practice robots](swap/README.md) before the [five-robot mission](swap/RADIO.md). The four digital rows below are historical.

**In the walk** · [Wire the landing lights](WIRING.md) keeps two related numbers and unfinished connections from the [earlier selection trial](CIRCUIT.md). The six-wire variation with zeroes below is a separate proposal.

[Grade 3 entry review](../FOUNDATIONS.md) · [Teacher observation sheet](observation.pdf) · [Navigation Bay](../navigation/README.md) · [Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Play Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/)

**Design study.** Two short additions and a variation on the existing circuit. The current study is a close look at the equipment, with four sets of numbers. It has its own local progress. No new graduation requirement, teacher code, card, part, multiplayer message or change to the published games.

[![Three practice devices in Power Bay](bench.png)](bench.png)

## Walk in after loading

The trolley is out of the way. From the north door, the pilot sees a wall of dark lamps, a pair of trays on a workbench and a rack of cells beside the pump. Two crew members are sharing blocks between trays. A line of light runs from the circuit to the landing strip. A gauge on the reserve pack moves as the pump runs.

These are staging proposals. Keep a clear path back to Navigation, two standing places beside the bench and a separate approach to the reserve. Leave the battery, plate and fuse box inspectable. A classroom partner should be able to arrive or leave while a pilot is already working. Keep shared walking, time to read, Call Control and the child's own equipment state. Test the cleared doorway from both sides. The isolated study starts at the equipment and cannot prove any of these room behaviours.

| Existing job in the room | What children see and do | Where a smaller check fits |
|---|---|---|
| Circuit Connection | Follow the cable from an unlit lamp. Match hundreds, tens and ones on two boards. | A practice lamp asks for 406. Select only the wires needed. Compare 406 with 460. |
| Power Allocation | Two seats, a limited set of base-ten blocks and four system trays. Preserve the partner or digital route. | The charging rack beside the bench can check ordering before thousands and block exchanges complicate the work. |
| Emergency Power | A reserve, a life-support bin and an air pump. Read the blocks, exchange when necessary and keep the actual remainder. | Test the gauge in both directions. The pump readings are a separate drill. Never overwrite the remaining blocks. |

The [4,460-unit partner bench](bench/README.md) is retained for reference. Marc’s classroom observations supersede the earlier proposal to use the same supply digitally.

## Try three short decisions

**Which cell goes first?** All three cells look the same. Tap the weakest, then the next, then the strongest. Tapping a selected cell takes it out of the order. Undo only removes the last one. A wrong attempt keeps the chosen order available to inspect. Watch the pupil compare the tens in 405 and 450.

**When should the switch act?** On charge the meter shows 13, 18, 23. The pilot sets the next reading. In a separate backup test the readings fall from 52 to 49 to 46. The child has to recognise the change in direction and amount. A pupil who found 43 can show one more jump. The right-hand screenshot shows a wrong attempt with a requested hint.

| Charging order | Backup pump |
|---|---|
| [![Cells ordered with the charger still to be started](cells.png)](cells.png) | [![A pilot tries 49 and asks for help predicting a falling reading](pump.png)](pump.png) |

**Which wires will light the strip?** A first draft allowed copying 406 onto three digit dials. Instead the pilot can connect any subset of six wires. The picture below shows 400 and 60. The light stays off. The child can remove 60 without undoing 400. A different set asks for 808, and another requires all three places.

[![400 and 60 make 460. The landing lights require 406](wires.png)](wires.png)

## What happens after help?

The [finished screen](done.png) shows working equipment. Practice notes record submitted attempts in order and whether Hint had been opened for that step. Leave and reload retain current choices, including a partly entered number. Try new numbers starts a fresh set and keeps the earlier notes. Four sets cycle. Do not use a repeated set as fresh evidence. Use a separate browser profile for each trial pupil. The notes belong to the local browser and are visible to anyone using that profile. The study collects no names and sends no results.

Use the [one-page teacher sheet](observation.pdf) for a later check. A child who builds 705 and then changes it to 750 can show their reasoning by moving a slip. Watch the action before asking for an explanation. No English sentence or speed threshold is required.

## Evidence and next decision

Run [index.html](index.html) locally or serve this directory with `python3 -m http.server 8492 --bind 127.0.0.1` and open `http://127.0.0.1:8492/`. Run `python3 check.py` with Python Playwright and Chromium. Run `python3 reference.py` with the pinned KIS guest available in Git, or pass its HTML file as the argument.

The logic checks cover six rack orders and all 64 wire selections in each set, plus every whole-number input from 0 to 999 for each meter. Touch runs exercised all four sets, retries, changing the job order, Hint, Leave, resume and reload. Checked Chromium at 1024 × 768, 768 × 1024, 390 × 760, 1180 × 745 and 820 × 1180. These checks cover the study. They do not check physical iPad keyboards, audio, learning, or real class records.

**[Shield trial and whole-station review](../flight-checks/README.md).** Watch a pilot see a row as a group, then share the same total after a section breaks. Include a group of three. Give a new formation on another attempt. Observe equal grouping, fact recall and sharing separately before deciding whether to add any more jobs.
