# Handoff: the battles builder, night of 29 to 30 November 2026

**For:** a new game builder thread. **From:** the main thread (session `session_0175gYCUrZTcMigDxvEriusR`). Report to it with `send_message` (the claude-code-remote tool), session id above.

## 0. Why tonight

Marc, 29 November, evening: "Can I get my students onto the server tomorrow? To battle? How do I do?" and "Work on this tonight."
- The server side of live battles is built and tested (server 0.4.0). **The game side is not:** there is no battle room in the game yet.
- Your job: a game version, **112**, in which Marc's class of 14 can log in on his server, play, and **battle each other live**. Also bring in everything already decided for 112.
- A separate new thread (the server thread) prepares Marc's morning install steps and the test folder zip. It waits for your final commit.

## 1. Read first (search the big files; do not read them whole)

1. `CLAUDE.md` (every line).
2. `HANDOFF_Main_Thread_2026-11-29.md`, sections 4a, 4b, 4b-2, 4c, 9 and 10.
3. `proposals/GMQ_Server_Names_Battles_v1_2026-11-29.md`: names, the earning rule, live battles (the server's API).
4. `proposals/GMQ_Card_Battle_Wiring_v1_2026-11-26.md`, section 15: how the game opens the battle piece in live mode.
5. `checks/battle_live_server_test.js`: two pages battling through the real PHP server. This is the best example for your wiring. PHP 8.3 is installed here.
6. `proposals/GMQ_Waiting_On_Marc_2026-11-29.md`, items 1 to 5 (Marc's decisions on battles, names, the practice deck and earning).

## 2. Your branch

Start from `origin/claude/ecstatic-pasteur-01xvb2` (version 111, fully tested; it has `<meta charset="utf-8">`, which fixes the garbled ⌫ Marc saw). Merge `origin/claude/trusting-edison-vl78nc`. Work and push on your own branch. **Never push `docs/index.html` or `docs/next/index.html`** (the class link): only the main thread does that, on Marc's word.

## 3. The work, in this order (one commit each, each tested)

1. **Assemble 112** exactly as `HANDOFF_Main_Thread_2026-11-29.md` section 4b says:
   - Merge `claude/standards-build-2026-11-29` (job 5, the shapes job; review its pictures first).
   - Copy the GMQ BATTLE block from `docs/battle/own.html` (commit aa17012 or later; it holds live mode), and drop `upgrades: 'card'`.
   - Bring the card list in line (`cards_sync_check.js --write`, then the GMQ CARDS block).
   - Set the label `Sketch version 112`.
   - Run the 4b test list.
2. **The practice deck playable from the start** (builder queue job 1; Marc's decision 4). First-day children have not finished the 15 station tasks, and live battles start with the practice deck (decision 1). Without this, nobody can battle tomorrow.
3. **The live battle room at the Launch Bay** (job 7; decision 1):
   - The list of classmates, "Cadet Mia (Swift Comet)", Invite, Yes / No thanks, and battles left.
   - Open the piece with `opts.live`. Post `live` every second; `host.send` → `live_move`, `host.leave` → `live_leave`, `host.over` → `live_end`.
   - 1 minute to choose. A child who leaves: the computer flies their ship. One battle is used from each child's count.
   - The picture shows the task: the room fills the picture area. The desk holds only words, boxes and buttons.
   - The game's piece and the server's cards must carry the same card-list version (wiring note): check it.
4. **The ship-name picker** (job 5; decision 3):
   - "Pick a name for your ship.", three big buttons, "Show me three more", at the first log-in and from the menu.
   - **First, find what happens today** when a child on server 0.4.0 types a ship name that is not on the list. Today's game says "The paint will not stick. Pick a kind name.", which is wrong for a kind name, and would hit every child on day 1.
   - Check that the longest names fit one button.
5. **The earning rule** (job 4; decision 5): copy `engines/gmq-world/server/battle-count.js` as it is; mark each quest's end log entry `quest: true`; show battles left.
6. If time allows: "Logging you in…" (job 6). Leave the menu bar (decision 2) for later.

## 4. Before you say it is done

- Run everything in section 4b, plus `battle_live_engine_test.js`, `battle_live_test.js`, `battle_live_server_test.js`, `server_live_test.js` and `server_battle_count_check.js`. Then run the full set (section 4c).
- Play it as two children, in two pages, against the real PHP server:
  - invite, decline, accept;
  - battle to the end;
  - one child leaves mid-battle;
  - one reloads mid-battle;
  - a child with 0 battles left;
  - wrong taps.
- Look at every new screen as pictures at 1180 × 745, 820 × 1180 and a phone. Check every word against the picture.
- Say which tests ran, which did not, and any shortcut. Write the version line in `HANDOFF_2026-11-20.md` section 1 and the new tests in `checks/RUN_ALL.md` (lines added at the end).

## 5. Timing and reports

- Bangkok is UTC+7. Marc's class meets in the morning.
- Send the main thread a short report after each commit.
- Send a full status by **21:00 UTC at the latest**, done or not, so Marc can be told what is ready by his morning.
- If live battles cannot be made safe in time, say so plainly. Then finish steps 1, 2 and 4, so the class can still play on the server and battle the computer.

## 6. Never

- Never put Marc's server address, his class code or the real-life task codes into the repository (it is public).
- Never open student data.
- Never decide something that is Marc's call: list it for the main thread, with your pick.
