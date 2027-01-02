# Where things stand · 2 January 2027

Rules: [AGENTS.md](../../AGENTS.md). Keep this page short: replace lines, don't add to them.

## Now

**Children are playing KIS Station.** It stays frozen, except for what stops them playing and what Marc says yes to. He sends faults as they come up.

- **Play:** https://christopherfi-dev.github.io/galaxy_math_quest/kis-play/ · no account needed · players 1 to 6 · each game is saved on that device, and in the class once the child has joined.
- **Version:** `89d31486`, since 2 January 2027, 13:18 UTC. The newest change: in Target Practice [the number keys stay still](revision/targetpad.py) after a wrong answer. Just before it, [the new space travel](leaving/trip/README.md) and [Voltara playing like KIS](revision/voltarakis.py). Everything else, newest first: [the history](archive/README.md). [How the play copy is made](playtest/README.md).
- **After lift-off** the game is now built from `revision/tally-base.html` (the class game 150.6 with the new Tally), not from 147.6. The asteroid belt is a place on the space map that nobody has to visit.
- **Saves:** older games open in this version. A game saved in it may not open in an older version.

## Who is doing what

Marc, 2 January: “right. start conducting. this needs to be organized.” Each thread has one job. No two threads build the same thing, and **the Bag is the Conductor's**.

