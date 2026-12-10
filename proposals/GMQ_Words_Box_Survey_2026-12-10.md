# Lines too tall for the words box: a survey of every world

**From:** the help-after-a-miss builder, 10 December 2026, for the main thread and the other builders.
**Asked by:** the main thread (Tamber's part M method, across every world).

## What was measured

- **The lines:** every line `say()` showed while 18 play tests ran (the station, Tally, Voltara, Chronosia, Xylophora, Brindaro, the small worlds, Galactic Trade and the market), recorded by `checks/said_recorder.js`. 1235 different lines of 20 letters or more.
- **The box:** each line was put back into the words box of its own world, at iPad sideways (1180×745) and iPad upright (820×1180), and its height compared with the box's `clientHeight` (`checks/words_box_fit_check.js`).
- **The box is 107 px tall in every world, at both sizes.**
- **What a child sees:** the box scrolls. The game shows the top of the newest line (`drawLog`). The end of a taller line stays hidden until the child scrolls the box.
- **Not covered:** lines the 18 tests never reach; Tamber (its own part M already checks it); the desk panel (the jobs' words, not the words box); phones.

## The count

- **180 lines are too tall** at one size or both (159 at both).
- Tally Station (Operation Stardust): 167
- Chronosia: 6
- Xylophora: 3
- The KIS Station: 2
- Voltara: 2

- **None is in the help-after-a-miss examples** (they show their words on the desk, not in the words box), so I changed nothing.
- Most are Tally Station's room descriptions ("… You see: …") and Mission Control's radio lines.

## The list

Height in px at 1180×745 / 820×1180 (— = fits). The box is 107 px. The line is cut after 140 letters here; search the game for its start.

### Tally Station (Operation Stardust) (167)

| 1180 | 820 | Line (start) | Seen in |
|---|---|---|---|
| 156 | 130 | Mission Control, on your radio: "First, the visitors' book on its stand, there in the Docking Bay. We were only told the supply ship was 'de… | `tally_guide_test` |
| 156 | 156 | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 156 | 156 | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 156 | 156 | Food Storage, on Tally Station. You see: clipboard, heater dial, gap behind the crates, thermometer, stores, packing crate, packing crates, … | `tally_guide_test` |
| 156 | 156 | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 156 | 156 | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 156 | 156 | Food Storage, on Tally Station. You see: clipboard, heater dial, gap behind the crates, thermometer, stores, packing crate, packing crates, … | `tally_guide_test` |
| 156 | 156 | Galley, on Tally Station. You see: cup, wall panel, drinks chart, food chart, tin shelf, stove, sink, fridge, table. Ways out: north to the … | `tally_guide_test` |
| 156 | 156 | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 156 | 130 | Greenhouse, on Tally Station. You see: light timer, watering can, thermometer, grow-light, seedlings, back plant bed, plant bed, empty bed, … | `tally_guide_test` |
| 156 | 130 | Control Room, on Tally Station. You see: note, thermometer, wall chart, Mission Control screen, drawer, computer. Ways out: west to the List… | `tally_guide_test` |
| 156 | 156 | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 156 | 156 | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 130 | 130 | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 130 | 130 | Docking Bay, on Tally Station. You see: light switch, welcome crate, temperature box, visitors' book, crate, your ship. Ways out: north to t… | `tally_guide_test` |
| 130 | 130 | Entry Hall, on Tally Station. You see: photo frame, bench, duty board, space suit. Ways out: south to the Docking Bay; north to the Common R… | `tally_guide_test` |
| 130 | 130 | Hangar, on Tally Station. You see: light switch, floor hatch, big screen, wheel block, console, fuel gauges, launch bay, space doors, the St… | `tally_guide_test` |
| 130 | 130 | Food Storage, on Tally Station. You see: clipboard, heater dial, gap behind the crates, thermometer, stores, packing crate, packing crates, … | `tally_guide_test` |
| 130 | 130 | Galley, on Tally Station. You see: cup, wall panel, drinks chart, food chart, tin shelf, stove, sink, fridge, table. Ways out: north to the … | `tally_guide_test` |
| 130 | 130 | Sick Bay, on Tally Station. You see: sink, height chart, medicine shelf, space under the bed, nook, first-aid cupboard, bed, bedside table, … | `tally_guide_test` |
| 130 | 130 | Water Room, on Tally Station. You see: tap, drain, water tank, water cleaner. Ways out: north to the Greenhouse; east to the Galley; south t… | `tally_guide_test` |
| 130 | 130 | Fuel Store, on Tally Station. You see: gap between the drums, glass test tank, fuel pump, fuel pipe, fuel drums. Ways out: west to the Entry… | `tally_guide_test` |
| 130 | 130 | Common Room, on Tally Station. You see: bike chart, seat, big screen, exercise bike, card table. Ways out: north to the Control Room; west t… | `tally_guide_test` |
| 130 | 130 | Engine Room, on Tally Station. You see: thermometer, tally marks on the wall, speaking pipe, engine. Ways out: up the ladder to the Power Ro… | `tally_guide_test` |
| 130 | 130 | Greenhouse, on Tally Station. You see: light timer, watering can, thermometer, grow-light, seedlings, back plant bed, plant bed, empty bed, … | `tally_guide_test` |
| 130 | 130 | Control Room, on Tally Station. You see: note, thermometer, wall chart, Mission Control screen, drawer, computer. Ways out: west to the List… | `tally_guide_test` |
| 130 | 130 | Power Room, on Tally Station. You see: spare box, big lever, station plan, cable, generator, coils, power board. Ways out: west to the Contr… | `tally_guide_test` |
| 130 | 130 | Listening Room, on Tally Station. You see: space under the desk, printout, radio, desk, pipes, listening dish. Ways out: east to the Control… | `tally_guide_test` |
| 130 | — | Entry Hall, on Tally Station. You see: photo frame, bench, duty board, space suit. Ways out: south to the Docking Bay; north to the Common R… | `tally_guide_test` |
| 130 | 130 | Hangar, on Tally Station. You see: light switch, floor hatch, big screen, wheel block, console, fuel gauges, launch bay, space doors, the St… | `tally_guide_test` |
| 130 | 130 | Food Storage, on Tally Station. You see: clipboard, heater dial, gap behind the crates, thermometer, stores, packing crate, packing crates, … | `tally_guide_test` |
| 130 | 130 | Galley, on Tally Station. You see: cup, wall panel, drinks chart, food chart, tin shelf, stove, sink, fridge, table. Ways out: north to the … | `tally_guide_test` |
| 130 | 130 | Sick Bay, on Tally Station. You see: sink, height chart, medicine shelf, space under the bed, nook, first-aid cupboard, bed, bedside table, … | `tally_guide_test` |
| 130 | — | Fuel Store, on Tally Station. You see: gap between the drums, glass test tank, fuel pump, fuel pipe, fuel drums. Ways out: west to the Entry… | `tally_guide_test` |
| 130 | 130 | Common Room, on Tally Station. You see: bike chart, seat, big screen, exercise bike, card table. Ways out: north to the Control Room; west t… | `tally_guide_test` |
| 130 | — | Engine Room, on Tally Station. You see: thermometer, tally marks on the wall, speaking pipe, engine. Ways out: up the ladder to the Power Ro… | `tally_guide_test` |
| 130 | 130 | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 130 | 130 | Greenhouse, on Tally Station. You see: light timer, watering can, thermometer, grow-light, seedlings, back plant bed, plant bed, empty bed, … | `tally_guide_test` |
| 130 | 130 | Control Room, on Tally Station. You see: note, thermometer, wall chart, Mission Control screen, drawer, computer. Ways out: west to the List… | `tally_guide_test` |
| 130 | 130 | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 130 | — | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 130 | 130 | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 130 | 130 | Docking Bay, on Tally Station. You see: light switch, welcome crate, temperature box, visitors' book, crate, your ship. Ways out: north to t… | `tally_guide_test` |
| 130 | 130 | Entry Hall, on Tally Station. You see: photo frame, bench, duty board, space suit, tracks. Ways out: south to the Docking Bay; north to the … | `tally_guide_test` |
| 130 | 130 | Hangar, on Tally Station. You see: light switch, floor hatch, big screen, wheel block, console, fuel gauges, launch bay, space doors, the St… | `tally_guide_test` |
| 130 | 130 | Food Storage, on Tally Station. You see: clipboard, heater dial, gap behind the crates, thermometer, stores, packing crate, packing crates, … | `tally_guide_test` |
| 130 | 130 | Galley, on Tally Station. You see: cup, wall panel, drinks chart, food chart, tin shelf, stove, sink, fridge, table. Ways out: north to the … | `tally_guide_test` |
| 130 | 130 | Sick Bay, on Tally Station. You see: sink, height chart, medicine shelf, space under the bed, nook, first-aid cupboard, bed, bedside table, … | `tally_guide_test` |
| 130 | 130 | Fuel Store, on Tally Station. You see: gap between the drums, glass test tank, fuel pump, fuel pipe, fuel drums. Ways out: west to the Entry… | `tally_guide_test` |
| 130 | 130 | Common Room, on Tally Station. You see: bike chart, seat, big screen, exercise bike, card table. Ways out: north to the Control Room; west t… | `tally_guide_test` |
| 130 | 130 | Engine Room, on Tally Station. You see: thermometer, tally marks on the wall, speaking pipe, engine. Ways out: up the ladder to the Power Ro… | `tally_guide_test` |
| 130 | 130 | Greenhouse, on Tally Station. You see: light timer, watering can, thermometer, grow-light, seedlings, back plant bed, plant bed, empty bed, … | `tally_guide_test` |
| 130 | 130 | Control Room, on Tally Station. You see: note, thermometer, wall chart, Mission Control screen, drawer, computer. Ways out: west to the List… | `tally_guide_test` |
| 130 | 130 | Power Room, on Tally Station. You see: spare box, big lever, station plan, cable, generator, coils, power board. Ways out: west to the Contr… | `tally_guide_test` |
| 130 | 130 | Listening Room, on Tally Station. You see: space under the desk, printout, radio, desk, pipes, listening dish. Ways out: west to the Observa… | `tally_guide_test` |
| 130 | 130 | Hangar, on Tally Station. You see: light switch, floor hatch, big screen, wheel block, console, fuel gauges, launch bay, space doors, the St… | `tally_guide_test` |
| 130 | 130 | Food Storage, on Tally Station. You see: clipboard, heater dial, gap behind the crates, thermometer, stores, packing crate, packing crates, … | `tally_guide_test` |
| 130 | 130 | Galley, on Tally Station. You see: cup, wall panel, drinks chart, food chart, tin shelf, stove, sink, fridge, table. Ways out: north to the … | `tally_guide_test` |
| 130 | — | Sick Bay, on Tally Station. You see: sink, height chart, medicine shelf, space under the bed, nook, first-aid cupboard, bed, bedside table, … | `tally_guide_test` |
| 130 | 130 | Common Room, on Tally Station. You see: bike chart, seat, big screen, exercise bike, card table. Ways out: north to the Control Room; west t… | `tally_guide_test` |
| 130 | — | Engine Room, on Tally Station. You see: thermometer, tally marks on the wall, speaking pipe, engine. Ways out: up the ladder to the Power Ro… | `tally_guide_test` |
| 130 | 130 | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 130 | 130 | Greenhouse, on Tally Station. You see: light timer, watering can, thermometer, grow-light, seedlings, back plant bed, plant bed, empty bed, … | `tally_guide_test` |
| 130 | 130 | Control Room, on Tally Station. You see: note, thermometer, wall chart, Mission Control screen, drawer, computer. Ways out: west to the List… | `tally_guide_test` |
| 130 | — | Listening Room, on Tally Station. You see: space under the desk, printout, radio, desk, pipes, listening dish. Ways out: west to the Observa… | `tally_guide_test` |
| 130 | 130 | Hangar, on Tally Station. You see: light switch, floor hatch, big screen, wheel block, console, fuel gauges, launch bay, space doors, the St… | `tally_guide_test` |
| 130 | 130 | Food Storage, on Tally Station. You see: clipboard, heater dial, gap behind the crates, thermometer, stores, packing crate, packing crates, … | `tally_guide_test` |
| 130 | 130 | Galley, on Tally Station. You see: cup, wall panel, drinks chart, food chart, tin shelf, stove, sink, fridge, table. Ways out: north to the … | `tally_guide_test` |
| 130 | 130 | Sick Bay, on Tally Station. You see: sink, height chart, medicine shelf, space under the bed, nook, first-aid cupboard, bed, bedside table, … | `tally_guide_test` |
| 130 | 130 | Common Room, on Tally Station. You see: bike chart, seat, big screen, exercise bike, card table. Ways out: north to the Control Room; west t… | `tally_guide_test` |
| 130 | — | Engine Room, on Tally Station. You see: thermometer, tally marks on the wall, speaking pipe, engine. Ways out: up the ladder to the Power Ro… | `tally_guide_test` |
| 130 | 130 | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 130 | 130 | Greenhouse, on Tally Station. You see: light timer, watering can, thermometer, grow-light, seedlings, back plant bed, plant bed, empty bed, … | `tally_guide_test` |
| 130 | 130 | Control Room, on Tally Station. You see: note, thermometer, wall chart, Mission Control screen, drawer, computer. Ways out: west to the List… | `tally_guide_test` |
| 130 | — | Listening Room, on Tally Station. You see: space under the desk, printout, radio, desk, pipes, listening dish. Ways out: west to the Observa… | `tally_guide_test` |
| 130 | 130 | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 130 | — | Food Storage, on Tally Station. You see: clipboard, heater dial, gap behind the crates, thermometer, stores, packing crate, packing crates, … | `tally_guide_test` |
| 130 | 130 | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 130 | — | Entry Hall, on Tally Station. You see: photo frame, bench, duty board, space suit, tracks. Ways out: south to the Docking Bay; north to the … | `tally_guide_test` |
| 130 | 130 | Hangar, on Tally Station. You see: light switch, floor hatch, big screen, wheel block, console, fuel gauges, launch bay, space doors, the St… | `tally_guide_test` |
| 130 | 130 | Food Storage, on Tally Station. You see: clipboard, heater dial, gap behind the crates, thermometer, stores, packing crate, packing crates, … | `tally_guide_test` |
| 130 | 130 | Galley, on Tally Station. You see: cup, wall panel, drinks chart, food chart, tin shelf, stove, sink, fridge, table. Ways out: north to the … | `tally_guide_test` |
| 130 | — | Sick Bay, on Tally Station. You see: sink, height chart, medicine shelf, space under the bed, nook, first-aid cupboard, bed, bedside table, … | `tally_guide_test` |
| 130 | 130 | Common Room, on Tally Station. You see: bike chart, seat, big screen, exercise bike, card table. Ways out: north to the Control Room; west t… | `tally_guide_test` |
| 130 | — | Engine Room, on Tally Station. You see: thermometer, tally marks on the wall, speaking pipe, engine. Ways out: up the ladder to the Power Ro… | `tally_guide_test` |
| 130 | 130 | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 130 | 130 | Greenhouse, on Tally Station. You see: light timer, watering can, thermometer, grow-light, seedlings, back plant bed, plant bed, empty bed, … | `tally_guide_test` |
| 130 | 130 | Control Room, on Tally Station. You see: note, thermometer, wall chart, Mission Control screen, drawer, computer. Ways out: west to the List… | `tally_guide_test` |
| 130 | — | Listening Room, on Tally Station. You see: space under the desk, printout, radio, desk, pipes, listening dish. Ways out: west to the Observa… | `tally_guide_test` |
| 130 | 130 | Docking Bay, on Tally Station. You see: light switch, welcome crate, temperature box, visitors' book, crate, your ship. Ways out: north to t… | `tally_guide_test` |
| 130 | 130 | Entry Hall, on Tally Station. You see: photo frame, bench, duty board, space suit, tracks. Ways out: south to the Docking Bay; north to the … | `tally_guide_test` |
| 130 | 130 | Hangar, on Tally Station. You see: light switch, floor hatch, big screen, wheel block, console, fuel gauges, launch bay, space doors, the St… | `tally_guide_test` |
| 130 | 130 | Galley, on Tally Station. You see: cup, wall panel, drinks chart, food chart, tin shelf, stove, sink, fridge, table. Ways out: north to the … | `tally_guide_test` |
| 130 | 130 | Sick Bay, on Tally Station. You see: sink, height chart, medicine shelf, space under the bed, nook, first-aid cupboard, bed, bedside table, … | `tally_guide_test` |
| 130 | 130 | Water Room, on Tally Station. You see: tap, drain, water tank, water cleaner. Ways out: north to the Greenhouse; east to the Galley; south t… | `tally_guide_test` |
| 130 | 130 | Fuel Store, on Tally Station. You see: gap between the drums, glass test tank, fuel pump, fuel pipe, fuel drums. Ways out: west to the Entry… | `tally_guide_test` |
| 130 | 130 | Common Room, on Tally Station. You see: bike chart, seat, big screen, exercise bike, card table. Ways out: north to the Control Room; west t… | `tally_guide_test` |
| 130 | 130 | Engine Room, on Tally Station. You see: thermometer, tally marks on the wall, speaking pipe, engine. Ways out: up the ladder to the Power Ro… | `tally_guide_test` |
| 130 | 130 | Greenhouse, on Tally Station. You see: light timer, watering can, thermometer, grow-light, seedlings, back plant bed, plant bed, empty bed, … | `tally_guide_test` |
| 130 | 130 | Control Room, on Tally Station. You see: note, thermometer, wall chart, Mission Control screen, drawer, computer. Ways out: west to the List… | `tally_guide_test` |
| 130 | 130 | Power Room, on Tally Station. You see: spare box, big lever, station plan, cable, generator, coils, power board. Ways out: west to the Contr… | `tally_guide_test` |
| 130 | 130 | Listening Room, on Tally Station. You see: space under the desk, printout, radio, desk, pipes, listening dish. Ways out: west to the Observa… | `tally_guide_test` |
| 130 | 130 | Docking Bay, on Tally Station. You see: light switch, welcome crate, temperature box, visitors' book, crate, your ship. Ways out: north to t… | `tally_guide_test` |
| 130 | 130 | Entry Hall, on Tally Station. You see: photo frame, bench, duty board, space suit, tracks. Ways out: south to the Docking Bay; north to the … | `tally_guide_test` |
| 130 | 130 | Hangar, on Tally Station. You see: light switch, floor hatch, big screen, wheel block, console, fuel gauges, launch bay, space doors, the St… | `tally_guide_test` |
| 130 | 130 | Food Storage, on Tally Station. You see: clipboard, heater dial, gap behind the crates, thermometer, stores, packing crate, packing crates, … | `tally_guide_test` |
| 130 | 130 | Galley, on Tally Station. You see: cup, wall panel, drinks chart, food chart, tin shelf, stove, sink, fridge, table. Ways out: north to the … | `tally_guide_test` |
| 130 | 130 | Sick Bay, on Tally Station. You see: sink, height chart, medicine shelf, space under the bed, nook, first-aid cupboard, bed, bedside table, … | `tally_guide_test` |
| 130 | 130 | Fuel Store, on Tally Station. You see: gap between the drums, glass test tank, fuel pump, fuel pipe, fuel drums. Ways out: west to the Entry… | `tally_guide_test` |
| 130 | 130 | Common Room, on Tally Station. You see: bike chart, seat, big screen, exercise bike, card table. Ways out: north to the Control Room; west t… | `tally_guide_test` |
| 130 | 130 | Engine Room, on Tally Station. You see: thermometer, tally marks on the wall, speaking pipe, engine. Ways out: up the ladder to the Power Ro… | `tally_guide_test` |
| 130 | 130 | Greenhouse, on Tally Station. You see: light timer, watering can, thermometer, grow-light, seedlings, back plant bed, plant bed, empty bed, … | `tally_guide_test` |
| 130 | 130 | Control Room, on Tally Station. You see: note, thermometer, wall chart, Mission Control screen, drawer, computer. Ways out: west to the List… | `tally_guide_test` |
| 130 | 130 | Power Room, on Tally Station. You see: spare box, big lever, station plan, cable, generator, coils, power board. Ways out: west to the Contr… | `tally_guide_test` |
| 130 | 130 | Listening Room, on Tally Station. You see: space under the desk, printout, radio, desk, pipes, listening dish. Ways out: west to the Observa… | `tally_guide_test` |
| 130 | 130 | Docking Bay, on Tally Station. You see: light switch, welcome crate, temperature box, visitors' book, crate, your ship. Ways out: north to t… | `tally_guide_test` |
| 130 | 130 | Entry Hall, on Tally Station. You see: photo frame, bench, duty board, space suit, tracks. Ways out: south to the Docking Bay; north to the … | `tally_guide_test` |
| 130 | 130 | Hangar, on Tally Station. You see: light switch, floor hatch, big screen, wheel block, console, fuel gauges, launch bay, space doors, the St… | `tally_guide_test` |
| 130 | 130 | Sick Bay, on Tally Station. You see: sink, height chart, medicine shelf, space under the bed, nook, first-aid cupboard, bed, bedside table, … | `tally_guide_test` |
| 130 | 130 | Water Room, on Tally Station. You see: tap, drain, water tank, water cleaner. Ways out: north to the Greenhouse; east to the Galley; south t… | `tally_guide_test` |
| 130 | 130 | Fuel Store, on Tally Station. You see: gap between the drums, glass test tank, fuel pump, fuel pipe, fuel drums. Ways out: west to the Entry… | `tally_guide_test` |
| 130 | 130 | Common Room, on Tally Station. You see: bike chart, seat, big screen, exercise bike, card table. Ways out: north to the Control Room; west t… | `tally_guide_test` |
| 130 | 130 | Engine Room, on Tally Station. You see: thermometer, tally marks on the wall, speaking pipe, engine. Ways out: up the ladder to the Power Ro… | `tally_guide_test` |
| 130 | 130 | Power Room, on Tally Station. You see: spare box, big lever, station plan, cable, generator, coils, power board. Ways out: west to the Contr… | `tally_guide_test` |
| 130 | 130 | Listening Room, on Tally Station. You see: space under the desk, printout, radio, desk, pipes, listening dish. Ways out: west to the Observa… | `tally_guide_test` |
| 130 | 130 | Observatory, on Tally Station. You see: peas, diary, star screen, Chief Nok, telescope, glass dome. Ways out: east to the Listening Room. Op… | `tally_guide_test` |
| 130 | 130 | Docking Bay, on Tally Station. You see: light switch, welcome crate, temperature box, visitors' book, crate, your ship. Ways out: north to t… | `tally_guide_test` |
| 130 | 130 | Entry Hall, on Tally Station. You see: photo frame, bench, duty board, space suit, tracks. Ways out: south to the Docking Bay; north to the … | `tally_guide_test` |
| 130 | 130 | Hangar, on Tally Station. You see: light switch, floor hatch, big screen, wheel block, console, fuel gauges, launch bay, space doors, the St… | `tally_guide_test` |
| 130 | 130 | Food Storage, on Tally Station. You see: clipboard, heater dial, gap behind the crates, thermometer, stores, packing crate, packing crates, … | `tally_guide_test` |
| 130 | 130 | Galley, on Tally Station. You see: cup, wall panel, drinks chart, food chart, tin shelf, stove, sink, fridge, table. Ways out: north to the … | `tally_guide_test` |
| 130 | 130 | Sick Bay, on Tally Station. You see: sink, height chart, medicine shelf, space under the bed, nook, first-aid cupboard, bed, bedside table, … | `tally_guide_test` |
| 130 | 130 | Fuel Store, on Tally Station. You see: gap between the drums, glass test tank, fuel pump, fuel pipe, fuel drums. Ways out: west to the Entry… | `tally_guide_test` |
| 130 | 130 | Common Room, on Tally Station. You see: bike chart, seat, big screen, exercise bike, card table. Ways out: north to the Control Room; west t… | `tally_guide_test` |
| 130 | 130 | Engine Room, on Tally Station. You see: thermometer, tally marks on the wall, speaking pipe, engine. Ways out: up the ladder to the Power Ro… | `tally_guide_test` |
| 130 | 130 | Greenhouse, on Tally Station. You see: light timer, watering can, thermometer, grow-light, seedlings, back plant bed, plant bed, empty bed, … | `tally_guide_test` |
| 130 | 130 | Control Room, on Tally Station. You see: note, thermometer, wall chart, Mission Control screen, drawer, computer. Ways out: west to the List… | `tally_guide_test` |
| 130 | 130 | Power Room, on Tally Station. You see: spare box, big lever, station plan, cable, generator, coils, power board. Ways out: west to the Contr… | `tally_guide_test` |
| 130 | 130 | Listening Room, on Tally Station. You see: space under the desk, printout, radio, desk, pipes, listening dish. Ways out: west to the Observa… | `tally_guide_test` |
| 130 | — | Docking Bay, on Tally Station. You see: light switch, welcome crate, temperature box, visitors' book, crate, your ship. Ways out: north to t… | `tally_guide_test` |
| 130 | — | Entry Hall, on Tally Station. You see: photo frame, bench, duty board, space suit, tracks. Ways out: south to the Docking Bay; north to the … | `tally_guide_test` |
| 130 | 130 | Hangar, on Tally Station. You see: light switch, floor hatch, big screen, wheel block, console, fuel gauges, launch bay, space doors, the St… | `tally_guide_test` |
| 130 | 130 | Food Storage, on Tally Station. You see: clipboard, heater dial, gap behind the crates, thermometer, stores, packing crate, packing crates, … | `tally_guide_test` |
| 130 | 130 | Galley, on Tally Station. You see: cup, wall panel, drinks chart, food chart, tin shelf, stove, sink, fridge, table. Ways out: north to the … | `tally_guide_test` |
| 130 | 130 | Sick Bay, on Tally Station. You see: sink, height chart, medicine shelf, space under the bed, nook, first-aid cupboard, bed, bedside table, … | `tally_guide_test` |
| 130 | — | Fuel Store, on Tally Station. You see: gap between the drums, glass test tank, fuel pump, fuel pipe, fuel drums. Ways out: west to the Entry… | `tally_guide_test` |
| 130 | 130 | Common Room, on Tally Station. You see: bike chart, seat, big screen, exercise bike, card table. Ways out: north to the Control Room; west t… | `tally_guide_test` |
| 130 | — | Engine Room, on Tally Station. You see: thermometer, tally marks on the wall, speaking pipe, engine. Ways out: up the ladder to the Power Ro… | `tally_guide_test` |
| 130 | 130 | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 130 | 130 | Greenhouse, on Tally Station. You see: light timer, watering can, thermometer, grow-light, seedlings, back plant bed, plant bed, empty bed, … | `tally_guide_test` |
| 130 | 130 | Control Room, on Tally Station. You see: note, thermometer, wall chart, Mission Control screen, drawer, computer. Ways out: west to the List… | `tally_guide_test` |
| 130 | 130 | Listening Room, on Tally Station. You see: space under the desk, printout, radio, desk, pipes, listening dish. Ways out: west to the Observa… | `tally_guide_test` |
| 130 | — | Food Storage, on Tally Station. You see: clipboard, heater dial, gap behind the crates, thermometer, stores, packing crate, packing crates, … | `tally_guide_test` |
| 130 | 130 | Living Quarters, on Tally Station. You see: thermometer, light switch, space under the bunk, Chief's locker, bunks, messy bunk, lockers, nea… | `tally_guide_test` |
| 130 | 130 | Docking Bay, on Tally Station. You see: light switch, welcome crate, temperature box, visitors' book, crate, your ship. Ways out: north to t… | `tally_guide_test` |
| 130 | 130 | Entry Hall, on Tally Station. You see: photo frame, bench, duty board, space suit, tracks. Ways out: south to the Docking Bay; north to the … | `tally_guide_test` |
| 130 | 130 | Hangar, on Tally Station. You see: light switch, floor hatch, big screen, wheel block, console, fuel gauges, launch bay, space doors, the St… | `tally_guide_test` |
| 130 | 130 | Food Storage, on Tally Station. You see: clipboard, heater dial, gap behind the crates, thermometer, stores, packing crate, packing crates, … | `tally_guide_test` |
| 130 | 130 | Galley, on Tally Station. You see: cup, wall panel, drinks chart, food chart, tin shelf, stove, sink, fridge, table. Ways out: north to the … | `tally_guide_test` |
| 130 | 130 | Sick Bay, on Tally Station. You see: sink, height chart, medicine shelf, space under the bed, nook, first-aid cupboard, bed, bedside table, … | `tally_guide_test` |
| 130 | — | Fuel Store, on Tally Station. You see: gap between the drums, glass test tank, fuel pump, fuel pipe, fuel drums. Ways out: west to the Entry… | `tally_guide_test` |
| 130 | 130 | Common Room, on Tally Station. You see: bike chart, seat, big screen, exercise bike, card table. Ways out: north to the Control Room; west t… | `tally_guide_test` |
| 130 | 130 | Engine Room, on Tally Station. You see: thermometer, tally marks on the wall, speaking pipe, engine. Ways out: up the ladder to the Power Ro… | `tally_guide_test` |
| 130 | 130 | Greenhouse, on Tally Station. You see: light timer, watering can, thermometer, grow-light, seedlings, back plant bed, plant bed, empty bed, … | `tally_guide_test` |
| 130 | 130 | Control Room, on Tally Station. You see: note, thermometer, wall chart, Mission Control screen, drawer, computer. Ways out: west to the List… | `tally_guide_test` |
| 130 | 130 | Power Room, on Tally Station. You see: spare box, big lever, station plan, cable, generator, coils, power board. Ways out: west to the Contr… | `tally_guide_test` |
| 130 | 130 | Listening Room, on Tally Station. You see: space under the desk, printout, radio, desk, pipes, listening dish. Ways out: west to the Observa… | `tally_guide_test` |

### Chronosia (6)

| 1180 | 820 | Line (start) | Seen in |
|---|---|---|---|
| 130 | 130 | The Watcher says: "Six Time Quakes so far. Each one is worse. We fear the seventh will break Chronosia apart. The Time Stabilizer can hold i… | `chronosia_story_test` |
| 130 | 130 | You set the Stabilizer: ON at 5:30, OFF at 6:05. You throw the switch. Far off, the keeper lets the great clock go. Time runs forward. The S… | `chronosia_story_test` |
| 130 | 130 | You set the Stabilizer: ON at 5:34, OFF at 6:09. You throw the switch. Far off, the keeper lets the great clock go. Time runs forward. At 5:… | `chronosia_story_test` |
| 130 | — | You set the Stabilizer: ON at 5:40, OFF at 6:15. You throw the switch. Far off, the keeper lets the great clock go. Time runs forward. The g… | `chronosia_test` |
| 130 | 130 | You set the Stabilizer: ON at 5:34, OFF at 6:00. You throw the switch. Far off, the keeper lets the great clock go. Time runs forward. The q… | `chronosia_test` |
| 130 | 130 | You set the Stabilizer: ON at 5:34, OFF at 6:20. You throw the switch. Far off, the keeper lets the great clock go. Time runs forward. The q… | `chronosia_test` |

### Xylophora (3)

| 1180 | 820 | Line (start) | Seen in |
|---|---|---|---|
| 130 | 130 | The cutters cut 16 pieces. The wall goes up, all the way round. No gap, and not one piece to spare. All four buildings stand! You earn a car… | `xylophora_test` |
| 130 | 130 | The cutters cut 18 pieces. The wall goes up, all the way round. No gap, and not one piece to spare. All four buildings stand! You earn a car… | `xylophora_test` |
| 130 | 130 | The cutters cut 20 pieces. The wall goes up, all the way round. No gap, and not one piece to spare. All four buildings stand! You earn a car… | `xylophora_test` |

### The KIS Station (2)

| 1180 | 820 | Line (start) | Seen in |
|---|---|---|---|
| 156 | 130 | The crates go aboard: 30 tons exactly. And look: a door was hiding behind the pile! You earn a card. That is all three Navigation tasks. The… | `station_playthrough_test` |
| 130 | 130 | The emergency is over. Life support and the air pumps are running. Mission Control knows exactly what is left. You earn a card. That is all … | `station_playthrough_test` |

### Voltara (2)

| 1180 | 820 | Line (start) | Seen in |
|---|---|---|---|
| 130 | 130 | The Council says: There is not enough. So you must choose. Every place uses energy. Lit, a place makes people happy. Some places make people… | `voltara_quest_test` |
| 130 | 130 | Day 5. The people are happy: 710 more happy than unhappy. The goal is 600. The tower holds 1,890. The Council comes out to the tower. "Volta… | `voltara_quest_test` |

## How to run it again

1. Record: `SAID_OUT=<folder>/<test>.jsonl NODE_PATH=/opt/node-tools/node_modules node -r ./checks/said_recorder.js checks/<test>.js`, for each play test (about 40 minutes for the 18, in three lanes).
2. Replay: `node checks/words_box_fit_check.js [folder]` (about 2 minutes). With no folder, it replays the lines saved on 10 December (`checks/visible_data/said_lines_2026-12-10.json`). It lists every line too tall, and fails with `--strict`.
