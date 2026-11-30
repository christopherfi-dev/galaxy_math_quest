# The cadet, alive

**Date:** 30 November 2026. **From:** the painted rooms thread. **For:** the main thread, then Marc.
Everything is **[Proposal]** unless it says [Source].

**Marc asked** [Source: Marc, 29 November, late]: "We're gonna have to make it so it looks like he's walking? Right now it looks just like a game piece. We're gonna have to make the cadet more alive."

---

## 0. The short version

- **Built now, with no new pictures:** the game cuts the one cadet picture into a body and two legs, and moves them. While walking, the legs step, the body waddles or leans, the cadet bobs once a step, and dust puffs at each footstep outdoors. While standing, the cadet breathes and now and then looks to one side and back. It is on the test page for Tally Station and Chronosia.
- **Reduce Motion, or the "Cadet" switch, gives the plain glide** of before.
- **It costs almost nothing** (section 4), takes no taps, and the cadet still stops exactly where it should.
- **A real walk needs drawn steps.** Section 3 has one Gemini picture to try: one cadet walking right in four steps. A script is ready to measure whether Gemini's four steps line up well enough to play.

## 1. What the child sees

| When | What moves | How much |
|---|---|---|
| Walking, seen from the front or back | each leg lifts in turn; the body waddles from side to side | a leg lifts 3.5% of the cadet's height; the waddle is 2° |
| Walking, seen from the side | the legs swing from the hip; the body leans into the walk | the swing is 11°; the lean is 2.5° |
| Every step | one bob up and down; the shadow stays on the ground and shrinks a little as the cadet rises | the bob is 2.5% of the cadet's height, so it matches near and far |
| Every step, on dusty ground | a small puff of dust at the foot, fading in about half a second | at most four puffs at once; none indoors or on the cobbles |
| Standing | breathing: a very slow rise and fall | 0.6%, one breath in about 3½ seconds |
| Standing, every 7 to 13 seconds | a look to one side, then back | about one second; the saved way the cadet faces does not change |

- **One step is about 0.4 of the cadet's height,** so the legs keep time with the distance walked. A cadet far away takes small steps, and a near one big steps. The feet do not slide.
- **The right view for the way it walks:** this was already so (front, back, left and right views). Left and right are separate pictures today. A mirror would also work for this suit; see section 3.
- **Pictures:** `proposals/pictures_chronosia_painted_2026-11-29/cadet_alive_*.webp`. The strips show eight moments of one walk, enlarged three times.

**Honest limit:** this is one still picture moved in parts. From the side, both legs swing together, so it reads as a stride, not as two legs passing each other. From the front and back it reads well. It is far better than a sliding game piece, but a real walk needs the steps drawn (section 3).

## 2. The rules it keeps (checked by `checks/rooms_alive_test.js`)

- **The cadet still stops exactly where it is sent** (to the unit), on Chronosia and on Tally Station.
- **Nothing it does takes a tap.** A tap on the cadet standing in front of the burrow reaches the burrow (checked).
- **No way out is covered:** the movement stays inside the cadet's own picture. Only the dust puffs reach past its feet, and they take no taps.
- **Standing still means still legs:** only the breathing moves.
- **Reduce Motion:** the plain glide, no dust, no breathing, no looking around (checked with the iPad setting).
- **The switch "Cadet: alive / plain"** on the test page gives the old look to compare.

## 3. The test with one Gemini picture

**The question:** can Gemini draw the same cadet in four steps that line up, so the game can play them in place, about eight a second, like a flip book? If one frame is a little taller, or its feet are higher, the cadet jumps.

