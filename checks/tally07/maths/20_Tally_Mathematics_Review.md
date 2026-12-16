# Tally Station · What does a successful answer prove?

16 December 2026 · The Lost Signal

**Read the Build 06 retest at the end for current results.** The baseline below records the earlier failures so a later builder can reproduce them. The updated candidate corrects the five-dial bypass and other issues described here.

## Historical baseline · Build 04

The highest priority in Build 04 was the power board. Its controls can approve a plan that breaks the two-room rule. The flight log, packing task and water tank raise a different issue. The answers are mathematically valid, but success alone cannot show a child used every intended variable.

This review records the starting point for the next build. It covers the local candidate with Git file hash `9d206131c8dbbccbf3c4f2dabc508472a1baf189`. Line numbers refer to that file only. Changes to narration, the Galley welcome gift and quest guidance belong to the separate story pass.

## Four priorities for the next test

### 1. Make the power board enforce its own rule

**Reproduced · J5 · lines 12535–12549.** In seed 1, room loads start at 80, 40, 90, 60 and 70. The launch needs 110 units. Tap the 10-unit height on every bar. Each snaps to 30. The board accepts all five lowered rooms and awards completion for 190 units. A legitimate solution lowers only the 80 and 90 bars to 30, freeing 110.

The below-line correction runs before the limit on adjusted rooms. Check the two-room limit first. Validate the final bar heights and the number of changed rooms both on submission and when resuming a saved plan. Allow a child to restore a changed room. Say “We can turn down two rooms at a time.” All five controls work.

**Retest.** Trying a third room below the line, on the line or above it must leave it unchanged. A previously saved invalid plan should reopen for repair. Ask for the amount actually saved. In 544 of 2,000 cases the maximum saving exceeds the launch requirement.

### 2. Make the flight decision depend on both graphs

**Tested · J3 · lines 10648–10654 and 12394–12401.** The shortest distance picks the correct day in all 2,000 cases. The third day from the end also works every time. The pull day always shows 60 litres. The current question asks only for a day.

Use two plausible short-distance days, one with low fuel use and one with high fuel use. Vary the high fuel amount and the number of later reports. Let the child flag the day and send its two readings. The strongest check uses paired logs. Keep all distances fixed and switch the fuel readings so the best answer changes. Try the reverse as well. Align the final flight recorder with the same data.

### 3. Preserve the valid packing strategy and check expiry directly

**Tested · J7 and J9 · lines 12608–12674 and 12809–12864.** The finite shelf prevents unlimited canned food. A sensible plan still works in 2,000 of 2,000 trips without using the numerical expiry months. Reserve the long-life food for Crate 2, use the remaining long-life stock up to the Crate 1 requirement, then fill each gap with fresh food. The generator guarantees the minimum fresh quantity is usable in time.

For seed 1, five people need 15 protein cartons per crate. Reserve 15 of the 25 tuna cartons for Crate 2. The other 10 go in Crate 1 with five egg cartons. That works and should earn credit. It does not establish that the player checked when the eggs expire.

**Proposed action.** Nok has loaded eight cartons of eggs. Can the crew use all eight in time? Let the player remove what will spoil. Hold the stock and demand fixed in two trials. At five cartons per month, three should come out if the label says month 1. None need come out if it says month 2. This isolates what the date changes and leaves the final packing plan open.

### 4. Keep useful work during a retry

**Reproduced · J4 and J6.** The third hint at the dish encourages one colour per play. The only restart control clears all four tallies. Offer “Replay with my marks” and “Clear my tally” separately. Avoid counting the same colour twice by letting the child choose which row to check.

At the warmth chart, no notes and five empty bars currently prompt an assertion that five bars disagree with the notes. Correctly set bars can pass with no recorded readings. If recording is required, ask for the missing rooms first. If direct chart entry is intentional, allow accurate bars and use feedback that distinguishes missing notes, inaccurate observations and differences between the chart and the notes.

## Job-by-job review

**Generated** means a check on the game’s own data for seeds 1 through 2,000. **Handler** means an isolated JavaScript interaction with stand-in screen controls. **Read** means the finding follows from inspection. A generated check does not by itself test the controls.

