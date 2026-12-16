# Independent Common Room checks

16 December 2026 · Candidate Git file hash `5f3e4b6b376f18aa500ae0a152fbc13fcf1d1f73`

I checked the isolated game client with synthetic saves and Chromium touch emulation at 1024 × 768. No real student record or account was used. These checks support a supervised iPad trial. Keep a separate test for the deployed server and two actual devices.

## What I checked

- **Rescue and invitation.** A cadet without the three optional keepsakes could finish the seven scenes with the reward notification enabled. The invitation opened with one Engine Core. After choosing Maybe later and reloading, tapping the table and wall screen still worked. Cancelling a new match cost nothing.
- **Conversations.** All four crew members had different follow-up lines after reloading. Ravi recalled the cadet’s decision to fly with him. I changed inventory flags for the rocket and pencils. I also tested the promise to find Mop by simulating his subsequent activation. Mission Control remembered a theory as an idea still needing evidence.
- **Crew play.** I started and saved four different matches, resumed in a different order, and verified each handoff preserved the opponent, seed, earned cards and Engine Core. The first game with Nok was free. Three others used three battles. The exhausted state still offered the free first game with Nok.
- **Older save.** I found that simply opening the new menu could orphan the old Nok match on reload. The corrected version kept the match, even when reloading before resuming.
- **Classmate view.** Using local simulated replies, the screen displayed Cadet Stacy without the supplied ship label in the selection grid, selection prompt, outgoing and incoming invitation, setup and resumed setup. I tried sending, cancelling, declining and accepting. Reloading with all 39 moves of a finished match had previously stalled. After the fix the game reported the result once and returned to the Common Room.
- **Rankings.** Checks cover separate sorting, ties, names with and without the Cadet prefix, paused scores, an outdated response after leaving the board and names disabled for class play.
- **Opponent differences.** In 250 identical starting conditions with practice decks for both sides, Teo opened with an attack 214 times and Nok 103. Ada opened with defence 205 times and Nok 133. Ravi opened with a Spy 48 times and Nok 11. All 1,000 computer-played matches ended within 17 rounds. These counts do not establish classroom difficulty.

## Reproduce

Use Node 20 or later and Python 3 with Playwright and Chromium installed. Run from this directory. Set GAME to the full path of the patched HTML. GMQ_IMAGES should point to the local game art folder. Optionally set CHROMIUM to a local Chromium executable.

```sh
export GAME=/path/to/docs/tally-demo/index.html
export GMQ_IMAGES=/path/to/docs/rooms/img
git hash-object "$GAME"
node style.cjs "$GAME"
for test in stand chat mop crew pending legacy live
do
  python "$test.py" "$GAME" || exit 1
done
```

The three JSON files hold synthetic browser saves from Build 06. The first starts at course confirmation. The second has already returned home. The third has an unfinished Chief Nok game after the historical scoreboard. The test harness directly places the cadet and invokes selected game handlers. Computer choices or replayed timeout moves replace human card choices. It uses local art and intercepts browser requests. Classmate and ranking checks replace the network call with controlled replies. They do not demonstrate production authentication, server ranking calculations, live latency or real learner behaviour.
