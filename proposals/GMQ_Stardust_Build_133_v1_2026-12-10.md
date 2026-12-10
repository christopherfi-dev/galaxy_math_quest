# Version 133: Tally Station on a phone

Built by the Stardust builder on 10 December, for the main thread (session `session_0175gYCWnqmhimTPLRgn4xeh`).
- Branch: `claude/stardust-build-2026-11-30`. Merged first: `claude/laughing-meitner-hyofwx` (129).
- Not touched: Tamber (130), the KIS Station's examples (131), Chronosia, and `docs/`.

These were the two faults known after 128.

## 1. The number pad hid the child's buttons on a phone

**Measured on 129, every Tally screen with a number box, at three sizes:**
- On both iPad sizes, nothing was hidden. On an iPad the pad lies beside or under the desk.
- On a phone (390×844), something was hidden on every screen. The pad was 168×314 px and floated beside the answer box. It hid:
  - the task's own button ("Set the timer", "Tell the Chief", "Write it down", "Water the beds");
  - "Step back", "Show me" and "Stop";
  - the second and third boxes (J12);
  - the question itself.
- **Why:** the pad kept clear only of the answer box and a button with the id `try`. Tally's buttons have other ids.

**Now, on a phone only (480 px wide or less, no iPad desk):**
- **The full pad is a strip along the bottom** of the screen: two rows of six keys, 144 px tall where it was 314.
  - On a screen with its own buttons (Tally's jobs), the pad's own "Check" key is gone, not just made invisible.
  - "Next box" stays when there are two or more boxes.
- **The page moves up just enough** that the answer box and every button of the task sit above the strip. The page goes back when the pad leaves.
  - The box itself never leaves the top of the screen.
  - The page gets room at its foot while the pad shows.
- **The strip can still be moved.** [Source: Marc, 17 November: "floating, they can move around".]
  - Dragging its bar turns it into the small floating pad, under the child's finger.
  - The place is remembered on that phone, as before. After that the pad floats where the child put it.
- **iPads are unchanged.** The pad is shared code, so the whole game's phone pad changes, not only Tally's. This is why the wider test set was run (below).

## 2. J3's charts were small on a phone

**Measured on 129, at 390×844:**
- J3's two charts were 298×130 px each, with labels 6.8 px high.
- The bike chart (J3's example, done together) was the same, at 6.6 px.

**Now, on a phone:**
- The two charts stand one above the other, each the full width (298×283 px). Labels are 14.9 px.
- Each day sits right above the same day in the other chart, so "read both charts together, one day at a time" still works.
- The picture scrolls down to the second chart. Its top edge shows under the first chart, so the child can see there is more.
- iPad sideways and upright: unchanged (17.0 px and 17.5 px, measured before and after).

## Found, not changed: other small pictures on a phone [Proposal]

Measured at 390×844 (the smallest label, in px):

| Picture | Smallest label |
|---|---|
| J12, the fuel gauges | 6.8 ("EMPTY") |
| J14, the plants | 7.1 |
| Handbook ch. 2 | 8.5 |
| J5, the power board | 9.0 |
| J4, a thermometer | 9.2 |
| J4 wall chart, J15 scoreboard | 10.6 |

J8's two small charts are 4.3 px, but a tap opens each one big (14.9 px), so that is by design.

These charts are drawn for a wide page. Two ways to fix them:
- **(a)** the scrolling picture the phone already uses for J10, J11 and J13 (`tjwiden`: the chart is drawn 720 px wide and the picture scrolls);
- **(b)** a phone drawing of each chart, with bigger words.

(a) is quick, but the child must scroll sideways to see a whole gauge. (b) is better to read, and is a job for each chart. Marc's students use iPads, where all of these are 12 px or more. Not built: the main thread's choice.

## Checks

- **New `checks/tally_phone_test.js`.** At 1180×745, 820×1180 and 390×844 (touch):
  - every Tally screen with a number box (15 screens, every box on each): the pad opens, nothing the child needs is under it, and the task's buttons and boxes are on the screen;
  - J3 and the bike chart: two charts, every label at least 12 px.
  - PASS. On 129 the same test fails 21 times, all on the phone.
- **`checks/number_pad_test.js`** (the pad everywhere, three sizes): PASS. It found that the full-width strip could not be dragged sideways. Fixed: dragged, it becomes the floating pad.
- **The wider set:** every play test in `checks/` that loads the game, in three lanes. The list of what passed is in `checks/RUN_ALL.md` (version 133).

## Pictures

`proposals/pictures_stardust_133_2026-12-10/`, at iPad sideways, iPad upright and a phone:
1. J3;
2. J3 scrolled down (phone);
3. J10;
4. J10 with the pad;
5. J12;
6. J12 with the pad;
7. the pad after a drag (phone).

Seen at all three sizes.

## Where I stopped (10 December; the main thread said to stop, Marc's tokens for the week)

**Done and pushed:**
- both fixes (the phone pad strip; J3's charts stacked on a phone);
- `tally_phone_test.js` (PASS; it fails 21 times on 129);
- `number_pad_test.js` (PASS);
- the pictures, this note, the HANDOFF line and the RUN_ALL entry.

**The wider run** (132 play tests that load the game, three lanes):
- 130 pass. This counts story_sample: it passes 376 checks, after its check was fixed to read the version as a number.
- 2 fail:
  - `battle_live_test.js`: "a classmate's turn says so, with their name, and shows the clock bar";
  - `chronosia_painted_test.js`: a TimeoutError at line 180.
- Neither test touches the number pad or J3's charts. I was running both on the untouched 129 work branch (29d743e) to see if they failed there too. **That comparison did not finish.**

**Left for the next thread:**
1. Run those two tests on 129 and on this branch.
   - If they fail on 129 too, they are not 133's faults.
   - If they pass on 129, find what 133 changed for them. The only shared changes are the pad's CSS and `padShow`/`padPlace`/`padHide`.
2. Then send "133 ready" to the main thread.
3. The small phone charts listed above (J12, J14, ch. 2, J5, J4) wait for the main thread's choice, (a) or (b).

**Later, the same day: the comparison finished.** Each test was run alone, on 129 (29d743e) and on 133 (87d476a):
- `battle_live_test.js`: PASS on both. The earlier failure was a one-off, in a run with three lanes going at once.
- `chronosia_painted_test.js`: PASS on 129, FAIL on 133. It is a TimeoutError at line 180: after closing and opening the game at 1180×745, it waits 20 s for `CPAINT.api`.
  - 133 changes only the pad (its CSS, and `padShow`/`padPlace`/`padHide`/`padStrip`) and J3's phone layout. Neither should touch Chronosia's loading.
  - It may be flaky, but this is not proven. **Next:** run it 3 times on each; if 133 keeps failing, look at what the pad change does at page load.

**Paused again (10 December, about 12:10 UTC; the main thread asked).** Work restarted from b6e3a5d. I started 2 more runs of `chronosia_painted_test.js` on 133 to see if the failure repeats, and stopped them when the pause came; no result. **Still to do:** repeat that (and battle_live); explain or fix chronosia_painted; merge `origin/claude/laughing-meitner-hyofwx` (it holds 131, 132, 134, 135); re-run the tests touched plus chronosia_painted; send "ready" with the head.

## Finished (10 December, evening; the main thread said "go")

- **Merged** `origin/claude/laughing-meitner-hyofwx` (9722126: 129.3, 131, 132, 134, 135, 135.2).
  - Four files had a conflict: the game, `story_sample_test.js`, `RUN_ALL.md` and the HANDOFF.
  - **The game:** only the label line. It keeps the work branch's "Sketch version 135", so the label never goes back; the main thread relabels when it merges.
  - **story_sample:** the main thread had made the same version fix; theirs is kept.
  - **The notes:** both sides kept.
- **`chronosia_painted_test.js` is not 133's fault.** Each run was alone:
  - on the work branch without 133 (9722126): failed once, passed once;
  - on 133 merged (27703e1): passed twice.
  - Every failure is a timeout at the same step, line 180: the page is closed and the game opened again in the same storage, then `t.place` waits.
  - It is a flaky step in that test. It belongs to the painted Chronosia builder.
- **`battle_live_test.js`:** passes (on 129, on 133, and on 133 merged). Its one failure was in a run with three lanes at once.
- **PASS on the merged file:** tally_phone, number_pad, battle_live, tally_help, tally_bagpick, tally_end, tally_wrong, tally_test, story_sample (487 checks), tally_jobs (three sizes).

## Decided (10 December, evening)

**The other small charts on a phone: (a), the scrolling picture, for now.** The main thread decided, on Marc's delegation. Reason: Marc's class plays on iPads, where every label is 12 px or more, and a phone drawing of each chart is real work for a device the class does not use. If Marc wants phones, (b) then. 133 was merged into the work branch as d660969.