| Job | Evidence | What to preserve or check next |
|---|---|---|
| J1 · Handbook | Read | Five optional chapters. Chapters 1 and 5 check three consecutive correct answers. Chapters 3 and 4 both use the same bar addition or subtraction questions. Add a two-room savings check before treating a chapter 4 stamp as evidence of two-step reasoning. |
| J2 · Visitors | Generated, read | All six page counts matched the data and supported whole stamps at two visits per stamp. The archive sorts three answers so the middle choice always wins. Request a numerical count or vary the position and distractors. Keep the independent visit tally. |
| J3 · Shuttle | Generated | Both single-cue shortcuts above work every time. Include a comparison where the fuel reading changes which day matters. |
| J4 · Warmth | Generated, handler | Exactly one room lies outside its safe range. Support all safe final temperatures. Distinguish the original gap from the chosen adjustment in the record. |
| J5 · Power | Generated, handler | Each set has exactly one pair able to supply the required power. The control bypass defeats that good design. |
| J6 · Dish | Generated, handler | Signal order matches each generated tally and every total can be represented in twos. Keep slower playback and repair the replay conflict. |
| J7 · Sorting | Generated, read | All four groups have two items. Item identity alone separates the two date bins across every case. Treat this as classification practice. A numerical date comparison needs a case where a familiar item has a different label. |
| J8 · Galley | Generated, read | One largest decrease among shared categories in every case. Keep the distinction between foods appearing once and twice. The charts support a decrease. Preference would require another clue. |
| J9 · Crates | Generated | Shelf counts, three-month needs and safe storage combine in the plan. The stock-first solution above means the expiry skill needs separate evidence. |
| J10 · Timer | Generated, handler | The plotted interval matches elapsed hours, with answers from 9 to 16. In seed 66 the handler accepts “-9” as 9. Validate the whole entry as a nonnegative integer before converting it. |
| J11 · Seedlings | Generated, read | Every plot includes a seedling exactly at the threshold, and all heights lie on half-centimetre ticks. Preserve the feedback for counting only strictly taller seedlings. |
| J12 · Tanks | Generated, handler | All three required amounts are positive whole litres. Correct amounts work without recording readings. Keep mental calculation possible, but avoid treating a correct pump setting as proof of a written gauge reading. |
| J13 · Radio | Generated, read | The generated points are distinct within each map and lie within the grid. The child places two final points. The optional ten-point star is guided practice. Check a fresh point outside a predictable outline to assess coordinate transfer. |
| J14 · Water | Generated, read | Daily demand, full cans and the two-day reserve all balance. The tank always starts one patch short of one day. Adding one patch to the daily total therefore always works. Vary the starting volume independently while keeping the rest fixed. |
| J15 · Scoreboard | Generated, read | Nok and Teo never tie. The difference matches the star key in every case. Preserve the question asking “by how many?” because naming the winner alone does not use the key. |
| Ravi’s recording | Generated, read | Every shuffled strip gives the same eight counts, including zero six-beep bursts. This suits a fixed story picture. A repeat of this exact answer gives limited evidence of transfer. |
| Launch report | Read | The same explanation is always the second answer. It can serve as a recap. A comparison of specific flight readings would provide stronger evidence of interpretation. |

## Help and teacher interpretation

The “Show me” examples cover J2 through J13 and J15. The game promotes the offer after two misses. J14 and Ravi’s recording use their own feedback. Worked examples can help children make progress. Record whether the player used one before drawing conclusions about independent work. The J9 battery example illustrates rates and expiry at a crate boundary. It does not cover a carton expiring partway through an open crate.

A first successful repair in seed 1 moved the greenhouse from 22° to 25° inside its 24–28° band. The result said “Greenhouse, 2 degrees, in 2 tries”. Two is the minimum gap. The child actually moved the dial three degrees. The successful dial turn also increments the attempts counter before the lever adds one more. A clearer record would say “22° was 2° below the safe range. Raised 3° to 25°. No unsuccessful adjustments.”

## Verification boundary

The tests used the Build 04 game script in a local Node process. They exercised generated numbers and selected interaction handlers. They did not run a complete touch journey, evaluate the card battle engine, assess all later edits, establish formal standards alignment or measure student understanding. A successful generated solution shows that a strategy works. It cannot establish that any student used it.

## Independent retest · Build 06 candidate

**Result.** The revised candidate (Git file hash `845440d875ec78f9d098c3423e4879d3ca9324bf`) passed 52 targeted interaction checks in a simulated game screen. A second run examined seeds 1 through 2,000. These checks cover the nine changes below, including selected saved states. They do not establish that students will use the intended strategy.

| Job | What changed and what I verified |
|---|---|
| J2 · Archive | The player enters a visit count. The stamp count receives corrective feedback. A signed entry fails and the correct visit total unlocks the pilot’s message. |
| J3 · Flight | Each flight had two days tied for the highest burn and two tied for the shortest trip. Only one day met both conditions. The child has to give both readings. An unfinished entry returned on reopening. Old completed games kept their prior data. The day before the first drift remains a clue. |
| J4 · Warmth | Missing notes and a mismatched note blocked a correct chart. In the original greenhouse example the revised record distinguishes a 2° gap, a 3° adjustment and zero incorrect adjustments. |
| J5 · Power | The third dial stayed unchanged below, at and above the safe line. Invalid five-room saves reset for repair. A legal saved plan resumed at the final question. Every sampled load supported a valid pair and rejected a third reduction. |
| J6 · Signals | Replaying kept two existing marks, clearing removed them and an unfinished recording could not pass. This did not measure real-time playback speed. |
| J7 · Sorting | Dropping a selected pack on a pack already in a bin put both items in that bin. Tapping without a selection removed only the tapped pack. Both sorting rounds passed. |
| J9 · Food | A new packing game requires an expiry decision. Correct cartons appeared in Crate 1. The trial stock stayed at 25 while the correct amount varied between 5, 10 and 20 with the date and rate. An older game already in the packing stage kept its work. |
| J10 · Timer | The same nine-hour case rejected “-9”, “+9”, “9.”, “b9” and blank, then accepted 9. |
| J14 · Water | All 25 combinations of patch count, daily rate and can size in the sample appeared with five different tank fills. The old one-patch shortcut passed 400 of 2,000 cases. Both current and older in-progress tank volumes survived reopening. |

**Remaining questions.** The optional Handbook check for two-room savings, the launch recap and replay of the same recording still merit separate review if they are to measure transfer. Check the revised controls on the intended devices. A successful run through the screens cannot tell us whether a student could explain the decision.
