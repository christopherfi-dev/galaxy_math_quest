# KIS-01–03 · independent retest · 21 December 2026

Flight C, SHA-256 b58df36cb0380656b59198771a90024ba204107fe0548aea33a514f486760cd9. Informed scripted review of the guest at 3d1dc99 plus candidate changes. Chromium with touch, reduced motion and a 1024 × 768 viewport. Isolated local save slot, offline document. No live account, physical iPad or pupil.

**Regression at a fresh dock**. Cadet 1 → Skip → Later. Opening the same route in a second tab without playing it paused the first tab. Repeated twice. Other than the timestamp, only the host’s empty tally.jobs object appeared. Open latest save worked and did not put the other tab into a pause loop. See dock.log and tally.log.

**Previous stale draw loss did not recur.** Supplied a water question, a name and three old marks, then suppressed the automatic starter popups. Both tabs reached the same coach choice. Here only the timestamp changed on loading the second tab and neither paused. Tab A drew Nova. The second tab paused over the old open choice. A stale Standard click, a change to hill and a pilot write could not change either saved record. Open latest save restored Nova, the water question and the same three job cards. Both returning via Later in A and approaching Rae again in B showed Nova, 50 HP, 10 AP, the ship name, dock instructions and no installation action. See compare.log.

**Story by itself**. Setting the opening question through its normal callback changed only the story record. It paused the other tab. That tab could not replace water with hill and saw water on resuming. See dock.log.

**Jo**. A seeded Earth taps reply let the cadet ask Jo, learn the custom, knock on the hull and hear “Come back safe, Cadet.” With synthetic progress added in grid-first order Jo remembered the relevant tasks, referral, reserved result and installation. See jo.log.

Run python -B followed by the relevant script name and path to the guest HTML. The scripts log what the guest did. Fresh-dock pausing is an observation, so check that line even when the script exits successfully. Ordered same-browser checks do not settle simultaneous writes, unavailable storage or multiple signed-in devices.
