# Handoff: friendly battles (own ships, own cards), from 30 November 2026

**For:** a new battles builder. **From:** the main thread (session `session_0175gYCUrZTcMigDxvEriusR`). Report to it with `send_message`.

## 0. The job, in Marc's words (30 November)

"After they have their own ship with their own battles, they can battle each other. I don't mean the challenge battles where they could win the other person's cards, but just the fun battles with each other. And for that, yes, they should have their upgrades in their ship with their own cards. That's the fun part: battling their own friends with their own ships for fun."

So three kinds of live battle:
1. **Practice** (built, live in 112): both children fly the practice deck with five Standard parts. For children with no ship of their own yet.
2. **Friendly** (this job): each child flies **their own ship** (their own parts, **their own lasting upgrades**) with **their own cards**. Nothing is won or lost.
3. **Challenge** (cards at stake): not this job.

## 1. Read first

- `CLAUDE.md`; `HANDOFF_Main_Thread_2026-11-29.md` §4b-2 and §9.
- `proposals/GMQ_Card_Battle_Wiring_v1_2026-11-26.md`: §12 (the hidden deck), §13 (the practice deck), §14 (lasting upgrades), §15 (the live battle).
- `proposals/GMQ_Server_Names_Battles_v1_2026-11-29.md` and `proposals/GMQ_Battles_Build_112_2026-11-30.md`.
- Tests to copy from: `checks/battle_live_server_test.js`, `checks/live_room_test.js`, `checks/battle_live_engine_test.js`.
- The battle piece: `docs/battle/own.html`, between the GMQ BATTLE markers. Its live mode today plays only the practice deck.

## 2. What to build

- **The battle piece:** live mode with each side's own deck, parts and upgrades. Both iPads must stay exact mirrors (the same seed and the same moves give the same battle). Each child's deck stays hidden from the other, as in §12.
- **The server:** `battle_start` sends each side's ship and deck (from the saved games it already holds), and checks them, so a child cannot claim cards they don't own. Keep the card-list version check.
- **The game:** in the battle room, offer "Practice battle" and "Friendly battle", each with one plain sentence about what it is. Friendly only when both children have their own ship (all 15 station tasks done) [Proposal]. A friendly battle uses one battle from the same count [Proposal, as decision 1 of 29 November].
- **Rule:** nothing is won or lost in a friendly battle. Say so on its first screen.

## 3. Your branch and the game file

- Work on your own branch, from `origin/claude/trusting-edison-vl78nc`.
- The Stardust builder (`session_0175gYCWnyxqqYBiFJF6o86W`) is changing the game file too, on its branch. Keep your game-file changes small and inside clearly marked blocks, and tell the main thread exactly which lines change, so the two can be merged.
- **Never push `docs/index.html` or `docs/next/index.html`.**

## 4. Done means

- 3,000 mirrored friendly battles with random own decks, ships and upgrades: every move identical on both sides.
- An end-to-end test through the real PHP server, with two made-up cadets who each own a different deck and different upgrades.
- Pictures at the three sizes.
- Every test you ran is listed, and the shortcuts are named.
- Not tested on an iPad: say so.
- Report the open points for Marc with your picks.
