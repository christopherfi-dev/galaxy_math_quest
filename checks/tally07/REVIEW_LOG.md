# Tally Station review log

**17 December 2026 | Build 07, illustrated demo | Open for follow-up**

Keep the rescue and the optional Common Room. The demo supports further playtesting. Classroom readiness remains open. No fixes or release decisions are recorded in this first entry.

## How to keep this log current

Use this file on `codex/tally-build-07` as the working record. Read it before starting Tally work. At the end of a review, add evidence here even if no game files changed. Reuse an existing ID when a finding recurs. Give each new finding the next TLY number. Preserve prior observations when a later build changes the result.

For each update record date, reviewer, build, route or fixture, expected and observed behavior, evidence, status and next owner. Link the fixing commit when available. Mark **fixed, awaiting retest** until a separate check on the named build passes. Record the retest and device before closing. Keep proposals and unresolved design decisions separate from defects. Use synthetic account data only.

If another reviewer is already investigating an item, add their findings to the same ID. The conductor should refresh the dated Drive summary after material changes. Carry this log forward when the integration branch changes.

## 17 December baseline

- [Development client at 4d373369](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html) on `codex/tally-build-07`. The [test instructions](README.md) and [asset list](Tally-art.md) live beside this file.
- [Pages demo at 95bc81cc](https://github.com/christopherfi-dev/galaxy_math_quest/commit/95bc81cc824801ec857b026e2d5e12f69a5d9ab9). That publication changed the standalone HTML and 47 demo art files. The class game, integrated preview and server were outside that publication.
- The review supplied by the project owner covered both versions. The conductor's new checks used the development client, Git blob `42c598ea6c2a348662f669677b69e2afe41256ba`, in local Chromium with touch emulation and generated saves. No physical iPad or live account was used.

## Open work

| ID | Finding | Evidence and status | Next owner |
| --- | --- | --- | --- |
| TLY-01 | A negative difference can pass the crew graph | Reproduced. Fix first. | Maths and game systems |
| TLY-02 | A pilot report can precede the warning | Reproduced. Correct the evidence check. | Story and game systems |
| TLY-03 | The opening gives the reason for investigating old arrivals late | Design review. Test both discovery orders. | Narrative and player experience |
| TLY-04 | Nok speaks remotely while seated at the table | Reproduced after rescue. | Dialogue and game systems |
| TLY-05 | The word “scoreboard” leads away from the maths | Reproduced in the Common Room. | Player experience |
| TLY-06 | A paid rematch can start without disclosing its cost | Reproduced with a prior Nok game. | Battle systems |
| TLY-07 | Connected class play and class scores | Integration pending. Local fallback works. | Integration and device testing |
| TLY-08 | Compatibility, saves and earlier integration findings | Prior audit. Recheck on target build. | Integration |
| TLY-09 | Optional work after rescue | Design proposal. Keep optional pending playtest. | Player experience |
| TLY-10 | Shared code and diverging copies | Maintenance risk. Scope changes carefully. | Conductor and game systems |

## Reproductions and acceptance checks

### TLY-01 | Validate the whole response

With seed 1, the old score sheet shows Teo winning by 4. Select Teo, fill the answer field with `-4` and tap Tell the Chief. The game records J15 as complete. [The handler](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L13660-L13667) removes non-digits before comparing. This finding concerns validation. It does not establish which keys a particular iPad keyboard offers.

Reject malformed input before comparison and keep retry possible. Test the correct winner with 4, -4, +4, 4., x4, blank and a wrong positive count. Test a wrong winner with 4. Use actual field limits as well as direct validation tests. An invalid entry must leave progress and rewards unchanged. Check paste, keyboard and touch entry.

Review related parsing in the Handbook, Galley, seedlings, packing and fuel. Their constraints differ. For example, 2,000 sampled Galley differences were 150, 200, 250 or 300 and the input holds three characters. The same signed entry was not demonstrated there. Avoid a global replacement across unrelated tasks.

### TLY-02 | Let the cadet report only discovered facts

Fresh Docking Bay → visitors’ book → Look at the back pages → Close the book → Call Control → Report what I found → The pilot felt a pull. Control accepts it with no completed jobs. The note only promises a return and advises checking the radio.

Check [tBook](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L10974-L10979), [tCallChoices](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L11017-L11034) and [tReport07](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L13625-L13632). The note flag or the shuttle log can enable the report. Neither establishes what the supply pilot felt. Test the note alone, Hangar first, the real warning, a relevant conversation with Nok, interrupted dialogue and a reload. Keep the theory option distinct. Ensure the valid report remains reachable.

### TLY-03 | Give the old log a reason to matter

The crew left six days ago to investigate a signal. The later pull displaced the shuttle. Ravi sent the later picture. The identity of the original sender, the cause of the pull and any connection remain unresolved. The station power failure explains the separate loss of station contact.

On the book-first route, the graph opens a pilot’s message. Control then identifies the shared route. On the Hangar-first route, the log already gives a reason to ask whether other ships felt a pull. Review [the first prompt](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L12512-L12521), [the warning](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L12542-L12546) and [the archive](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L20121-L20130). Establish the reason to look back without giving away the answer. A count establishes traffic, not its cause.

| Seed | First month without visits | Previous month and count | Message marked due |
| --- | --- | --- | --- |
| 3 | April | March, 2 | April |
| 1 | May | April, 4 | May |
| 2 | June | May, 8 | June |

All three were checked with generated answers. Ask an unaided child what they are trying to discover before naming the pilot or the route. Check the one-stamp-for-two-visits key and the distinction between the last landing and the missed return.

### TLY-04 | Put Nok where the story says she is

After rescue, open Old score sheet with all three cards and place them. [The dialogue](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L13637-L13667) says Nok calls from Food Storage, displays her on the screen and has her laugh remotely. Check the invitation, question, artwork, feedback and result. Preserve the appropriate recording before contact and a live call when remote. Use the in-room version after reunion. Retest a save that straddles the rescue.

### TLY-05 | Distinguish a graph from class results

With the crew home, [the command handler](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L20212-L20227) sends “scoreboard” to standings. Offline, it opens Your games. The maths objective still asks for the crew’s scoreboard and the table calls it Old score sheet. Proposed labels are Crew Picture Graph and Class Leaderboard. Test labels, typed aliases, touch targets, hints and return paths. If the older word remains ambiguous, offer a choice.

### TLY-06 | Explain the cost before starting

In a generated post-rescue state with one prior Nok game, complete J15 and choose Play cards with Nok. [The direct invitation](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L13666-L13673) bypasses [the priced offer](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L13508-L13535). The simulated completed match reduced the available allowance from 7 to 6. The missing notice is the defect. The deduction follows the existing rule.

Show the cost before committing on every path. Verify a free first game, paid rematch, no allowance, cancellation and a resumed game. Count a paid result once on completion. Preserve one Engine Core.

### TLY-07 | Verify class integration separately

Local Play a classmate explains that a connected class is required and offers the crew. Local scores show the player’s own games. The [class controls](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L13577-L13612) have an offline state. Server changes belong to the development branch. A live class deployment was not verified.

Test on a private server with two disposable accounts and two physical school iPads. Check ordinary eligibility, names and visibility settings, invitation, interruption, reconnect, both clients agreeing on one result, separate crew and classmate wins, and response time with representative history. Compare the client, PHP and standalone JavaScript battle counts. Keep student data out of this log.

### TLY-08 | Carry forward the integration audit

The earlier Tally-Integration-Audit.md identified old-device syntax, map dialogs, Object.hasOwn, WebP fallback, asset paths, teacher settings, save keys, forced Docking Bay starts, hints and “What’s in my bag”. Retest against the actual integration target. Preserve existing location and earned progress across worlds. Retain regression checks for furniture recovery, dropped items, tallies, Bag, Ravi’s card, telescope and radio practice. Do not copy the standalone HTML into either class entry point.

### TLY-09 | Observe optional exploration

The greenhouse extension and crew graph can remain unfinished at rescue. That is compatible with an optional adventure. Observe whether children can find unfinished work when they choose to return. Try a quiet reminder only if needed. Keep the rescue reward independent of these activities.

### TLY-10 | Limit regressions across versions

The client contains roughly 20,400 lines alongside shared systems. File length alone does not justify a rewrite. Record the source revision for each change, test linked states and check what differs between demo, preview and class. Keep one integration owner. Use the existing immutable commits as checkpoints.

## What the supplied Codex review reported

The reviewer reported passing 16 rooms, 48 exits, 775 routes, 200 non-exit interactions, 39 placement targets, 51 older placement records, 48 inventory names, 2,000 generated maths scenarios, two scripted rescues, conversations, all four crew opponents, older card saves and simulated multiplayer. The review reported a single Engine Core. Preserve the seven rescue paintings, replay, remembered conversations and optional table return.

Those were scripted checks using Chromium, generated answers and simulated states. This entry does not claim a new rerun of that entire suite. A separate hands-on visual pass, physical school hardware and an unaided child playthrough remain outstanding. The follow-up investigation mentioned on 17 December has no supplied result yet. Append it to the relevant IDs when available.

## Change history

17 December 2026 — Initial register. The conductor reproduced TLY-01, TLY-02 and TLY-04 through TLY-06, checked the three TLY-03 month variants and verified the TLY-07 offline behavior. For the Common Room tests, start with [the generated post-rescue fixture](table-tests/after.json), place the cadet in the Common Room, supply the three cards and use seed 1. The paid path also sets one prior game with Nok. The match used automated turns. No gameplay or server changes accompanied this entry.

## 17 December 2026 follow-up | Classroom observations and reproductions

**Reviewer** — Codex. **Scope** — Standalone Tally Station, Build 07. All findings below remain open. This entry records observations and proposals only.

The teacher described the power route and supplied a photo of the Hangar gauges plus an account of the pump screen. The precise classroom revision and save are unknown. I reproduced the behavior in a temporary copy of [95bc81cc](https://github.com/christopherfi-dev/galaxy_math_quest/blob/95bc81cc824801ec857b026e2d5e12f69a5d9ab9/docs/tally-demo/index.html) in Chromium 156 on Linux, 1180 × 745 with touch emulation. The relevant handlers match the development client at 4d373369, blob `42c598ea6c2a348662f669677b69e2afe41256ba`. Links below use the development line numbers. Checks used synthetic states, direct room placement and object handlers, form entry and button taps. Walking, artwork, physical iPad input and independent comprehension remain unverified.

| ID | Finding | Status | Next owner |
| --- | --- | --- | --- |
| TLY-01 | Negative pump quantity earns credit | Reproduced in J12 | Maths and game systems |
| TLY-02 / TLY-03 | Evidence and mystery continuity | Story constraint confirmed, routes awaiting review | Narrative and game systems |
| TLY-11 | Starting the thermometer investigation | Discoverability issue reproduced, progression change undecided | Player experience and narrative |
| TLY-12 | Fuel already in a tank and litres to add are confused | Classroom report reproduced, two-step design proposed | Maths and player experience |

### TLY-11 | Make the route to the thermometers visible

**Expected.** A cadet trying to restore power should be able to discover the next action from the chart, a thermometer, the board or Mission Control.

**Reproduction and current workaround**

1. Start fresh with seed 1. Try the Control Room wall chart and thermometer. The chart says “Mission Control hasn't asked for it yet.” The thermometer only describes a sign. The Power Room board has no call button. The radio offers “What happened here?” and “What should I do?” The latter points to the visitors’ book.
2. In the Docking Bay, finish the visitors’ book tallies and picture graph. Select May as the first empty month, enter 4 visits for April and tap **Open message**. This completes J2. Reading the back pages alone does not count.
3. Leave the Hangar shuttle log (J3) unfinished. **The Lost Signal → Leads → Station power** now points to the Power Room. In the run without that selection, Shuttle log stayed active even after the diagnosis. J3 is required later for launch.
4. Examine the power board again. The early visit did not count. Tap **Call Mission Control**. “The big needle keeps sinking.” leaves the investigation locked. Choose **“One light on the board is glowing red.”** The thermometer input now opens with only J2 complete.
5. The intended continuation is to record readings in the Control Room, Living Quarters, Greenhouse, Food Storage and Engine Room, plot the Control Room chart, adjust the faulty heater and pull the Power Room lever.

**Evidence.** [Finishing the archive](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L20122-L20129) triggers [J2 completion](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L12542-L12548). The [board](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L12665-L12668) remembers a visit only after that point. The [radio choices and red-light reply](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L11017-L11037) govern [thermometer access](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L12576-L12585). The [lead order](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L13097-L13117) favors J3. The earlier [scripted journey](journey.py#L47-L54) calls the red reply directly, so it cannot measure whether a child finds it.

**Proposed correction.** Give each blocked interaction a next action for the current stage. Point to the unfinished book, the board or the call as appropriate. Offer **Station power** when available and keep that lead selected after the report. Let a child who mentions the needle follow up about the light. Separately decide whether to let the board or a standing “How can I restore power?” radio option start the investigation before J2. Preserve the reason to inspect the warning, the book and the launch requirements.

**Verify before closing.** Test book first, Hangar first, board first, repeat visits, the lever, a wrong report followed by the red report, and reloads before and after diagnosis. Check older saves without the story flag. Follow the visible Leads and Hint controls through all five readings, chart, hot and cold faults, lever and next job. Observe an unaided child on a school iPad, including whether they distinguish the two rooms and the two boards.

### TLY-12 | Separate gauge reading from the amount to pump

**Expected.** A child should know which quantity to record and have the information to calculate the top-up at the pump.

**Reproduction.** The teacher’s photo shows Main and Reserve full and Backup at the first of five equal intervals on a 50 L gauge. The student correctly read 10 L and recorded 10. The photo shows the Hangar. The teacher reported the missing capacity at the pump, which I confirmed separately.

1. Sorting supplies (J7) unlocks the Hangar gauges. To isolate J12, I used seed 67 with J12 enabled, Main and Reserve full, Backup unfinished and notes empty. The classroom seed is unknown.
2. Record 10 for Backup, tap **Step back**, then open the Fuel Store pump. The Hangar asks how much each tank needs, yet accepts an unchecked note. The pump displays “litres (your notes: 10)” beside a blank field. It omits both the 50 L capacity and what the note represents.
3. Pump 10. The needle stops short. Try 50 and it overflows. Each failed attempt resets Backup and leaves the other two tanks full. In a separate run 40 completed J12. The calculation is 50 L capacity − 10 L already aboard = 40 L to add.

**Evidence.** See [gauges, notes, pump and completion](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L13055-L13080) and [fuel guidance](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L13184-L13186). The [journey check](journey.py#L99-L103) supplies the calculated amount in both places. It misses the distinction between reading a gauge and working out the difference.

**Proposed correction for all three tanks.** In the Hangar ask “How many litres are in the tank now?” After a correct reading, ask “How many more litres will fill it?” Show capacity and the reading together. Let the child calculate the difference. Keep both answers separately. At the pump label **Capacity**, **Already in tank**, **Your planned top-up** and **Litres to pump**. Leave the dial for the child. If they repeat 10, explain that adding 10 to 10 would leave 20 L in a 50 L tank and invite another try. Keep the worked example separate. Show a gauge filling after a correct setting if practical.

**Verify before closing.** Repeat seed 67 on a school iPad. Test all tanks, varying scales, half-full and unequal cases, pump first, blank notes, underfill, overflow, correction and reload between stages. Preserve full tanks and completed saves. Older single notes could mean either quantity. Ask for confirmation or a reread before treating one as verified. Check that guidance, notes and dials agree, that no answer is given away and that completion awards one card only. Ask a child to explain 10 L versus 40 L.

### TLY-01 | Additional fuel validation evidence

With the TLY-12 fixture, after 10 and 50 failed, enter `-40` in the Backup **pump** field and tap **Pump**. Chromium retained all three characters. The [submission handler](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L13076-L13080) strips the sign, marks all tanks full and completes J12. Expected behavior is a retry with fuel, credit and rewards unchanged. This was a separate validation test.

Validate the whole quantity before applying any dial changes. Check notes separately because they strip characters while typing. Retest `40`, `-40`, `+40`, `4.0`, `x40`, blank and incorrect whole amounts with actual field limits, paste and school keyboards. Confirm rejection cannot alter another tank or grant completion. Keep the original J15 checks open.

### TLY-02 / TLY-03 | Story handoff

The owner’s recovery summary and the earlier design discussion distinguish the events. The original signal prompted the crew to investigate. A mysterious current later pulled the shuttle off course. Ravi sent the later picture from Nourish. Who or what caused the pull, why it happened and whether it was connected to the first signal remain unknown. Keep the station power failure separate. A pilot’s warning can establish an observed pull without identifying its cause.

Review the back pages, pilot warning, shuttle log, radio report, recorder, Nok’s dialogue and rescue replay in both discovery orders. Check what the cadet actually knows at each point. Preserve hypotheses as hypotheses. No new story outcome or resolution is recorded here.

**Change history** — 17 December 2026. Codex appended evidence for TLY-01 through TLY-03 and opened TLY-11 and TLY-12. No fixes, closures or release decisions.

## 17 December 2026 | Keeping the goal visible while the child works

**Reviewer** — Codex. **Build** — Illustrated standalone demo at [95bc81cc](https://github.com/christopherfi-dev/galaxy_math_quest/commit/95bc81cc824801ec857b026e2d5e12f69a5d9ab9), compared with Build 07 at 4d373369. The teacher reported students overlooking two days of water and the number of people and months per crate. The classroom save, screen size and exact revision are unknown.

I inspected the current screens in Chromium 156 with touch emulation, seed 1, synthetic progress and direct room placement. The tests checked visible content and responses. They cannot establish what any individual child saw or understood. No fixes or retests of fixes are recorded here.

### TLY-13 | Make the change from today to the next two days visible

**Open — Maths and player experience.** A cadet should know when today’s watering is complete, how long the tank must last and whether the box asks for a total or an amount to add. See also TLY-12.

**Reproduce.** Open the Greenhouse watering task (J14) at the right plant bed. In seed 1, four patches need 4 L each per day. Enter 16 L for today, then the correct number of full cans. At 1024 × 660 the final prompt mentions two days twice, but the picture still shows a single set of patches, “Watered today · 16 L each day”, and 12 L inside. The answer box says only “litres”. Entering 16 showed 28 L in the tank and warned it would run out early. The required reserve is 32 L and the correct addition is 20 L. See [water plan and retry feedback](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L12912-L12959).

**Proposal.** Mark today complete. Show two distinct days, tomorrow and the day after, beside the daily need. Ask for the two-day total first. Carry the child’s checked total forward, show what is already in the tank and label the next entry “Litres to add”. If the first answer covers one day, point to the uncovered day. Avoid counting today again. Leave the calculation to the child.

**Verify.** Test a daily amount entered as the total, a correct total entered as the top-up, and both correct steps. Try initial water below and above a day’s supply, saved progress midway and older tank-stage saves. Include a case where different strategies give the same number. On a school iPad, with the keypad open, ask an unaided child which days the tank covers and what is already inside. Confirm watering, plant growth and completion occur once.

### TLY-14 | Keep five people and three months per crate in view

**Open — Player experience and maths.** A cadet should distinguish the time before a food expires from the period a crate feeds the crew. Each crate feeds all five people for three months. Crate 1 covers months 1–3 and Crate 2 covers months 4–6.

**Reproduce.** After sorting supplies (J7), open packing (J9). In seed 1 the first load offers 25 egg cartons, good through month 1, at one protein carton per person each month. Pack 5. The [date check](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L12088-L12114) puts those cartons into Crate 1. The next [packing screen](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L12991-L13026) emphasizes shelf stock and expiry. The crew and duration follow the food rates in a separate scrolling list. At 1024 × 768 the full list fit. At 1024 × 660 the second calendar was below the visible area. At 820 × 600 and 1024 × 480 the entire “Each crate must feed all 5 people for 3 months” line was out of view on entry. These are simulated viewport sizes. The [trip check](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d3733691a86e4b0a41044a0e908fefc10c06e75/docs/tally-demo/index.html#L13042-L13046) gives the one-month then three-month prompt only after repeated difficulty.

**Proposal.** Label the first decision “Before this food expires” with the actual date. When it ends, show “Now plan the whole crate”. Keep **5 people · 3 months** and the active month range beside the packing inputs while scrolling, typing, tallying and repacking. Show the current food group’s rate per person per month. Let the child plan a group total and distinguish what is already packed from what remains. In this example the five egg cartons count toward the three-month protein need. Do not multiply every perishable item by three or require the crate’s spare spaces to be filled.

**Verify.** Check short dates through months 1 and 2, different rates, both crates, shared stock, expiry, tallies and valid alternative plans. Test switching crates, keyboard focus, scroll, reload and repacking without double-counting the first load. Repeat on a physical iPad with browser controls visible. Before offering a hint, ask a child who will eat from this crate, which months it covers and why some food lasts less time. Check whether they can recover from packing one month’s supply.

**Change history** — Codex opened TLY-13 and TLY-14. Both designs remain proposals. No game or server files changed.

## 17 December 2026 | Story, power and quantity prompts in the standalone demo

Codex recorded this update against [Build 07 at be720625](https://github.com/christopherfi-dev/galaxy_math_quest/commit/be7206258b5ec12e1839837c64b9a03313e78724) on `codex/tally-build-07`. The client blob is `607fbe5be55271dd2c84c5010a5e93047de24802`. The commit changes the standalone demo and four checks. It leaves the class game, integrated preview and server alone.

**Status for TLY-01, TLY-02, TLY-03 and TLY-11 through TLY-14** — **fixed, awaiting retest**. Local checks on this revision passed as described below. Classroom understanding, device behaviour and story approval remain open. No finding is closed.

### TLY-03 | What the crew knew when they left

The teacher pointed out that a stranded crew cannot promise a return date. In the baseline, read Ada’s note on the screen and again from the bag, inspect the powered duty board, and listen to the opening and Nok before sorting supplies. “Back in 6 days”, “due back today” and a precise trip length made it easy to treat departure, loss of contact and rescue as one planned trip. The teacher also asked why a plant reserve would last two days.

- [Ada’s note](https://github.com/christopherfi-dev/galaxy_math_quest/blob/be7206258b5ec12e1839837c64b9a03313e78724/docs/tally-demo/index.html#L10933) is written before launch. It asks for plant care. Neither the note nor the board predicts a return. The [opening lead](https://github.com/christopherfi-dev/galaxy_math_quest/blob/be7206258b5ec12e1839837c64b9a03313e78724/docs/tally-demo/index.html#L12551) explains that supply ships used the route. Students can look at the traffic record before learning what any pilot felt.
- The crew launched to investigate the original signal. The [shuttle evidence](https://github.com/christopherfi-dev/galaxy_math_quest/blob/be7206258b5ec12e1839837c64b9a03313e78724/docs/tally-demo/index.html#L12606) shows that something subsequently pulled them off course. At [Nourish](https://github.com/christopherfi-dev/galaxy_math_quest/blob/be7206258b5ec12e1839837c64b9a03313e78724/docs/tally-demo/index.html#L13923-L13930), Teo describes the current and Ravi identifies the picture he sent **after landing**. The first sender, the cause and purpose of the pull, and any link between them remain unknown. The station blackout is a separate event.
- [Nok](https://github.com/christopherfi-dev/galaxy_math_quest/blob/be7206258b5ec12e1839837c64b9a03313e78724/docs/tally-demo/index.html#L12930) chooses to carry six months of food as a precaution. The actual time home is told after the flight. Two days describes the greenhouse emergency supply, independent of how long anybody is away.

Story owner and teacher should check both log orders and ask an unaided player why the crew left, what happened later, who sent which message, and what is still unknown. Check for stale dialogue after resuming an older save. Confirm the emergency tank and precautionary packing explanation fit the intended story.

### TLY-02 | Keep reports tied to the evidence

Open the visitors’ back pages, close the book and call Control. The theory is still available. The pilot claim is absent. Reading the Hangar graph first also leaves it absent. Open the pilot’s archive message or hear Nok describe the pilot’s call over cocoa. The [report](https://github.com/christopherfi-dev/galaxy_math_quest/blob/be7206258b5ec12e1839837c64b9a03313e78724/docs/tally-demo/index.html#L13813-L13821) now accepts the claim. Local checks covered the premature submission, the theory, Nok’s conversation state after serialization, and selecting the valid report after the archive. Story and game systems should still check dialogue interrupted by a real app switch and older saves that already contain a premature report.

### TLY-11 | Start the investigation from the power problem

Start fresh. Try the Control Room chart or call **How can I restore the power?** Inspect the **Power Room board**, tap **Call Mission Control** and choose **One light on the board is glowing red.** The [guidance](https://github.com/christopherfi-dev/galaxy_math_quest/blob/be7206258b5ec12e1839837c64b9a03313e78724/docs/tally-demo/index.html#L12615-L12629) points to the board before diagnosis. The red report selects station power and enables readings. Mentioning the needle alone lets the player continue to the light. The visitors’ book and shuttle log are still required for launch.

Touch runs covered starting the readings before either log and after both. A separate seed 1 run went from the radio to the board, needle then red, five readings, chart, heater and lever. With only J4 done, power worked, the book led next and launch stayed locked. Completing Hangar then book kept power on. Player experience should check actual walking, room changes, hints, interruptions and both fault directions on iPad, including earlier saves.

### TLY-12 | Separate reading the fuel level from adding fuel

[Hangar and pump](https://github.com/christopherfi-dev/galaxy_math_quest/blob/be7206258b5ec12e1839837c64b9a03313e78724/docs/tally-demo/index.html#L13183-L13267) now store checked readings and additions separately. Reproduced the photographed backup gauge using seed 67 with the main and reserve already full and an old 10 L note. The game requested a fresh reading. It accepted 10 L inside, rejected 10 L as the top-up, then kept 40 L to add to the 50 L tank. At the pump the capacity, reading and planned addition stayed visible. Invalid entries left the other tanks full. Both complete journeys also filled all three tanks. Maths and device testers should verify actual saves between steps, pump-first play, half-full cases, keypad and single rewards. Ask the child to explain 10 versus 40.

### TLY-13 | Make two days a property of the equipment

At the right plant bed, water today’s patches and carry the cans. The [emergency tank](https://github.com/christopherfi-dev/galaxy_math_quest/blob/be7206258b5ec12e1839837c64b9a03313e78724/docs/tally-demo/index.html#L12977-L13059) shows water dripping down to the plants if the pumps stop. The label gives its capacity in days. The player totals Day 1 and Day 2 before subtracting the water inside. The tank diagram switches from full capacity to the actual starting level.

Seed 1 showed 16 L per day. A one-day answer pointed to Day 2. The game accepted 32 L as capacity, rejected it as a top-up and accepted 20 L added to 12 L. Separate touch checks reopened both stages and accepted 14 L added to 18 L for seed 3, and 9 L added to 27 L for seed 5. Handler checks covered a legacy tank stage. Maths and teacher should still observe one-time growth and completion across a real reload and ask why a full tank covers two days without mentioning a return date.

### TLY-14 | Distinguish food expiry from crate duration

After sorting, open [packing](https://github.com/christopherfi-dev/galaxy_math_quest/blob/be7206258b5ec12e1839837c64b9a03313e78724/docs/tally-demo/index.html#L13083-L13137). Seed 1 starts with five egg cartons usable in the first month. Plan all three months of protein for five people, then account for those five cartons. The checked result was 15 in total, 10 still needed. The first load stayed in the editable crate once. The panel keeps the crew count, crate duration and active months beside the task. Tapping a food shows its rate. Handler checks rejected a one-month answer and resumed a partially planned crate. Both journeys completed packing and tallies. Maths and teacher should check alternative packing plans, switching crates, expiry, keyboard focus, repacking and unaided explanation of both time periods.

### TLY-01 | Check the entire score difference

On seed 1, select Teo in the [crew graph](https://github.com/christopherfi-dev/galaxy_math_quest/blob/be7206258b5ec12e1839837c64b9a03313e78724/docs/tally-demo/index.html#L13844-L13854). Field checks rejected `-4`, `+4`, `4.`, `x4`, blank, 3 and Nok with 4. Teo with 4 completed the job. Game systems should repeat with paste and hardware input on iPad, checking rewards after retries.

### Retest record and limits

Codex matched the tested client blob to the commit above. Chromium 156 on Debian used synthetic saves, intercepted requests, touch emulation and direct room placement. [Journey](https://github.com/christopherfi-dev/galaxy_math_quest/blob/be7206258b5ec12e1839837c64b9a03313e78724/checks/tally07/journey.py) passed seeds 1 and 66 through rescue, return and the Nok game. [Handler checks](https://github.com/christopherfi-dev/galaxy_math_quest/blob/be7206258b5ec12e1839837c64b9a03313e78724/checks/tally07/maths/checkHandlers.js), discovery, data, interaction, audit, independent and route checks passed, including 2,000 generated seeds and 775 routes. The targeted keypad views used 1024 × 660. Packing layout checks also used 1024 × 768, 1180 × 745, 820 × 600 and 1024 × 480. The short views still need scrolling. These checks did not test remote art loading, a school iPad, live accounts, independent navigation or children’s comprehension. TLY-04 through TLY-10 retain their previous status.


## 17 December 2026 | TLY-03 follow-up on the visitors’ book

**Open for story review.** Codex reviewed Build 07 at `be720625` on `codex/tally-build-07`. The teacher asked why arrivals stopped months ago and whether that means anyone knew the route was dangerous before the crew left. The revised opening explains the shared route. It still leaves that timing unexplained. This is a design proposal. No client change or closure in this entry.

**Reproduce.** Use seed 3. Read the [back pages](https://github.com/christopherfi-dev/galaxy_math_quest/blob/be7206258b5ec12e1839837c64b9a03313e78724/docs/tally-demo/index.html#L11010-L11015), tally January through June and make the picture graph. The supply ship lands on 26 March. The counts are 8, 4, 2, 0, 0, 0. Choose April, then use the single March stamp to enter 2 visits in the [archive](https://github.com/christopherfi-dev/galaxy_math_quest/blob/be7206258b5ec12e1839837c64b9a03313e78724/docs/tally-demo/index.html#L20309-L20317). The [message](https://github.com/christopherfi-dev/galaxy_math_quest/blob/be7206258b5ec12e1839837c64b9a03313e78724/docs/tally-demo/index.html#L12581-L12584) is marked due in April and describes a pilot turning back. Compare this with the shuttle leaving six days ago. With the lights on, the old Voltara page adds another account of a tug. A message’s due month does not establish when the pilot experienced the pull, who knew about it or why other ships stopped.

**Evidence.** Ran the [client’s generated records](https://github.com/christopherfi-dev/galaxy_math_quest/blob/be7206258b5ec12e1839837c64b9a03313e78724/docs/tally-demo/index.html#L10730-L10736) in the Node maths harness for seeds 1–2,000. The last entry was always a supply ship. Across these samples the book ended with one empty month 706 times, two 647 times and three 647 times. The displayed dates are calendar months. The shuttle log uses flight days. There is no shared date tying those events together. These checks examined data and text, with no new child or device test.

**Proposed revision.** Give the cadet a reason to consult the book. Mission Control wants to call the pilot who has flown the shuttle’s route most often. Show a recent list of arrivals on that route with named pilots. Tally by pilot and compare the picture graph using one symbol for two arrivals. Let the cadet choose whom to call. The pilot then describes a flight made after the crew left. Compare that account with the shuttle’s fuel and distance to investigate whether the crew also drifted. This changes the final maths question from identifying the first zero to comparing frequencies. It removes the need for a months-long traffic gap or an archive password. The cause and timing of any earlier disturbance, the original sender and any connection to the current remain open.

**Next owners and checks.** Story and maths should review the changed learning goal together. If adopted, generate even counts with one clear leader, vary the correct pilot and keep a zero category if needed. Align the back pages, Nok, the TLY-02 reporting rules, hints, notes and saved progress. Test book first, Hangar first and hearing Nok first. Ask an unaided student why they chose that pilot, when the reported flight took place, what the shuttle data shows and what is still unknown.


## 17 December 2026 | Finding the power board, choosing what to take and calling a pilot

Codex reviewed the illustrated Build 07 demo at [ee9b026b](https://github.com/christopherfi-dev/galaxy_math_quest/commit/ee9b026bd24b75c560fff9b768b32de4a9cbfdd8) and made the changes in [66b1f9cc](https://github.com/christopherfi-dev/galaxy_math_quest/commit/66b1f9cc35653d75028d85d8f3807d8c7b95e65b) on `codex/tally-build-07`. **Fixed, awaiting retest** applies to the specific changes below. All four findings remain open for independent classroom verification. The published demo was unchanged.

### TLY-11 | Start at the control the child sees

Enter the Power Room from the Control Room while following the visitors’ book lead. The teacher reported children finding the two handles and missing the board. The earlier prompt depended on the lead. Students should be able to inspect the fault from either handle.

Try **Keep exploring**, then tap [Check power on the back wall](https://github.com/christopherfi-dev/galaxy_math_quest/blob/66b1f9cc35653d75028d85d8f3807d8c7b95e65b/docs/tally-demo/index.html#L13561-L13570). Alternatively use **Check power board** on entry or from the [crank](https://github.com/christopherfi-dev/galaxy_math_quest/blob/66b1f9cc35653d75028d85d8f3807d8c7b95e65b/docs/tally-demo/index.html#L10931-L10939) or [restart lever](https://github.com/christopherfi-dev/galaxy_math_quest/blob/66b1f9cc35653d75028d85d8f3807d8c7b95e65b/docs/tally-demo/index.html#L12837-L12874). The board shows a falling needle and one flashing light. Select **Call Mission Control** and **One light on the board is glowing red.** In the touch check both handles offered the shortcut. Tapping the wall and reporting red cleared the label and enabled thermometer work before either log. Classroom lead should test each route on an iPad, including leaving and returning, then ask a student to find the five readings without coaching.

### TLY-15 | Let the cadet leave a find where it is

Open the rattling Control Room drawer. Previously a single Take action could appear and some searches put finds straight into the Bag. Students should be able to look, decline and return. The [drawer](https://github.com/christopherfi-dev/galaxy_math_quest/blob/66b1f9cc35653d75028d85d8f3807d8c7b95e65b/docs/tally-demo/index.html#L20652-L20665) now offers individual items and **Leave everything**. A lone ruler gets **Take the ruler** and **Leave it here**. [Optional actions](https://github.com/christopherfi-dev/galaxy_math_quest/blob/66b1f9cc35653d75028d85d8f3807d8c7b95e65b/docs/tally-demo/index.html#L11180-L11197) offer a way back. No collection penalty was added.

In the touch check declining all left the Bag unchanged. After taking the pens and Ada’s card, leaving and reopening recovered the ruler. Repeated with the battery. Game systems should repeat after saving, moving rooms and reloading on iPad, check dropped items and confirm no duplicate items or rewards.

### TLY-03 / TLY-02 | Use the graph to find a witness

The old empty months suggested a timeline the records could not establish. In the [new visitors’ book](https://github.com/christopherfi-dev/galaxy_math_quest/blob/66b1f9cc35653d75028d85d8f3807d8c7b95e65b/docs/tally-demo/index.html#L12631-L12738), tally landings on every page, graph two per stamp, choose the most frequent pilot and confirm their landing count. Seed 1 gave Miro 6, Sela 2, Juno 0, Dex 4. Three stamps meant six landings. Calling Miro revealed sideways drift yesterday, after the crew left. Compare with the Hangar recorder. The signal prompted the trip. The cause of the later pull remains unknown.

Completed books retain completion. A partial monthly tally is archived and the pilot tally starts fresh. Story and maths reviewers should try both investigation orders and Nok first, check that the pilot report needs a source, and ask a child why that pilot matters and what the timing proves. Check both save types and reward continuity.

### Test coverage

Codex ran seven automated suites, including 2,000 generated pilot lists and 775 routes. [Scripted journeys](https://github.com/christopherfi-dev/galaxy_math_quest/blob/66b1f9cc35653d75028d85d8f3807d8c7b95e65b/checks/tally07/journey.py) passed seeds 1 and 66 through the rescue and Nok game. Local Chromium 156 used synthetic saves, intercepted requests and direct room placement. The 1024 × 660 touch checks used selected room art. Real school devices, live account persistence and unaided navigation remain unverified.