| Who | Now | Next |
|---|---|---|
| **Conductor** · KIS Station | Nothing. [Painted Voltara](archive/2027-01-02-voltara-painted/README.md) and [the one Bag](../../WORLD_MECHANICS.md#one-bag-everywhere) are in Marc's private copy. Both stop there for him to play | What he says after playing them |
| **Tally** · `claude/tally-align` | Nothing. Its [three puzzle repairs](../../design/tally/README.md) are on the children's link | The tally marks on a phone, when Marc names it. Its people and stuck things are in the one Bag already |
| **Voltara** · `claude/voltara` | Nothing. [Its KIS way of playing](https://github.com/christopherfi-dev/galaxy_math_quest/blob/claude/voltara/design/voltara/LIKE_KIS.md) is on the children's link, with its display faults, the small answer boxes and the energy plan's start repaired | Marc plays [the painted opening](archive/2027-01-02-voltara-painted/README.md), which the Conductor built. Its people are chosen: [the pictures](../../design/voltara/pictures/README.md). The streets wait for A, B or C |
| **Flight and space** · `claude/leaving-kis` | Nothing. [Its trips, ship and painted space pictures](leaving/trip/README.md) are on the children's link. Its film of landing on Voltara is joined to the painted meadow, in Marc's private copy | Waits for him. It starts from this branch, which has two repairs its own branch lacks. It leaves the ship's Bag alone |
| **Chronosia** · three threads: `claude/chronosia-mechanics`, `claude/chronosia-looks`, `claude/chronosia-quest` | [Play it and write one page each](../../design/chronosia/README.md): how it plays, how it looks, and the quest. They changed nothing. The Conductor wrote [the maths page](../../design/chronosia/PAGE_MATHS.md). All four are done | Marc chooses from [the short list](../../design/chronosia/SHORT_LIST.md). Number 1, the number pad, is done. Number 2, the lantern trail, is next: he reads [the new lines](../../design/chronosia/LANTERN_LINES.md) first |

- All of them work under [Marc's eight rules](leaving/README.md). Only the Conductor changes the children's link or this branch, after Marc's yes. The other worlds wait until he asks. He asked for Chronosia on 2 January.
- The trips come from the flight thread's `leaving/trip` and `leaving/art`. [trips.py](revision/trips.py) puts them in and joins them to the class. Bring those two folders over, never the whole branch.
- **Fresh eyes** · a thread that read about today's maths games and then played the children's link, knowing nothing about our work. It is finished: [what it found](playtest/README.md#what-a-fresh-eyes-player-found). Still tell it nothing, in case Marc wants it to play again.

## Joining KIS, Tally and the class

Marc, 1 January 2027: “I think we ready to update the main game with our current KIS station”, “have the Tally connected to that as well”, everything the children have done is saved, and they see each other on the server. He said “Begin”. The children who are testing may join the same class as the students. In this order:

1. **Tally from your own ship.** On the play link.
2. **Class log-in and saving.** On the play link, with Marc's yes. [classlogin.js](revision/classlogin.js) says what it does and what it never does. A child joins with the class code, a first name and a 4-digit number, or taps “Not now” and plays on. The whole game goes to his server and comes back on any iPad. Tried in a browser against private copies of his server (0.4.4, and the repo's 0.4.5), not on an iPad.
   - After any change to saving, in KIS or in flight: `node checks/kis01/revision/classlogin_try.js`. It takes about a minute and can't reach the real server.
   - **Whatever a child makes or wins has to be in one of the two saves** (`…-station-sketch-v6` or `kis-fg-story-01`). Anything kept elsewhere doesn't travel to the class.
   - A game from the older class page is left alone. Joining with that name changes nothing. Step 4 has to settle what happens to those games.
   - A misspelt name: remove it on the Desk, then the child joins again and keeps the game.
3. **Seeing each other.** On the play link, with Marc's yes, for children who have joined: in space, on Tally and in the KIS rooms. They can battle in space, at Tally's table and from Launch Bay's training screen. [seeing.py](revision/seeing.py) says how. In a battle with a classmate nothing is won or lost. “Seeing each other” (and “Live battles”) has to be on at the Desk. Tried in a browser with made-up children against a private copy of his server, a whole friendly battle too. Not tried on an iPad.
   - His server knows nine of the rooms. The Dining Hall, the Observatory, the Trophy Room and the way behind its wall need one small file that he uploads: [the steps](../../engines/gmq-world/steps_draft/Server_Update_Steps_KIS_Rooms.md). Until then nobody is drawn in those four.
4. **The students' class link**, after the children have tried the joined game and he says yes.

## Next

1. Marc says what the children did.
2. Compare it with [Claude's list](playtest/README.md#what-the-conductors-play-through-found) and [Codex's list](https://github.com/christopherfi-dev/galaxy_math_quest/blob/52e1eabc37abaee3b09d7af60fdbc44e124fc8cd/checks/kis01/archive/2026-12-28-codex-from-start/README.md). Nothing on either list is fixed.
3. Marc picks what to change.

## Built

The opening, nine rooms, three hidden places, all 15 jobs, five ship parts, cards, battles and lift-off. Marc approved all 15 jobs and Pip's locker. **It is not in the class game yet.** Students may start over when it goes in.

## Waiting for Marc

- **Five jobs for later**, in the order he passed on: [the list](playtest/README.md#later-in-this-order). None is started. The first: his Desk shows who managed each KIS job alone, who corrected themselves, who needed help and who was shown the answer.
- **Painted Voltara**, to play in his private copy: the landing, the first talk with Lumi, the crystal key, and the power coming back. [What is in it](archive/2027-01-02-voltara-painted/README.md), with three places where the words don't fit the pictures. Off for the children: `build.py --next painted`. The streets wait for his choice of A, B or C in [EASY_START.md](../../design/voltara/EASY_START.md).
- **Which worlds are painted, and which are drawn by code:** [the list](../../design/PAINTED_OR_NOT.md). Look there before a place is recommended to children.
- **The one Bag**, to play in his private copy. [The rules](../../WORLD_MECHANICS.md#one-bag-everywhere) · [the code](revision/onebag.py), off for the children: `build.py --next fromtalk --next onebag`. Before it goes to them: play the whole opening, one old save from each place and all 15 jobs with it on.
- **[New lines for the other people at KIS](story/WRONG_GIFTS.md)**, to read before they go in. Until then most of them say “No thanks. You keep it.”
- **What the children do in space and on Voltara.** Both went on their link on 2 January with his yes. Tried in a browser with made-up games, not on an iPad. Of the trips' new words he agreed to some one by one; [the whole list](leaving/trip/README.md#words-that-are-new) is there if he wants to change any.
- **Voltara's first night**, to play in its own thread.
- One small file for his server, so that classmates show in four more KIS rooms: [the steps](../../engines/gmq-world/steps_draft/Server_Update_Steps_KIS_Rooms.md).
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
