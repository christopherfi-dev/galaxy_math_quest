# Codex: check the KIS rooms

**Your job is to check the work, not change it.** The Conductor (Claude) built this after you stopped at `959551bb`. Marc wants a second pair of eyes. Look for what the Conductor missed. Marc decides what happens next.

## Get the right version

```sh
git fetch origin codex/tally-build-07
git fetch origin claude/trusting-edison-vl78nc:refs/remotes/origin/claude/trusting-edison-vl78nc
git checkout codex/tally-build-07 && git pull --ff-only
git fetch --deepen=300 origin codex/tally-build-07   # only in a shallow copy
sha256sum checks/kis01/revision/Station.html checks/kis01/revision/flight.html
```

| What | It should be |
|---|---|
| `revision/Station.html` | `c0760c6b0890…` |
| `revision/flight.html` | `21ee52fd2b7b…` |
| Marc's link, [kis-dev/rooms](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/rooms/?v=4c6d1a64) | `index.html` is `2119a56690e3…`, Pages commit `4c6d1a64` |

The link is the same game as `Station.html`. Only its address, picture folder and save names differ ([page.py](archive/2026-12-23-h/page.py)). If a number is different, someone has changed something since. Say so first.

The class game wasn't touched. Nothing under `docs/` changed on this branch, and on the Pages branch only `docs/kis-dev/rooms/` changed. Check both.

## Read before you play

1. [AGENTS.md](../../AGENTS.md), then [Tally's mechanics](../../WORLD_MECHANICS.md). Marc, 26 December: “We are supposed to be using the mechanics from Tally demo for everything.”
2. [CONDUCTOR.md](CONDUCTOR.md) for where things stand, and [Marc's words](direction/README.md).
3. After your own first play, the [door, size and card fixes](archive/2026-12-25-doors/README.md). Playing first keeps your eyes fresh.

## What changed since you stopped

| Part | What it is now | Code in `revision/` |
|---|---|---|
| All twelve rooms | Marc's Gemini paintings, with doors, floors, objects and taps fitted to them | `survey` `launchbay` `trophyroom` `enginebay` `weaponsbay` `navigation` `powerbay` |
| Walls | Everything on the side walls, and the door tops, aims at one far point | `doorways` `looks` |
| Observatory | It was Survey. Leo was Kit. Five Star Map flights, a nebula window and Sal's jar experiment | `observatory` `leo` `flights` `window` `jar` `experiment` `heatcard` |
| Words | Name tags, goodbyes in place of Leave, and Marc's agreed changes | `nametags` `goodbye` `photowords` `niawords` |
| Doors | Tally's walk, and Tally's standing places in the side doorways | `doorwalk` `routes` |
| People | Adults are 1.22 to 1.3 times the cadet. Lamp Bot is small. Leo stands out on the floor | `crewsize` |
| Finished tasks | The card shows first, then the news | `cardfirst` |

`git log --reverse 959551bb..HEAD` has the whole story. Each room's notes and pictures are in the archive: [H](archive/2026-12-23-h/README.md), [J](archive/2026-12-24-j/README.md), [K](archive/2026-12-24-k/README.md), [doors](archive/2026-12-25-doors/README.md).

## Run it

You need Python 3 with `playwright` and `pillow`, PHP CLI 8, Node and Chromium.

```sh
cd checks/kis01/revision
python3 -B build.py --out /tmp/kis-build     # must match Station.html and flight.html
python3 -B classmates.py --directory . --port 3000
```

**The Conductor's checks.** [run.sh](revision/play-tests/run.sh) runs all 175. That takes about an hour. You can give it a pattern to run some of them. Stop the server above first, because it uses the same port.

```sh
play-tests/run.sh /tmp/kis-checks '^(tally|rules|cards-land|walk-land)'
```

On 26 December all 175 passed on this version, on the Conductor’s machine. Four of them failed first because the checks were out of date, not the game. [Which ones, and why](archive/2026-12-25-doors/README.md#26-december-the-walk-the-sizes-and-the-card).

**Don't lean on these.** Most of them were written by the same hand as the game. On 25 December they all passed while Marc could see that the walk, the sizes and the card order were wrong. A test written from the builder's idea can't find a wrong idea.

## Where the Conductor is most likely wrong

Try to prove each of these false. Start at the top.

1. **“The door walk is the same as Tally's.”** Film the same walk in [Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/) and KIS, side by side. Tap a second time halfway. Try zoomed in on a phone, and with Reduce Motion on.
2. **“Only 16 pieces of the room code differ from Tally, each for a good reason.”** [same.py](revision/tally-tests/same.py) lists them. Judge the reasons. It doesn't look at the Bag, Actions, Hint, the map or the room data (floors, distances, standing places). Compare those by hand.
3. **Two doorways don't use Tally's place.** The ship hides the lower half of the Dock's right doorway, so the cadet stands higher there. The blue Trophy door has its own spot. Do they look right?
4. **The doorway floors.** Each floor now reaches into its doorways. Tap all round them. Can the cadet stand in a wall or behind a frame?
5. **Sizes.** Sal, Nia, Rae and Pip use the new heights. Jo and Bea are drawn another way and weren't changed. Do they all look like they belong on one station?
6. **The card, then the news.** The order check gives the task credit directly. It doesn't play every task to the end. Finish some for real. Reload while the card is showing. Earn two cards close together. Try a task done in class.
7. **Older saves.** Open saves from before these rooms, with the cadet standing where something now is.
8. **Objects.** Marc asks of each one: is this where it would really be? Look before and after it's used, and at anything floating, leaning or cut off.
9. **What students already use.** Compare with the class game on the [whole checklist](../../README.md#what-every-contributor-must-preserve): 15 tasks, Pip's adventure, 18 finds, cards, battles, reading time, saves and flight.
10. **A real iPad.** The Conductor used iPad-sized windows only. `Station.html` is 19 MB. How long does it take to open, and does it stay smooth?

Play at iPad sideways (1180×745), iPad upright (820×1180) and phone (390×760). Think like a Grade 3 child with no instructions.

## Already known

Don't spend time on these, but say if one is worse than described.

- The drone, ammo box, steam pipe, Lamp Bot, target stand, fuse box and Power's fan are drawn in code. [Two Gemini messages](archive/2026-12-25-doors/GEMINI.md) are with Marc.
- Marc said “the walls are weird in…” and the message stopped. He hasn't said which room yet. **Tell him which walls look wrong to you.**
- The new window in Navigation Bay does nothing when tapped. It needs words from Marc.
- Pip's locker overlaps a corner of the Dock. The Observatory photos stand with nothing behind them. The crates on Navigation's trolley face the front.

## Marc's decisions, not yours

- Only he marks a room finished.
- The Dock crates, the extra Energy Grid practice, the three classroom activities and the two rescued pilots' lines.
- Any dialogue. Show him the old and new words first.
- Hints. Secrets stay secret, even if someone misses one.
- The battle arena as its own room, and trading spare cards. Both are saved ideas in the [roadmap](ROADMAP.md).

## Rules

- **Don't push to `codex/tally-build-07` or the Pages branch**, and don't fix what you find. The Conductor is still building there. Work in a copy.
- Never touch the class game, student accounts or real saves. Never open student data.

## What to give Marc

One short `.md` file in plain English, worst fault first. For each fault:

- the room, the screen size and the steps that show it
- what he'd see, with a picture
- whether Tally or the class game does it differently
- how sure you are

Then list what you checked and found right, and what you couldn't check. Marc will pass it to the Conductor.
