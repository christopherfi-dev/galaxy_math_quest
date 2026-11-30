# The cadet in the painting: light, shadow, fronts, and one cadet in every direction

**Date:** 30 November 2026. **From:** the painted rooms thread. **For:** the main thread, then Marc.
Everything is **[Proposal]** unless it says [Source].

**Marc asked** [Source: Marc, 30 November]: "Do we need to shade the astronaut when it goes in darker areas? Make sure it fits in the image, not just on top of it."

---

## 0. The short version

- **Built, on the test page for both worlds.** The game lights the cadet from the scene, gives it a matching shadow and a thin soft outline, and draws painted rocks and benches over it when it walks behind them.
- **The cadet is now Stardust's CV1** in all four views, with its US flags covered by a station badge.
- **CW1's drawn steps do not match CV1,** so the side views use the cut-out legs until a walk sheet is made from CV1 (one picture, box A).
- **The checks pass**, and so does a new light check: never darker than the minimum on any floor of any room.

## 1. How the cadet is lit

- **Brightness comes from the picture's own white point,** its brightest paint (the 98th brightest of every 100 pixels). A white suit brighter than anything else in the painting is what makes it "sit on top".
  - **Measured white points:** the Cave Mouth by day 233; Tick Lane in the evening 194; the Dark Cave 186; Tally Station lit 191, and in the dark 151.
- **Nudged by the floor under the feet,** compared with the room's floor: a pool of lamplight or a shadow, at most ±15%.
- **The colour of the light:** half the floor's colour and half the room's, mixed in gently (30%). It is cool blue on Tally Station, warm in the afternoon and in the cave, and dusky in the evening.
- **Never darker than 0.62** of full brightness, so a child finds the cadet at once.
  - **In a Stardust room in the dark (A1):** never darker than 0.8, and the A1 glow round the cadet stays.
- **Measured on the test page:**

| Place | Brightness |
|---|---|
| Cave Mouth, day | 1.01 (slightly warm) |
| Tick Lane, evening | 0.88 |
| Dark Cave | 0.85 |
| Tally Station, lit | 0.86 (cool) |
| Tally Station, dark (A1) | 0.80 (the minimum) |

- **The contact shadow** takes the floor's own colour, darker. It is stronger where the floor is bright.
- **A thin soft outline,** about 1 px in the suit's dark brown, matches Gemini's drawn edges.
- **Eased as the cadet walks,** so it never flickers.
- **The robot, the things on the floor, Marc's KX8 trees and rocks, and the creatures** are lit the same way, each from the floor at its base.
- **How:** one small SVG colour matrix per cut-out, changed only when the light changes. **Cost** (Chromium, CPU slowed 4×, not an iPad): work per frame while walking went from about 0.8 to 0.9 ms; frames stayed at 60 a second.

**Pictures:**
- `proposals/pictures_chronosia_painted_2026-11-29/cadet_light_before_after.webp`: before on the left, after on the right, for Tally Station dark and lit, the Cave Mouth, the cadet behind the flat rock, Tick Lane in the evening, and the Dark Cave.
- `cadet_light_before_after_zoom.webp`: the cadets close up.
- `cadet_light_*_ipad_upright.webp` and `*_phone_sideways.webp`: the other two sizes.

## 2. Painted things in front of the cadet

- **A "front" is the painted object again,** clipped to its outline and drawn over the cadet when the cadet stands behind it.
- **Built:** the Cave Mouth's flat rock and the rocks on the left, and Tower Square's two benches. KX8 pieces and the creatures already stand in front or behind by their base.
- **Check:** behind the flat rock, the rock is drawn over the cadet (rock at depth 730, cadet at 640).
- **Each painted screen needs its own fronts drawn** (about 5 minutes a screen). That belongs with each walk map.

## 3. Stardust's cadets (CV1 to CV6, full size)

**Measured:** each cadet's four views have the feet on one line (within 0.5%), and heights within 1% to 5%.
- **CV2's side views are 5% taller than its front,** so the cut now scales a cadet's four views together: the tallest view is 440, and the body keeps its size when it turns.

**The flags:**
- **CV1 and CV3:** the US flags in the front, back and left views are now covered by **a station badge:** an orange rounded square with the suit's dark outline and a white star. It is drawn at 4× and shrunk, so its edges are smooth. `checks/rooms_cv_badges.py`.
- **How the boxes are found:** they were measured by eye on a 10-px grid. Automatic finding is not reliable: the helmet glass and CV4's and CV6's blue suit parts look like a flag's blue.
- **It is clean in code.**
- **Not done yet:** CV2's and CV6's grey patches need their boxes measured the same way (about 10 minutes).

