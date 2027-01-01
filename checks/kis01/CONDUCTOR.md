# Where things stand · 1 January 2027

Rules: [AGENTS.md](../../AGENTS.md). Keep this page short: replace lines, don't add to them.

## Now

**Children are playing KIS Station.** It stays frozen, except for what stops them playing and what Marc says yes to. He sends faults as they come up.

- **Play:** https://christopherfi-dev.github.io/galaxy_math_quest/kis-play/ · no account needed · players 1 to 6 · each game is saved on that device, and in the class once the child has joined.
- **Version:** `2d4fd2a9`, since 1 January 2027, 13:11 UTC. The newest change: a child can [join the class](revision/classlogin.js), and the whole game is kept on Marc's server. Before that, children fly their own ship to the new full-screen Tally Station, [keep everything and fly home](revision/tallynew.py), and may go to [any galaxy first](revision/freechoice.py). Before that, [it opens faster](revision/quickopen.py), the test world Orrindell is closed, [talks stay open](archive/2026-12-31-stay-in-the-talk/README.md), and the pictures on Chronosia, Tamber and Tally Station load. Since the freeze: a number pad in Target Practice, the dark steps say why every time, each crew member cheers when their three jobs are done, Jo celebrates the finished ship, and [Tess and your ship](archive/2026-12-30-tess-and-ship/README.md), the [star projector](archive/2026-12-29-star-projector/README.md) and the [painted pictures](archive/2026-12-30-gemini-26/README.md) are in. On 31 December the target wall opened again, the game got [smoother on older iPads](revision/smoother.py), and the player screen got a loading bar. [How the play copy is made](playtest/README.md).
- **After lift-off** the game is now built from `revision/tally-base.html` (the class game 150.6 with the new Tally), not from 147.6. The flight thread's work has to be fitted to it. The space rocks on the way are unchanged.
- **Saves:** older games open in this version. A game saved in it may not open in an older version.
- **After lift-off has its own thread**: the flight, space and landing. It works under [Marc's rules](leaving/README.md), one job at a time. [The trips to every galaxy, the ship's menu and going inside the ship](https://github.com/christopherfi-dev/galaxy_math_quest/blob/claude/leaving-kis/checks/kis01/leaving/trip/README.md) are in the private copy and wait for Marc to play. They now stand on the children's newest game. The work is on `claude/leaving-kis` and isn't merged. Only the Conductor changes the children's link. **[Voltara](../../design/voltara/README.md) has its own thread too.** It wrote [one page](https://github.com/christopherfi-dev/galaxy_math_quest/blob/claude/voltara/design/voltara/ONE_PAGE.md). Then Marc asked it for two things, in a private copy only: [sharing with the Nomads carries into the plan, and the first night view](https://github.com/christopherfi-dev/galaxy_math_quest/blob/claude/voltara/design/voltara/night/README.md). Both wait for him to play. The other worlds wait until Marc asks.

## Joining KIS, Tally and the class

Marc, 1 January 2027: “I think we ready to update the main game with our current KIS station”, “have the Tally connected to that as well”, everything the children have done is saved, and they see each other on the server. He said “Begin”. The children who are testing may join the same class as the students. In this order:

1. **Tally from your own ship.** On the play link.
2. **Class log-in and saving.** On the play link, with Marc's yes. [classlogin.js](revision/classlogin.js) says what it does and what it never does. A child joins with the class code, a first name and a 4-digit number, or taps “Not now” and plays on. The whole game goes to his server and comes back on any iPad. Tried in a browser against private copies of his server (0.4.4, and the repo's 0.4.5), not on an iPad.
   - After any change to saving, in KIS or in flight: `node checks/kis01/revision/classlogin_try.js`. It takes about a minute and can't reach the real server.
   - **Whatever a child makes or wins has to be in one of the two saves** (`…-station-sketch-v6` or `kis-fg-story-01`). Anything kept elsewhere doesn't travel to the class.
   - A game from the older class page is left alone. Joining with that name changes nothing. Step 4 has to settle what happens to those games.
   - A misspelt name: remove it on the Desk, then the child joins again and keeps the game.
3. **Seeing each other.** Needs “Seeing each other” (and “Live battles”) switched on at the Desk.
   - On the play link: in space and on Tally, for children who have joined. They can battle in space and at Tally's table.
   - Built, and waiting for Marc's yes: the KIS rooms, and “Battle a classmate” on Launch Bay's training screen. [seeing.js](revision/seeing.js) says how. Build it with `build.py --next seeing`. Tried in a browser with two to four made-up children against a private copy of his server: every room, a whole friendly battle, one iPad closed in the middle, “reduce motion”. Not tried on an iPad.
   - His server knows nine of the rooms. The Dining Hall, the Observatory, the Trophy Room and the way behind its wall need one small file that he uploads: [the steps](../../engines/gmq-world/steps_draft/Server_Update_Steps_KIS_Rooms.md). Until then nobody is drawn in those four.
   - **When he says yes:** put `seeing` in the normal build, and take `--next seeing` out of `classlogin_try.js`.
4. **The students' class link**, after the children have tried the joined game and he says yes.

## Next

1. Marc says what the children did.
2. Compare it with [Claude's list](playtest/README.md#what-the-conductors-play-through-found) and [Codex's list](https://github.com/christopherfi-dev/galaxy_math_quest/blob/52e1eabc37abaee3b09d7af60fdbc44e124fc8cd/checks/kis01/archive/2026-12-28-codex-from-start/README.md). Nothing on either list is fixed.
3. Marc picks what to change.

## Built

The opening, nine rooms, three hidden places, all 15 jobs, five ship parts, cards, battles and lift-off. Marc approved all 15 jobs and Pip's locker. **It is not in the class game yet.** Students may start over when it goes in.

## Waiting for Marc

- The trips and the ship, and Voltara's first night, to play in their own threads. New words for Voltara's morning report wait there too: it can ask for more energy than the tower holds, in the class game and on the children's link ([old and new words](https://github.com/christopherfi-dev/galaxy_math_quest/blob/claude/voltara/design/voltara/night/README.md)). **When he says so,** the Conductor puts the trips in the main build as a switch, off for the children, together with the KIS words (`build.py --next freeflight`). They build on the newest version, also with `--next seeing`. Nobody has tried the class log-in with them yet. Look at a child who joins or changes iPads while inside the ship in space, at the class button under ☰ in the ship's bar, and at `nearWhere` in seeing.js: it says “at the station” for everybody inside a ship.
- Ten space pictures to make in Gemini: [the kit](https://github.com/christopherfi-dev/galaxy_math_quest/tree/claude/leaving-kis/checks/kis01/leaving/gemini).
- Better help in [three jobs](playtest/README.md#what-the-playtest-found): Target Practice, Cargo Load and Heat Scan. Left alone for now.
- His verdict on the rooms, and how the Dock crates are grouped.
- Whether the harder second ship in Energy Grid stays optional. It's optional for now.
- His words for the two rescued pilots.

## Working on it

- Branch `codex/tally-build-07`, folder [checks/kis01/revision](revision/). Build with `python3 -B build.py`. Never edit `Station.html` by hand.
- **To open a new build:** in that folder, run `python3 -B classmates.py --directory . --port 3000`, then open `http://127.0.0.1:3000/`. Use that plain address. `/Station.html` skips the opening story.
- [make.py](playtest/make.py) is only for the frozen playtest. It refuses any other version, on purpose.
- Save layout 16.
- Before the next full run, update the checks that expect five fuel routes or the old Target Practice words.
- The class game is `docs/index.html` on `claude/trusting-edison-vl78nc`, the branch the website uses. A push there is public.
