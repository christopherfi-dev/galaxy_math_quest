# Breakfast with Bea · Nine Gemini returns

21 December 2026 · [Original ZIP](kis-dining-hall-assets.zip) · [Private guest export](KIS-Painted.html) · [First view](tests/1024-v2.jpg) · [Earlier room](../2026-12-21-breakfast/tests/1024-entry.jpg) · [Source brief and Mac kit](../2026-12-21-breakfast/README.md)

**Recommendation.** Keep all eight designs. Use [Booth.jpg](tests/1024-v2.jpg) for this trial and retain [Booth-v1.jpg](tests/1024-v1.jpg) for comparison. No replacement painting is needed. The second room painting, the original JPEGs and the earlier guest are unchanged. This review opens directly in the Dining Hall, with a separate guest save. The normal opening, public games and classroom remain unchanged.

## What a child can see

| Artwork | Decision at game size |
| --- | --- |
| Bea-front | Keep her as the identity reference for future poses. The silver curls, smile, teal scarf and apron make her distinct against Earth. She looks like someone a child might ask about the cups. Her lower half is hidden by the counter, so the current scene can use the front pose alone. |
| Counter | Keep the painted lip and pale finish. The returned counter is deeper than requested. Let it support the cups at its real proportions. The wrapped cup and Kit’s island picture are temporary flat graphics and now stand out. |
| Fridge-closed, Fridge-open, Jar | Both states have the same measured bounding box, 746 × 1818 at (458, 349). The [jar on the middle shelf](tests/1024-fridge.jpg) sits above the helmet. Its red lid helps. The fridge stays still and the milk and fruit remain when [only the jar leaves](tests/1024-taken.jpg). The child can refuse and return. Keep the whole fridge tappable. |
| Mug | The same cup carries four crew marks and a fifth choice for the player. [The fish version](tests/1024-fish.jpg) reads well on a tablet. These are large mugs next to Bea, but moving them closer or shrinking them would make the crew marks harder to distinguish. Check independent touches before deciding on size. |
| Booth, Booth-v1 | Both are wider than the sketch, with the seats facing each other across the screen. The continuous base on Booth.jpg feels planted. The finer legs on the alternate merge into the floor when small. Keep the clear path through the centre. |
| Toast | A plate draws attention to an empty booth. The bite is hard to see on a [phone](tests/390-toast.jpg). Keep the [optional look under the table](tests/1024-toast.jpg) and the short description. Children can discover a clue without needing to see the missing bite. |

**First issue to resolve.** Lou still wears two boots while the story and footprints say one is missing. Use the same Lou with one sock visible at breakfast, then restore the second boot on the existing story transition. Preserve the [cast and timing](../../connected/FIRST_DAY.md). This problem predates the returned art. Neither outfit nor dialogue was changed here.

**Check before asking for more pictures.** Watch a child explore without naming the fridge, cups or booth. Which object gets the first tap? Can they open the fridge, decline the jar and find it again? Can they pick out one mug without accidentally choosing its neighbour? Does the clue make sense alongside Lou? Treat the toast as optional. Try both tablet orientations on hardware. This is a Conductor review with scripted checks. No independent playtest or pupil visit took place in this pass. The earlier movement and visual findings remain open.

## Evidence and recovery

- [Measurements](tests/measure.txt) cover all nine JPEGs in the [Drive ZIP](https://drive.google.com/file/d/1k4JJyGMmY1HRvmNluq962b7JITSsgxDy/view). The builder checks the source digest. Magenta is keyed at display time. The code fits each sprite once using its visible aspect ratio. A second SVG fit had narrowed Bea and lifted the booth. Contact shadows, the cup marks and the jar are separate game layers.
- [Tablet](tests/tablet.log) and [phone](tests/phone.log) were Chromium touch simulations at 1024 × 768 and 390 × 844. They cover both rear corners, both low passage taps, the front exit, scripted return trips, the toast clue, both choices for mustard, a mug choice, a crew mug, Kit’s photo, Bea, reload and [zoom](tests/1024-zoom.jpg). See the [phone fridge](tests/390-fridge.jpg) and [saved return](tests/1024-return.jpg). The [alternate](tests/compare.log) was compared visually at tablet size. Real iOS load time and readability remain unverified. The 30.9 MB guest embeds both booths for review.
- [Preview checks](tests/preview.log) compare staged bytes, all nine gallery selections at both sizes and the link into the game. [Hashes](files.sha256) identify the source, playable study and comparison page.

From this directory with Python 3, Pillow, NumPy, Playwright and Chromium available, run the following. The builder uses the neighbouring [breakfast export](../2026-12-21-breakfast/Breakfast.html). Only the last two commands depend on the private preview root, served locally on port 3000. Use a private staging directory in place of the example path when recovering elsewhere.

```sh
python3 -B measure.py
python3 -B build.py
sha256sum -c files.sha256
python3 -B proof.py --compare
python3 -B proof.py 1024
python3 -B proof.py 390
python3 -B stage.py /workspace/route/play
python3 -B check_preview.py
```

Use `/kis-painted-fit/` for the comparison and `/kis-painted/` for the game. Add `?booth=v1` for the alternate with the same guest progress. Both use `kis-painted-story-01` and `gmq-rehearsal-kis-painted-01-`. Leave the earlier guest, opening and normal station saves separate.