**The box** (attach the cadet's side view from the four views Gemini made: `cadet_right` on the test page, or one of CV1 to CV8 when they come). Save as `CW1.png`.
```
In the same drawing style as the attached picture, on a plain, flat, bright magenta background, draw the same child space cadet from the attached picture walking to the RIGHT, seen exactly from the side, four times in a row, as the four steps of one walk: first, the left foot forward with its heel down; second, the left foot flat under the body and the right knee lifted; third, the right foot forward with its heel down; fourth, the right foot flat under the body and the left knee lifted. The arms swing the opposite way to the legs. Exactly the same child, suit, helmet and size in all four, with the feet on the same line, spread out and not touching. No shadows on the background. No text, letters or numbers.
```
*Check by eye:* four frames, the same child, all facing right, the legs different in each.

**How I measure it:** `python3 -I checks/rooms_walkcycle_measure.py CW1.png`. It cuts out the four frames by the magenta and checks:
- **the heights** (within 3%);
- **the feet line** (within 1.5% of the height);
- **the helmet:** the same size, and at the same height above the feet (within 3%), so the head does not grow or jump;
- **the colours** of the top half (within 12 levels);
- **the legs really differ** from frame to frame.

It writes the four frames lined up on their feet, and a strip. **The script is tested:** on a made-up sheet from the test page's own cadet, it passes a good sheet and catches one frame lifted by 5% (`--selftest`).

**If Gemini's frames pass,** the cost of a real walk for every cadet:

| What | Pictures for one cadet | For eight cadets |
|---|---|---|
| Walking right (4 steps) | 1 | 8 |
| Walking left | 0 if mirrored; 1 if not | 0 or 8 |
| Walking towards you (4 steps) | 1 | 8 |
| Walking away (4 steps) | 1 | 8 |
| **All** | **3 (or 4)** | **24 (or 32)**, about 50 to 65 minutes in Gemini |

- **Left as a mirror of right:** safe for this suit. It has no writing, and its badges are on both arms. It is not safe for anything one-sided, like a name patch, or hair parted on one side that shows through the helmet. *My pick:* mirror, and check each cadet's right view for one-sided details.
- **Diagonal walking** uses the nearest of the four, as today.
- **The game keeps today's movement too:** with drawn steps, the bob and the dust stay, and the cut-out legs stop.
- **Stardust's cadets (CV1 to CV8, four views each)** will drop straight into today's movement, with no new work. The cut lines (the body above 66% of the height, the legs below 58%) suit any cadet standing straight in that suit. I will check each one when it comes.

**If they do not pass** (frames that drift, as Gemini's views sometimes do): section 1 stays the answer. Try once more with the first frame attached. If it fails twice, stop.

## 4. Cost

Measured on a computer with its processor slowed four times (a rough stand-in for an old iPad, **not an iPad**). The page's own work while walking: alive, median 0.2 ms a frame (slowest 5%: 1.2 ms); plain, 0.1 ms (1.1 ms). Frames stayed at 60 a second. The legs and puffs move by `transform` only. The three parts are the same picture, loaded once.

## 5. What could prove this wrong

- **On a real iPad, the cut at the hip could show a thin line** when a leg lifts. I see none in Chromium. Check it on Marc's iPad.
- **Children may find the looking-around distracting** while reading the desk. If so, slow it to every 20 seconds, or only before anything has been tapped.
- **A cadet with a different shape** (a long coat in another world) would need its own cut lines. The suit in GMQ is always the same, so this holds for now.

## 6. Marc's calls (each with my pick)

1. **Keep the cut-out walk as it is?** *My pick: yes;* it is on for everyone, and off with Reduce Motion.
2. **Try the one Gemini picture (CW1)?** *My pick: yes,* once, 2 minutes. I measure it the same day.
3. **If it passes, 24 pictures for eight cadets?** *My pick: only after Marc has seen one cadet walk.* Make one cadet's three, then decide.

## 7. Tests

- `node checks/rooms_alive_test.js`: **ALL PASSED** (both worlds: legs, stopping exactly, still when standing, the look without a change of facing, dust on dusty ground only, no taps taken, a tap reaching the burrow behind, the switch, Reduce Motion, no errors, pictures at three sizes, the cost).
- `python3 -I checks/rooms_walkcycle_measure.py --selftest`: **PASS**.
- `node checks/rooms_test.js` and `node checks/rooms_dress_test.js`: see the report to the main thread.
- **Not done:** looking at it on a real iPad; a screen recording (the strips stand in for one).

---

## 8. CW1 came back: it passes (30 November)

**Marc ran the box** [Source: the main thread, commit adfc2c6]. The picture is `proposals/pictures_chronosia_painted_2026-11-29/CW1.webp`.
- **Gemini used hot pink (254, 2, 120), not magenta.** The measure tool now takes the key colour from the picture's corners, whatever its hue. So does the KX8 cut (`checks/rooms_kx8_cut.py`).
- **Measured** (`python3 -I checks/rooms_walkcycle_measure.py CW1.webp`): PASS.
  - **4 frames.**
  - **Heights:** 1011 to 1026 px (1.5% apart).
  - **Feet line:** within 13 px (1.3%).
  - **Helmet:** 378 to 379 px wide, and 802 to 814 px above the feet.
  - **Colours:** the same (0.7 levels apart).
  - **Legs:** they differ 0.72 to 1.09 from frame to frame.
  - Strip: `CW1_measured_strip.webp`.
- **One thing the measure missed, found by eye:** lined up by their outer box, the bodies shifted sideways by up to 22 px between frames, because the legs reach out differently. `checks/rooms_cw_frames.py` now lines the frames up by the helmet instead. It writes `docs/rooms/img/cadet_walk_1..4` (250 × 440, about 30 KB each as WebP).

**On the test page now** (both worlds):
- **Walking left or right:** the drawn steps play, four frames for two steps, with no new picture to load mid-walk. Walking left is the same four frames mirrored.
- **Standing side-on:** frame 2 (feet together), breathing.
- **Front and back:** still the cut-out legs.
- **The switch has three states:** drawn steps / cut-out legs / plain.
- **Reduce Motion:** one still picture.
- **The check** (`checks/rooms_alive_test.js`, ALL PASSED three runs in a row) sees all four frames while walking right, and the mirror while walking left. It still sees the cut-out legs in the second state.
- **Strip:** `cadet_drawn_steps_strip.webp` (walking right, walking left, walking towards you).

**A mismatch to know about:** CW1's cadet has an aerial on the helmet, and the test page's front and back views do not. So the helmet changes when the cadet turns. This goes away when all of one cadet's pictures come from that cadet's own four-view sheet (below).

## 9. The full set: cost and boxes

**One cadet first** (the one Marc picks from CV1 to CV8). Attach that cadet's four-view sheet (`CVn`) to every box, so the suit, helmet and hair match the standing views.

| Picture | What | Box |
|---|---|---|
| CWn-R | walking right, 4 steps (left = mirror) | box A |
| CWn-F | walking towards you, 4 steps | box B |
| CWn-B | walking away, 4 steps | box C |

**Box A** (attach `CVn`; save as `CWn-R.png`):
```
In the same drawing style as the attached picture, on a plain, flat, bright magenta background, draw the same child space cadet from the attached picture walking to the RIGHT, seen exactly from the side, four times in a row, as the four steps of one walk: first, the left foot forward with its heel down; second, the left foot flat under the body and the right knee lifted; third, the right foot forward with its heel down; fourth, the right foot flat under the body and the left knee lifted. The arms swing the opposite way to the legs. Exactly the same child, suit, helmet and size in all four, with the feet on the same line, spread out and not touching. No shadows on the background. No text, letters or numbers.
```
**Box B** (attach `CVn`; save as `CWn-F.png`):
```
In the same drawing style as the attached picture, on a plain, flat, bright magenta background, draw the same child space cadet from the attached picture walking straight TOWARDS the viewer, seen exactly from the front, four times in a row, as the four steps of one walk: first, the left foot forward and lower in the picture; second, both feet side by side, the right knee lifted a little; third, the right foot forward and lower in the picture; fourth, both feet side by side, the left knee lifted a little. The arms swing the opposite way to the legs. Exactly the same child, suit, helmet and size in all four, with the feet on the same line, spread out and not touching. No shadows on the background. No text, letters or numbers.
```
**Box C** (attach `CVn`; save as `CWn-B.png`):
```
In the same drawing style as the attached picture, on a plain, flat, bright magenta background, draw the same child space cadet from the attached picture walking straight AWAY from the viewer, seen exactly from behind, four times in a row, as the four steps of one walk: first, the left foot back and lower in the picture; second, both feet side by side, the right heel lifted; third, the right foot back and lower in the picture; fourth, both feet side by side, the left heel lifted. The arms swing the opposite way to the legs. The helmet's stripes show from behind. Exactly the same child, suit, helmet and size in all four, with the feet on the same line, spread out and not touching. No shadows on the background. No text, letters or numbers.
```
*If Gemini uses hot pink or another flat colour, that is fine: the tools sample it from the corners.*

**The cost:**

| | One cadet | All eight |
|---|---|---|
| Pictures in Gemini | 3 | 24 (left is a mirror of right) |
| Time | about 6 minutes | about 50 minutes, one cadet at a time |
| My checks | `rooms_walkcycle_measure.py` on each, then `rooms_cw_frames.py` | the same, about 1 minute each |
| Files in the game | 12 frames, about 360 KB | 96 frames, but each child's iPad loads only its own cadet's 12 |

**What could still fail:**
- **The front and back walks are harder for Gemini than the side.** The feet move up and down the picture, not across it, so "the same feet line" means something different. My measure allows that: it checks the lowest pixel and the helmet height.
  - If box B or C fails twice, keep the cut-out legs for the front and back views; they read well there.
  - The side view is where the cut-out looked worst, and that one now passes.
- **The mirror:** it is safe for this suit. Check each cadet's side view for anything one-sided, such as a name patch or a side parting showing through the glass.

**Picks:**
- Make one cadet's three first, and play it here.
- Then the other seven.
- Box A alone is worth making for all eight even if B and C fail: 8 pictures.
