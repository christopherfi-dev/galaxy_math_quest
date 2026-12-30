# Where things stand · 30 December 2026

Rules: [AGENTS.md](../../AGENTS.md). Keep this page short: replace lines, don't add to them.

## Now

**Children are playing KIS Station.** It stays frozen, except for what stops them playing and what Marc says yes to. He sends faults as they come up.

- **Play:** https://christopherfi-dev.github.io/galaxy_math_quest/kis-play/ · no account needed · players 1 to 6 · each game is saved on that device.
- **Version:** `8b8bc0f4`. Since the freeze: a number pad in Target Practice, the dark steps say why every time, and each crew member cheers when their three jobs are done. [How the play copy is made](playtest/README.md).
- **Waiting for Marc to play, in one private copy:** [the star projector](archive/2026-12-29-star-projector/README.md), [the painted pictures and ship weapons](archive/2026-12-30-gemini-26/README.md), and a fix so Jo celebrates the finished ship again (`revision/jofinale.py`). None of it is in the children's version.
- **KIS only.** Marc: "Do not touch anything outside from here on as we will be updating all of that anyways". Leave space, Voltara and `flight.html` alone.

## Next

1. Marc says what the children did.
2. Compare it with [Claude's list](playtest/README.md#what-the-conductors-play-through-found) and [Codex's list](https://github.com/christopherfi-dev/galaxy_math_quest/blob/52e1eabc37abaee3b09d7af60fdbc44e124fc8cd/checks/kis01/archive/2026-12-28-codex-from-start/README.md). Nothing on either list is fixed.
3. Marc picks what to change.
4. **Painted ship weapons.** Marc sent the sheet. [See all four on the Dock ship](archive/2026-12-29-ship-weapons/fit/README.md). Wait for his verdict before fitting them in the game or requesting more parts.

## Built

The opening, nine rooms, three hidden places, all 15 jobs, five ship parts, cards, battles and lift-off. Marc approved all 15 jobs and Pip's locker. **It is not in the class game yet.** Students may start over when it goes in.

## Waiting for Marc

- His verdict on the rooms, and how the Dock crates are grouped.
- Whether the harder second ship in Energy Grid stays optional. It's optional for now.
- His words for the two rescued pilots.
- **The next big KIS job:** [Tess, the Trophy Room and the inside of the ship](story/TESS_AND_THE_SHIP.md). A proposal with five questions for him. Design only, so nothing is built. Tess's v3 words still aren't approved.

## Working on it

- Branch `codex/tally-build-07`, folder [checks/kis01/revision](revision/). Build with `python3 -B build.py`. Never edit `Station.html` by hand.
- **To open a new build:** in that folder, run `python3 -B classmates.py --directory . --port 3000`, then open `http://127.0.0.1:3000/`. Use that plain address. `/Station.html` skips the opening story.
- [make.py](playtest/make.py) is only for the frozen playtest. It refuses any other version, on purpose.
- Save layout 16.
- Before the next full run, update the checks that expect five fuel routes or the old Target Practice words.
- The class game is `docs/index.html` on `claude/trusting-edison-vl78nc`, the branch the website uses. A push there is public.
