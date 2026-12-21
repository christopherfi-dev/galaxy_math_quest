# Repeat these checks

These scripts only play the game. They change no game file. Paths assume the scripts sit beside a folder for screenshots, with the published page saved as `kis-dev.html` on a local server at port 8800.

Page judged: kis-dev as published at Pages 4312f81 (SHA-256 begins `56e37a14`).

**Silent reward (KIS-05)**

1. Finish two Shield jobs. Or load `before_grid.json`, a synthetic save with two done and the grid at its last step: `python3 seed.py before_grid.json <port>`.
2. Tap the mission words in the panel (961,702 at 1180 × 820). The Mission panel opens.
3. Tap an empty bit of the room. The panel closes. `MENU.open` is still `"mission"`.
4. Finish the Energy Grid (dial to 1) and go back to Shield Bay.
5. Wait. No card, no message, and the panel says 2 of 3. The save already holds the part and the unseen card.
6. Reload. The message and card appear.

Cause: `announceAward` in `connected/award-room.js` and `cardsSoon` in the shared client both wait while a menu is open. The card check gives up after 900 tries, about six minutes. Skip steps 2 and 3 and the reward appears at once.

**Doorways (KIS-07):** `doormap.py` taps across both Dining Hall doors. At y = 320, the left door worked from x = 155 to 215 and failed from 75 to 135. The right door worked from 975 to 1055 and failed at 1075 and 1095. Taps at y = 220 failed on both.

`player.js` runs one simulated touch player. `act.py` and `go.py` send it taps. `st.py` watches the reward state.