**CV5's blond right view:**
- **A recolour is not clean.** The blond and the skin share a hue, so the brown blotched the face.
- **The fix, built:** CV5's right view is its left view mirrored. Its suit has nothing one-sided, so the mirror is safe. **No redo needed.**

**CV7, CV8 and the R05/R13 redos** came at 512 × 288. They wait for Marc's full-size downloads.

## 4. One cadet in every direction

- **The test page's cadet is now CV1** in all four views. `?cadet=old` shows the first test cadet.
- **CW1 (the walk test) was drawn from the old test cadet:** blue-grey gloves and boots, a bigger backpack, a different aerial. CV1 has orange gloves and boots. Played together, the cadet would change colour every time it turned side-on.
- **So, with CV1:** the side views walk with the cut-out legs, which look the same as its standing views. CW1's drawn steps are still on the switch to compare.
- **The fix is one picture:** box A of `GMQ_Painted_Rooms_Cadet_Alive_v1_2026-11-30.md` (section 9), with CV1 attached. Then `rooms_walkcycle_measure.py` and `rooms_cw_frames.py`, and drawn steps become the default again.

## 5. Tests

- `node checks/rooms_test.js`: **ALL PASSED**.
- `node checks/rooms_alive_test.js`: **ALL PASSED**. New checks:
  - the cadet is CV1 from all four sides;
  - the light is never below 0.62 over 1546 floor points on Chronosia (0.73 to 1.04) and 693 on Tally Station (0.62 to 0.88);
  - the rock is in front when the cadet is behind it;
  - the switch turns the light off.
- `node checks/rooms_dress_test.js`: **ALL PASSED**. It no longer compares screens with no pieces, so the Dark Cave and Tick Lane are not called "the same set".
- **Not done:** an iPad. SVG colour filters on HTML are supported in Safari, but their cost there is not measured. If they are slow, the fallback is CSS `brightness()` plus `sepia()`: cheaper, and only a little less exact.

## 6. Marc's calls

1. **The badge** (an orange rounded square with a white star), in place of the flags. *My pick: yes;* or he can choose another plain mark.
2. **Make CV1's walk sheet (box A, one picture).** *My pick: yes,* now that CV1 is the test cadet.
3. **How strong the light is.** *My pick: as it is,* with a minimum of 0.62. Turn the mix up for more colour, or the minimum down for darker rooms.

## 7. Each leg on its own (30 November, later)

**Marc** [Source]: "The walking still looks weird. It's like both legs moving at the same time, like someone doing a dolphin swim while walking. We need individual legs bent at the knee or something."

**What was wrong:**
- In the side views, both legs were one piece. They bent sideways together while the whole body leaned: the dolphin kick.
- In the front and back views, the legs lifted in turn, but the whole body rocked from side to side.
- In the front view the cut also took the gloves with the legs, so the hands moved with the feet.

**Built (CV1, the cut-out):**
- **Every view's legs are now a hip joint holding a thigh, and a knee joint holding a shin.**
- **Front and back:** a left leg and a right leg. The swinging leg lifts, and its shin shortens as the knee bends towards you. The other leg stands straight, and never both lift at once. The body shifts very slightly onto the standing leg, with no rocking. The gloves stay with the body.
- **Side:** the two legs swing in opposite phase from the hip (14°). Each knee bends (up to 30°) only while its leg swings forward, so the foot lifts. No lean, no wave.
- **The bob is smaller:** 1.4% of the cadet's height, once a step.
- **Check:** `rooms_alive_test.js` checks that the legs move in opposite phase, that each knee bends in turn, that the side-view body never leans, and that from the front never both legs lift. ALL PASSED. `rooms_test` and `rooms_dress_test` also pass.
- **Strip:** `proposals/pictures_chronosia_painted_2026-11-29/cadet_legs_before_after.webp`, eight moments each way, before and after, in all four directions.

**Said plainly: the side view cannot be split cleanly.** In the one side drawing, both legs are drawn together. So the far leg is a copy of the same drawing, darker and behind the body. At full swing a doubled boot shows. The swing is kept modest to limit it. It reads as two legs walking, but not as cleanly as a drawing.

**The real fix for the side views is Marc's CW1-R** (box A with CV1 attached). When it comes:
1. `python3 -I checks/rooms_walkcycle_measure.py CW1-R.webp`
2. `python3 -I checks/rooms_cw_frames.py CW1-R.webp cv1_walk`
3. In `docs/rooms/index.html`, give the CV1 cadet `walk: ['cv1_walk_1', ..., 'cv1_walk_4']` and `drawnSteps: true`.

Then the side views play the four drawn frames, with left as a mirror, as with CW1. The front and back keep the new cut-out legs.
