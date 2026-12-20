# Can you hear the headset signal?

**KIS-03 · Fitting Room comparison · 20 December 2026.** [Open the test cradle](index.html) · [World’s proposed loop](../WORLD.md) · [Maths alternatives](../MATHS.md) · [Earlier pump study](../../power/README.md)

This is a standalone HTML practice simulator. Open the downloaded file in a browser or serve this folder locally. No external assets, cloud account, microphone, crew response, score, part or link to the station save. The headset and cradle are temporary SVG drawings.

The cadet predicts the next two charge readings. A correct pair powers the headset. **Check the radio** starts from that exact charge. Each simulated sound check draws the same number of units. A second correct pair plays a short test signal. The three bars and caption show the low, low, high pattern even with audio off. Replay is free. One sound check contains the whole signal. The units are fictional and the exercise has no real timer.

Use the keypad or number keys. Tap a box to change it. **Leave** pauses the test. This browser remembers the pack, entries, selected box, previous responses and whether Help was opened for each stage. **Continue** restores the work. **New headset** cycles through six examples and replaces the previous local attempt history. Use a fresh browser profile for a new observer. If browser storage is blocked, keep the page open.

## What would count as evidence?

Watch the first prediction before Help. Ask “Show me one jump.” Notice whether the child points, counts by ones, uses the same step twice or copies a reading. A correction after “Try a smaller jump” is useful, but could come from guessing. The read button speaks visible words and numbers. Help suggests comparing the first pair. Record adult help separately. Try a new headset without coaching. Count time spent finding the cradle separately from time spent on the numbers.

**Teacher examples.** The first pack goes from 13 to 18 to 23. A prediction of 28 then 34 keeps the first box and asks for a smaller jump in the second. Try leaving with just 3 in the second box. The correct charge ends at 33. The radio shows 33, 30, 27 and finishes at 24, 21. The second pack starts at 26, rises by 2 to 34 and drops by 5 to 14. Compare this with [Jo’s radio idea](../MATHS.md). A child could continue this pattern without reading a clock.

## Reproduce

With Python, Playwright and Chromium installed, run `python3 -B check.py /tmp/headset-review` from this directory. The check serves the single file by request interception, enumerates the predicted pairs, samples touch layouts, and tests an error, help, interruption, reload, replay and a fresh headset. Omitting the output path writes the [review pictures](evidence/). Inspect [the small phone](evidence/320-open.png), [feedback](evidence/390-retry.png), [tablet test](evidence/768-sound.png) and [result](evidence/390-ready.png).

Chromium simulation cannot establish real speaker output, speech quality, finger comfort, discovery in a proposed room or pupil understanding. The room, timing and curriculum decisions remain open.
