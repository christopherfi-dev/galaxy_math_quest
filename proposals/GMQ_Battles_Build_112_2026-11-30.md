# Version 112: live battles, the practice deck from the start, ship names, earning battles

**For:** the main thread, the server day-1 thread, and Marc.
**From:** the battles builder, 30 November 2026 (UTC; the night before Marc's class).
**Branch:** `claude/battles-build-2026-11-30`. **Not on the class link.** Only the main thread pushes it there, on Marc's word.

---

## 1. What a child does tomorrow, on Marc's server

1. Log in (class code, first name, 4-digit number). The button says "Logging you in…" while it waits.
2. A new cadet sees the story, then the ship report. They tap **"Pick a name for my ship"** and choose one of three names (or "Show me three more").
3. The game says where to battle: **"To battle a classmate, go to the Launch Bay and tap the training screen. Or type: battle."**
4. The Launch Bay is **open from the start** now. The training screen offers **"The practice deck"** (against the computer) and **"Battle a classmate"**.
5. "Battle a classmate" opens the **battle room**. Classmates in the room fill the picture, as "Cadet Mia" with the ship name under it.
   - Tap a classmate, then **Invite**. They see "Cadet Nova invites you to a practice battle." with **Yes** and **No thanks**.
   - A yes opens the battle on both iPads. Both fly the practice deck: the same 20 cards.
   - Each child has 1 minute to choose. A child who leaves: the computer flies their ship.
6. Every new cadet has **3 battles**. A live battle uses one from each child.

## 2. What was built (one commit each)

| Step | What | Commit |
|---|---|---|
| 1 | 112 assembled: the shapes-sorting job merged; the battle piece with live mode and lasting upgrades; card list v1.1 | e02100c |
| 2 | The practice deck from the start; the Launch Bay door open from the start | e26ccfd |
| 3 | The battle room at the Launch Bay; live battles through the server | 63fead2 |
| 4 | The ship-name picker | 6e7f0ca |
| 5 | The earning rule (the server's count); quest ends marked | 17c54f7 |
| 6 | "Logging you in…" | db9de84 |
| 7 | Fixes after the full run, the server day-1 thread's finds and the main thread's review (sections 3 and 7) | 645cda7 and the final commit |

Not done: the menu bar (Marc's decision 2), left for later as the handoff said.

## 3. Faults found and fixed

- **Typed ship names were cut to 12 letters** before the server saw them. "Sparkling Satellite" became "Sparkling Sa". The server refused it as off the list, and the game said "The paint will not stick. Pick a kind name." Most children would have met this on day 1.
- **A name a classmate took** a moment ago said "The paint will not dry. Try again in a moment." Now it offers three other names and says why.
- **"Your Commander said yes"** appeared when a name was painted. Nobody approves names now; the line is gone.
- **A new cadet could not reach the Launch Bay.** Its door needed the Navigation part (3 station tasks). On the server every child is a new cadet.
- **Found by the two-iPad test:** after a child left a live battle, the server keeps the battle open up to a minute. Reopening the room pulled the child straight back into it. Now a battle this iPad left or finished never reopens by itself.
- **Leaving the room with an invite still open** could start a battle with nobody in the seat. Leaving now takes the invite back.
- **Found by the server day-1 thread:** a new cadet who tapped **Skip** on the story never saw the ship-name picker, and nothing reached the server until later. Now Skip saves at once and opens the picker.
- **Nothing told a child where to battle.** Now, after the name (once a session, only with the server): "To battle a classmate, go to the Launch Bay and tap the training screen. Or type: battle." Typed "battle" walks there and lights the screen.
- **Found by the full run:** my edits had split two lines that the server thread's wiring patch looks for, so its tests stopped. They are whole again.
- **Found by the server day-1 thread, in the test zip:** after the Desk brought back an older copy for a cadet with no ship name, the picker opened over "Your Commander changed your game." and closed it unread. Now the picker, the battle line and the live-battle panel wait until the reading card is read.
- **Found by `server_wiring_test.js`:** when the teacher has the server give names ("names: auto"), the picker could stay open over a ship that already had its name, and a won card could not pop up behind it. A name from the server now closes the picker.

## 4. Picks for Marc (each is a Proposal; my pick first)

1. **The way to the battle room on day 1.** Pick: the Launch Bay door is open from the start; the launch console still needs every part. Other way: a second training screen in a room open from the start, with the door kept locked.
2. **Practice credits no longer buy battles** (the server thread's pick; it is already in Marc's list). The game must match the server, so 112 follows the rule. Credits still buy cards. If Marc says no, the server and the game change together.
3. **Which entries end a quest** (each earns 1 battle, once):
   - Voltara shines (the Voltara mission)
   - Galactic Trade: supplies for Voltara (the market's end; a new log line)
   - Chronosia: Timekeeper Cadet (every job on Chronosia; a new log line)
   - Xylophora: the colony
   - Stardust: cleared for launch
   - Lengthar: the Chaos Guardian
   - Not quests (they count as jobs): each Chronosia problem, the time portal case, Project Second Home, the small worlds.
4. **"Start again" keeps the battles used but clears the learning log.** So a child who restarts may have fewer battles left. Pick: leave it (Start again is the teacher's tool).
5. **The battle's first screen says "Nothing is won or lost: it is practice."** In a live battle one of the child's battles is used. The battle thread owns those words; pick: "No cards are won or lost: it is practice."
6. **The room says "1 minute to choose"**, which is the server's default (60 seconds). If Marc changes `live_seconds`, the words should change too.

## 5. What could prove this wrong

- **School wifi.** An iPad that misses polls for 20 seconds counts as away, and the computer plays for it. Try two iPads on the school wifi before the class does.
- **An iPad's own browser.** Every test here runs in Chromium. The class uses Chrome on iPads, which is Apple's WebKit underneath.
- **A full class.** With 13 classmates in the room, the tiles are big enough on an iPad (about 16 px letters), but small on a phone.
- **A classmate who left** shows as "in a battle" to others for up to a minute (the server's rule).

## 6. Tests

See `checks/RUN_ALL.md`, the lines for version 112. New: `practice_from_start_test.js`, `live_room_test.js`, `ship_picker_test.js`, `battle_count_wired_test.js`, `login_wait_test.js`. The full run's result is in section 7.

## 7. The full run

- **176 tests and checks** ran on the game at step 6, in three runners side by side (about 95 minutes). **170 passed.**
- The six others:
  - `server_wiring_test.js` and `server_wiring_cross_site_test.js`: my fault (section 3). Fixed; both pass.
  - `battle_cards_page_test.js` (the battle thread's page): passes when run alone. The runners clashed.
  - `chronosia_t4_check.py`, `music_wire.py`, `music_wire_test.js`: my runner called them the wrong way. Run as their notes say, they pass.
- **After the fixes,** 19 tests ran again and pass, including the new `battle_way_test.js` (it fails on the game before the fixes). The list is in `checks/RUN_ALL.md`.
- **Two iPads against the real PHP server:** `live_room_test.js` (three iPads, a whole live battle) and `battle_count_wired_test.js` (the iPad's count equals the Desk's).
- **Looked at:** every new screen at 1180×745, 820×1180 and 390×844 (the room, the invite, the picker, Skip to the picker, Logging you in…, Battles left).
- **Not run:** WebKit, which is what Chrome on an iPad uses. No test here runs there.
- **Shortcut I took:** after the very last fix (a server name closes the picker), I re-ran the 9 tests that touch names, log-in and the room, not all 19.

