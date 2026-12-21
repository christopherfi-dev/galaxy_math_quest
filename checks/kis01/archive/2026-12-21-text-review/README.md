# What can a cadet understand on the first tap?

**21 December 2026 · KIS-01 and KIS-03 remain open** · [Play the changing development guest](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/) · [Exact guest reviewed](../2026-12-21-first-paint/KIS-Cadet.html) · [Earlier comparison of all 15 jobs](../2026-12-21-dock-reading/README.md)

Marc read the paper first. “Someone wrote, ‘Count the boxes in the stack.’” A child who has never seen the locker has no reason to do that. The prompt even gives away which strategy to use. The room has a good idea underneath it. A child can notice a matching moon, work out a code from equal rows, find a tool and decide later where to use it.

We had planned to try both orders. The old journey tried a code first. Another test counted painted boxes without reading the paper. These tests could pass with a meaningless sentence. The Conductor accepted that evidence too readily. From now on, record the first words a new player sees, their prediction, what happens and what changes on return. A completed walk through the intended solution alone cannot settle those questions.

[Follow-up, actual changes and play evidence](../2026-12-21-range/README.md). The counts below describe the original release.

## Read the decisions

Six agents took separate assignments. The Conductor traced controls and compared their decisions with the assembled guest. The second passes on controls and labels came from two of those six. Each entry links to a pinned line, quotes the words or template, rates sense and interest separately, and explains what to keep or try. The suggested wording is editorial advice. It has not all been put into the game.

- [People, objects, discoveries and visits in a different order](story.md)
- [Room names and the actual words under Actions](labels.md)
- [Opening, ship, displays, awards and all 95 cards](ship.md)
- [Engine and Weapons, including Launch Bay](weapons.md)
- [The Survey Room sky and all three Navigation activities](nav.md)
- [Shield activities, including the dock](shield.md)
- [Power Bay activities](power.md)
- [Common controls and room hints](shared.md) and [second review of commands, Mission and exposed Teacher material](controls.md)

There are **1,173 review decisions** after replacing 39 overlapping room-data entries with the specialist’s label check. **639 keep, 354 revise, 44 redesign, 26 need verification and 110 concern unused material.** A decision can cover related variants. Some lines have more than one issue. These are neither unique sentences nor separate bugs. In particular, many redesign entries come from a single adult panel exposed in the guest. Fixing that boundary resolves multiple symptoms. A short button like “Leave” is often ideal.

## Walk through the station

| Place | What invites a child to act | What can lose them |
| --- | --- | --- |
| [Opening and return](ship.md) | An old ship to make their own, and Earth needs children's ideas. | A player who skips can reasonably expect to earn all five parts today. Only Engine and Shield currently award parts. Make the extent of practice clear before they invest time. |
| [Arrival Dock](story.md) | A tool with a loop and an unexplained mark invite experiments. | The loose crate and wall stack compete. Give the paper a writer, a reason and a matching mark. Keep the answer off the locker. Jo cannot have heard an engine start on installation alone. |
| [Dining Hall](story.md) | Choosing to take or leave the mustard works. Marks on mugs and a family photo reward looking twice. | After the timer, the old-photo topic can show a new picture. Jo still says there was never a photo of Bea. Give both memories their proper place. |
| [Survey Room](nav.md) | Kit’s sketch and the jar are reasons to return. Water affects what the pilot can do. | Taking string alone can earn thanks for a sandwich. The flight rejects spare water before explaining why. Short screens hide what the water is for. |
| [Launch Bay](weapons.md) | Two live cannons give a reason to practise control. | Lighting static odds makes a sign. Marc’s stronger idea is to aim only at odd numbers and let friendly ships pass. Keep the separate target wall’s even-total decision. |
| [Engine Bay](weapons.md) | Plugs fit real sockets. The pipes show how much water the engine needs. | Pip asks what was in a tin never mentioned on this route. After earning an engine he can tell a child already talking to him to find Pip. A harder optional trial can look like a lost repair. |
| [Weapons Bay](weapons.md) | A single cannon turns the model. That gives pairs a physical meaning. | Locking ammo racks promises two cannons can fire while the model still has no power. Explain readiness separately from testing. |
| [Navigation Bay](nav.md) | Exact cargo weight can move a lift. Scout’s last photo leaves a mystery. | Explain the exact load and the lift first. A repeated “Next photo” can change only the numbers. Narrow screens lose the flight stop. Check keyboard access to the map. |
| [Shield Bay and dock](shield.md) | A shield can be balanced and still need a repair. Children can tap or work out equal amounts. | The grid voice can supply the gain. The mat promises lights on the wrong object. Help must not change a saved move. A tray of 2 gold cards in 10 also gives a 1 in 5 chance. |
| [Power Bay](power.md) | The wires light a runway and spare cells restore a working system. | A hidden line holds the pilot’s reason. Name the unit in every retry. Show what goes into the robot’s tray after an exchange. |
| [Crawl Tunnel](story.md) | A tiny ship scratched into a lamp and small boot prints draw the player round the corner. | A remote switch can make the child look for steps in the wrong room. Keep the tunnel a discovery. |
| [Old Store](labels.md) | A chair peeks from behind a curtain. Now Jo’s story about pretending to fly can mean something. | After the reveal, Actions still calls the pilot’s seat a curtain. Give the revealed object a name a child can use. |
| [Trophy Room](story.md) | A favourite card can be returned voluntarily. A muddy picture can connect two views. | The picture and the description of where waves meet a hill disagree. The crew can recognise honesty without automatically accepting a gift for the player. |
| [Bag, controls and rewards](controls.md) | A real choice to keep exploring, and battle cards earned through training and secrets. | An example gives away the crate and fails when typed. Teacher notes reveal solutions. “Take” and “Later” can look like different decisions while both close a saved offer. |

**Priority after the first changes.** Fix promises that can mislead an honest student first. Try the model before powering it and after the wall. Ask a pupil how much water they intend to carry before the first flight. Watch a child who never met Pip take a practice task, then ask what they believe they earned. Next check both orders of the photo, sample and lunch stories. Leave breathing room for an ordinary joke, an empty cup or a clue with no reward.

## Scope and reproduction

The [brief](review-brief.md) freezes [eed5c279](https://github.com/christopherfi-dev/galaxy_math_quest/tree/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01). The published file was the first painted guest. KIS 07 and Tally are separate comparisons. The independent reviewers read the authored modules, choices, help, errors, returns, generated text, speech and accessible labels. Some branches were probed with synthetic states. See [fresh menu evidence](menu.log), [Actions](menu-actions.jpg), [More](menu-more.jpg), [Mission](menu-mission.jpg) and [the phone comparison](../2026-12-21-range/prior.log).

Use Node with Acorn 8.15.0 to run [scan.cjs](scan.cjs) and Python 3 to run [index.py](index.py) with --write from this directory. The [1,728 possible source lines](candidates.tsv) across 85 inputs are a cross-check. Of those, 1,434 have a direct line reference. The [remaining 294](technical.tsv) were inspected as code, graphics, selectors, key names, scene identifiers or logic such as comparisons to “Engine Core”. Inherited client panels, CSS visibility, the card catalogue and generated fragments also required manual tracing outside that scan. [menu.py](menu.py) needs Python Playwright and Chromium.

This covers the known student-facing text in this guest, including unintended exposure of teacher material. It does not establish that every combination of inventory, random numbers, browser-generated messages, audio output or older save has been witnessed. No pupil reading, actual iPad test or VoiceOver result is claimed. The teacher panel was a visibility finding in a standalone game. No real teacher account or pupil data were used.
