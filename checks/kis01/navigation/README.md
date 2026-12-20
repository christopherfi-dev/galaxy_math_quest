# Navigation Bay • Can the lift move?

**[Cargo lift in the connected station](cargo/README.md)** · [Try the lift](../archive/2026-12-20-cargo-lift/Cargo-Lift.html) · [Station](../archive/2026-12-20-cargo-lift/KIS-Cargo-Lift.html). The player can compare a correctly weighed load with the next one. The original standalone study is preserved below.

[Scout’s last photo](signal/README.md) · [Walk the station with all three activities](../archive/2026-12-20-finish/KIS-Scout-Map-Complete.html). Use the screen above the drawer to plot each monthly photo from zero. Find where Scout saw the alien ship. The drone is still missing.

[Fuel Calculation in this room](fuel/README.md) · [Open the fuel study](../archive/2026-12-20-fuel/KIS-Fuel.html). The lift study below describes Cargo Load.

[Station design decisions](../STATION_DESIGN.md) · [Map alternatives](../maps/README.md) · [Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Play Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/)

**Room 02, design trial.** The proposed room keeps the three Navigation activities in any order. The scale below runs on its own. The screenshots show the experiment. Both published games remain unchanged.

## Try the room in your head

You come in beside a pilot trying to turn a trolley. The front wheel catches on a chair. Through the glass you can see the ship you named. There’s a bright line across a star chart. On the far side, a trolley full of supplies is blocking the doors to Power.

Tap the wheel and the pilot says “This one always sticks.” You can ask **Where are you going?** or **Can I help?** or walk on. The pilot can tell you who needs the supplies. If you go to the scale first, you already have everything you need.

> “Voltara needs the two crates with stars. Can you get them on your ship?”

The pilot, the trolley and the line are proposals. Keep the existing chair, bolt, drawer and chart interactions. No forced conversation. Keep the explanation available if the pilot moves. A pilot who returns after loading can ask about one specific supply you chose. Voltara's council already recognises the energy cells and spare parts.

| A child notices | The decision belongs here | On return |
|---|---|---|
| A ship marker, a pump and a fuel gauge | Fly the five practice routes one leg at a time. Find the two possible landings and compare fuel left. | Resume the same flight. After success the selected route and remaining fuel stay visible. |
| A star map and Scout’s last photo | Use each photo’s two numbers to plot a point, across then up. Join the points to find the last photo location. | Keep a lit column, retries and the plotted trail. The last star stays visible. |
| A trolley at the Power door and a lift with seven spaces | Choose both required crates and five others. Add the weights. Change the load until the total is 30 tons. | Return to the same draft or see the exact seven on the ship and the four on the rack. The open route to Power belongs to this cadet. |

**Door drawing brief.** Arrival is west. Launch is north, directly through a visible opening. Power is south on the map. Test a near-edge exit to Power with the lift to one side. The previous painted Power approach is on the right. Reconcile the map and the view before ordering art. Keep the chair and all cargo outside the approach to Launch. Walk from the chair, the scale and each entrance to the other doors and back, before and after loading. Compare Tally feet, turn, crossing and inside step at both zoom levels with a second cadet nearby. The sketch cannot settle the reported wall crossing.

## Test the maths before drawing the bay

The child sees the weights on inspection. The full room has no floating task names. The stars identify the supplies in the order. They never identify the other five choices. The lift setting is a proposed reason for exactly 30 tons, specific to this training lift.

[![Cargo study showing eleven supplies, the required stars, seven empty spaces and the blocked door](start-1024.png)](start-1024.png)

**Try the difficult case.** A child has the two required 4-ton crates plus 3, 5, 6, 2 and 3 tons. They say 27. The addition is right. Can they reach 30 in one swap? The four remaining crates weigh 7, 4, 2 and 3. No available replacement adds exactly 3 to a single selected weight.

| Keep the correct total and try a change | Check what moved |
|---|---|
| [![Phone view of the 27 ton load](change-390.png)](change-390.png) | [![Phone view of the clear door, four remaining crates and seven shipped](clear-390.png)](clear-390.png) |

One possible change is to exchange the science kit for the air filters, gaining 2 tons, then the space food for the radio gear, gaining 1. Another is to remove the water tank and spare wheels together and replace them with the air filters and radio gear. Let children show their own grouping. Never put this worked answer on the scale.

[Tablet view before the change](change-1024.png) · [Tablet view after the change](clear-1024.png)

## What the trial established

The [KIS 07 reference](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html) keeps crate identities, their weights and two required IDs. In its cargo check, a correct sum off target prompts the child to swap a crate for a heavier or lighter one. That can take them partway. Some loads require a second change.

| Counted by crate identity | Result |
|---|---:|
| Ways to choose seven different crates from eleven, ignoring order | 330 |
| Loads weighing 30 tons | 33 |
| Loads weighing 30 tons with both supplies | 11 |
| Distinct weight patterns among those 11 | 4 |
| With both supplies, already correct / one swap away / two swaps away | 11 / 89 / 26 |

All eleven successful loads include the 7-ton air filters. Keep their weight and leave them unstarred. This is a mathematical consequence, separate from the order for Voltara. A child who spots it can explain how they know. One child may also guess 30 repeatedly. The scale can check their load, but success alone does not tell us how they thought.

**Things we changed after looking.** The first sky chart had a star that could be mistaken for a required marker. It now has a folded map. Unchecked cargo used to say “On ship”. The seven spaces now belong to the lift until a successful weigh-in. Four unchosen supplies remain visible so pupils can account for every crate.

**Limits.** The study has an isolated browser save, Leave, return, Hint and a practice reset. The door is a small diagram. There is no moving cadet, narration, room collision, shared class state, award or actual Power transition. The permanent game needs the common Tally controls, authored reading time, distinct IDs, help history and existing one-time completion. A practice reset must never reopen a real award. A correctly added off-target load and a calculation error need separate observation. No reporting rules changed here.

## Reproduce

Open [scale.html](scale.html) from a local copy in a browser. For a local server run `python3 -m http.server 8492 --bind 127.0.0.1` from this directory and visit `http://127.0.0.1:8492/scale.html`. Add `?example` for a separate save starting with the difficult load. Use a fresh browser profile to repeat the original starting condition.

Run `python3 check.py` here with the pinned Git revision, Python Playwright and Chromium available. Alternatively supply the pinned guest HTML as the argument. The [check](check.py) verifies the reference blob, reads the names, weights and required IDs, then compares all 330 selections with the study, including submissions of the actual sum and a repeated guess of 30. It drives the study with touch in Chromium at 1024 × 768, 768 × 1024 and 390 × 760 and refreshes the screenshots. These are browser sizes. Physical iPad use and pupil understanding remain open.

**Next observation.** Give the child the 27-ton load without saying how many changes they need. Ask “What would you change?” Let them point. Record their prediction before they weigh, whether they recognise a correct sum and what they expect to find after leaving. In the first integrated room, see whether they walk to Power without an arrow over the doorway.
