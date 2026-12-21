# KIS-01–03 · independent informed Audit · 21 December 2026

Flight A SHA-256 acb4dfdc7f932679139ee5c6bf49b3af37e19f02afd2c9ba438f01b7f7abb1f0 on b0c2c61 plus working edits. Synthetic Chromium at 1024 × 768, touch, reduced motion, no network. No pupil, real iPad, production save or class test.

- After Skip and Later, ask Jo why she taps, knock on the hull and visit Jo. At zero marks she says “Ready when you are.” Mission says rebuild. See knock.log and revisit.py. In meetJo that greeting takes precedence over even a chosen Shield. Solving grid before Shuttle 3 can still get the question about keeping a shield running during a repair.
- Source review. Earth taps twice after the radio job. Jo’s “Earth answered!” response explains the custom but never sets knowsKnock. The cadet cannot tap back at the hull until they repeat “Why two taps?” Also, the repaired robot follows you. “Look at the wall above the robot” is unreliable in Shield Bay.
- Source review. The orange ship is distinct from the remote repair in the pad text. Skip still reaches the three-per-part and five-parts-to-fly wording. Sal’s hill or water returns via the jar and a revised note can get a different answer. One sample does not establish safety. The green dots in the jar are distinct from the water itself, so “I wonder if the water is green there too” might become “Will we find the same dots there?” after tilting. Keep the pre-tilt branch neutral.
- Source review. The saved choice is sufficient to carry the part even after Later, and the dock requires a deliberate Add. Return to Rae after interruption now bypasses the saved reveal, losing the HP/AP comparison and name. showCoach already supports a reserved part without another roll. Keep its atBay option.

Run python revisit.py /path/to/guest.html and python choice.py /path/to/guest.html from this directory. The latter seeds three earlier marks in Shield Bay, suppresses their automatic starter popups and uses the real Coach Rae action and selection. Keep this separate from an unprompted visit and a real job completion.

## High priority · loss in a second tab

choice.log records an ordinary same-tab return to a reserved Nova, followed by a destructive write in a second tab of the same guest and browser context. Both started with all three Shield marks. The first tab used Lucky Draw. Its reload preserved the Nova and gave the correct directions, but Rae only repeated the directions. When the older second tab approached Rae, the browser’s stored reservation became empty and the original equipment choice was offered again. Standard in the second tab replaced Nova on the first tab’s next reload. No part was installed in this sequence. Three missing starter entries were restored on the initial seeded recovery. The original choice is random, so compare the draw method as well as the tier.

Systems should protect against stale writes for both story and pilot. Retest with two tabs on the same origin, one paused at Rae before the other draws. Then repeat with a completed repair from the first tab and movement in the second. Distinct builds with distinct local keys are separate saves. This test does not address signed-in devices.
