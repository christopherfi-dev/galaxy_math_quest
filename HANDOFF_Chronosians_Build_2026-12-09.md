# HANDOFF: Chronosia's people in the game (version 129, for the preview)

**Date:** 9 December 2026. **From:** the main thread (`session_0175gYCWiETTR8dvt8EJ3WSL`). **To:** the painted Chronosia builder. **Branch:** `claude/chronosia-painted-2026-12-08`; first merge `claude/charming-darwin-bm6rjs`.
**Version:** 129 (127 is Tamber and 128 is the Stardust builder, both building now).

## 1. What Marc decided

- **A's story with C's body** (`proposals/GMQ_Chronosians_Concepts_v1_2026-12-09.md`, "Decided"): quick folk and slow folk, one species with a tail ending in a heavy round weight. The best part is a quick parent and a slow parent in one family.
- **The story's one change:** "they could meet, but arranging to meet was hard." The Great Clock gave the valleys one shared time (opening the bakery, starting the runners together). Since the quake, each valley keeps its own time, and shared plans fall apart: two people arrive for the same thing at different moments.
- **B's frozen shadow, in the setting:** a sundial in Tick Lane whose shadow is stuck at 5:04 and moves again when the clock is mended.
- **The family test sheet is "good enough for now"** (Marc). Everyone is drawn as that species.

## 2. The pictures (all here)

- `proposals/pictures_chronosians_2026-12-09/` (README: who is on each sheet, the views in each row, what the main thread checked by code, and the faults).
- P1 to P11: two people a sheet (P5: the family, four groups). People: front, back, side facing right, talking. Children and runners: front pose, side, two running steps. Use the side view flipped for facing left.
- L1: Tick Lane built for both speeds. L2: its evening copy. Both line up exactly with KN2 (no shift or scale), so the walk map should still fit.
- **Three sheets are being redrawn by Marc** (P1b, P2b, P5b: the Keeper's, Sara's and Tim's clothes, and the baby). Build with P1, P2 and P5 now; when the new sheets come (same layout), the main thread sends them and you swap the images in.
- The test sheet (for reference): `proposals/pictures_chronosians_test_2026-12-09/`.

## 3. The job

1. **Cut every figure out by code** (the magenta is even: 254, 1, 252), clean edges with no pink fringe, 600 px tall like the old `kq*` images, webp and png. Keep a script in `checks/` so a new sheet can be cut the same way.
2. **Replace the old people** (`kq1_*` to `kq4_*`): the Keeper, the Watcher, Sara, Tim, Alex (and the robot dog), Zara, the climber, the baker, the family, the four children and the eight runners. Sizes against each other: a quick grown-up about two-thirds as tall as a slow one.
3. **They move:**
   - they turn to face the cadet (front, side, back), and take the talking pose while they talk;
   - when the day turns, the runners run home, the quick ones far ahead of the slow ones (two running steps, quick folk faster);
   - the children run out to play;
   - a little life while they stand (a slow sway, a tail that swings), never so much that it distracts from a task.
4. **Tick Lane:** L1 and L2 in place of KN2 and KN2-evening. Check the door clocks the game draws still sit on the painted clocks. The sundial: the game covers the plate with its own drawn plate and draws the shadow stuck at 5:04, moving after the day turns (L1's plate has a faint painted shadow; cover it). New things to look at: the small quick doors, the split benches and the hollows behind them, the long stone bench with its hollows, the stone cups for tails, the sundial, the slits in the washing. Each answers look at, under, behind and in.
5. **Small fixes by code:** the runners' badges show clock hands; blank them.
6. **The words:** rewrite every line that describes the people (one big eye, feelers, curly hair, three eyes and the rest) for quick and slow folk with tails, and the story lines for "arranging to meet was hard". Mark every new or changed line DRAFT in a comment, for Marc. The maths stays inside the story; no task changes.

## 4. Before "129 ready"

- Pictures at iPad sideways (1180 × 745), upright (820 × 1180) and a phone: every person on every screen, day and evening. Check every word against the picture.
- Play it as a child: talk to each person, walk round them, turn the day, come back, reload.
- Run the Chronosia tests and the rooms tests (`checks/RUN_ALL.md`), and update them for the new images.
- Commit, push, and send the main thread the commit id and a short summary: what you tested, what you did not, any shortcut.
- Never touch `docs/index.html`, `docs/next/` or `docs/try.html`. New image files in `docs/rooms/img/` are fine.

## 5. Rules that always hold

`CLAUDE.md`. No real child's name (Nova, Orbit, Lyra, Vega). Never open student data, `config.php` or "API information".
