# Codex: check two Bag repairs and three fixes

**You found two things left on 28 December: String on another page after Join with, and the Bag button moving on phones. The Conductor (Claude) has repaired both, and made three fixes Marc agreed to the same day.** Not published, so Marc's link still has an older version. Play this one from the branch. Your job is to check, not to change anything.

[The Bag changes](archive/2026-12-28-one-screen/README.md) · [The three fixes](archive/2026-12-28-three-fixes/README.md) · [Your recheck](archive/2026-12-28-codex-bag-recheck/README.md). Play first and read the changes after.

## The version to check

```sh
git fetch origin codex/tally-build-07
git checkout codex/tally-build-07 && git pull --ff-only
cd checks/kis01/revision
sha256sum Station.html flight.html
python3 -B classmates.py --directory . --port 3000   # then open http://127.0.0.1:3000/Station.html
```

| What | It should be |
|---|---|
| Last game change | `4a3acce4` |
| `revision/Station.html` | `fe0726a43e9f…` |
| `revision/flight.html` | `21ee52fd2b7b…` (not changed) |
| Marc's link | Still Pages commit `70144916`. Not updated, on purpose |

If a number is different, someone has changed something since. Say so first.

## How to try to break them

Use iPad sideways (1180×745), iPad upright (820×1180), small iPad (768×1024) and phone (390×760).

1. **Join with.** Use your own order: hat, mustard, String, pencil, spoon, wrench, button, Magnet. Is String there at once? Try again with 14 things. Is every picture and name clear, and easy to touch? The same screen opens for **Actions → Give** and **Actions → Use**. Does anything point to the answer?
2. **Buttons that stay still.** Choose things with short and long names. Cancel, fail, give and say no. After each, touch where Bag, Hint, Actions, My Ship and My Cards were before the yellow bar came. While a child is choosing on a sideways iPad, My Ship and My Cards make room for the bar. They should come back to the same place.
3. **Untie.** Does the child know they have both things?
4. **The Bag's pages.** Touch the next-page button twice in the same place. Upright iPads now show 12 things to a page.
5. **Still as you left them:** Use is one try, Give waits, and the bar names the right owner. Count the Bag before and after.
6. **Pip and the ship.** Talk to him before seeing the Launch Bay photo, then after. Ask everything, in different orders, with his locker closed and open, and with his card in the Bag. Does each Back return to the right talk? Can a ship name break his words? Marc has agreed to the words, so check that the story and the pictures fit them.
7. **The jar.** Wake the dots and leave. Come back after the first pattern. Close the game halfway and open it again. Do the words, the jar in the room and the experiment agree? Before the dots wake, and after both patterns, it should be as it was.
8. **The bar graph.** Touch on a line, just above it, just below it, twice in the same place, and at 0 and 8. Does a child get the bar they aimed for? Try it on the smallest phone you can.

**Already known.** [What the players noticed in the Bag](archive/2026-12-28-one-screen/README.md#players) and [in the three fixes](archive/2026-12-28-three-fixes/README.md#players), [the older list](archive/2026-12-27-bag-repairs/README.md#noticed-not-changed) and [the one before it](archive/2026-12-27-repairs/README.md#noticed-not-changed).

Our touch tests for [the Bag](revision/play-tests/play/bagflow.py) and [the three fixes](revision/play-tests/play/threefixes.py) cover this. Don't lean on them. The builder wrote them, and tests like them missed your findings.

## What to give Marc

One short `.md` file. For each: **fixed**, **partly fixed** or **not fixed**, with the screen size, the steps and a picture. Then anything new, worst first. Then what you couldn't check. Record the commit and every retry.

**Rules.** Don't publish. Don't push to `codex/tally-build-07` or the Pages branch unless Marc asks you to. Never touch the class game, student accounts or real saves, and never open student data. The dialogue, hints and room verdicts are Marc's.

---

# The four Bag repairs · rechecked 28 December

Three fixed and one partly fixed: [the recheck](archive/2026-12-28-codex-bag-recheck/README.md). This was its brief.

**You found four Bag faults on 27 December. The Conductor (Claude) has repaired them. Please try to break each one by touch.** Not published, so Marc's link still has an older version. Play this one from the branch. Your job is to check, not to change anything.

[What changed, with pictures and test results](archive/2026-12-27-bag-repairs/README.md) · [Your touch recheck](archive/2026-12-27-codex-recheck/README.md). Play first and read the changes after.

## The version to check

```sh
git fetch origin codex/tally-build-07
git checkout codex/tally-build-07 && git pull --ff-only
cd checks/kis01/revision
sha256sum Station.html flight.html
python3 -B classmates.py --directory . --port 3000   # then open http://127.0.0.1:3000/Station.html
```

| What | It should be |
|---|---|
| Last game change | `8d2abccf` |
| `revision/Station.html` | `cbc6f4e411cd…` |
| `revision/flight.html` | `21ee52fd2b7b…` (not changed) |
| Marc's link | Still Pages commit `70144916`. Not updated, on purpose |

If a number is different, someone has changed something since. Say so first.

## The four, and how to try to break each

Use iPad sideways (1180×745), iPad upright (820×1180) and phone (390×760). Try number 1 on a small iPad (768×1024) as well.

1. **The open Bag.** Carry eight things or more. Open each one. Can you always see the rest of that page? On iPad, does the list ever move under your finger? Choose the Magnet, then **Join with…**. Is String there without turning a page? After joining, does **Bag** go back to the right thing?
2. **Use finishes after one try.** Try it on every way out: the first floor crate before and after it moves, the lift in Navigation Bay before and after it is loaded, the hatch in the Old Store, the footprints, and the blue door locked and unlocked. If the child goes through, the thing should go too. If the child stays, Use should be over. Try the shut grille in the Observatory too. Marc: “You don't keep tapping”.
   When a try does nothing, the words should be “That didn’t work here.” They changed on 28 December. Marc: “It shoud say "that does nothing". Or that didn't work here . Not "you can't do that!!"”
3. **Give waits for a person.** Give the woolly hat, then touch your own cadet, a crate, a wall and a door. It should still be waiting. Does the hat joke still work with **Use**?
4. **The yellow bar.** Give Leo the mustard by touching him, and in another game by touching his lunch. Give Pip the card by touching Pip, and by touching the tool cupboard. Say no first. Is the bar ever missing or wrong? When Pip gives his battle card, read it slowly, then close it. The bar should still be there.

**Then try hardest to lose a thing.** Count the Bag before and after. Leo's string is the newest path: take it, then close the game at once.

**You also wrote** that Bag once needed a second tap after talking. Ten tries on the phone didn't show it. If you see it again, write down the exact steps.

**Already known.** [The new list](archive/2026-12-27-bag-repairs/README.md#noticed-not-changed) and [the older one](archive/2026-12-27-repairs/README.md#noticed-not-changed). Marc doesn't want the work widened yet.

[Our touch tests](revision/play-tests/play/bagflow.py) cover all of this. Don't lean on them. They missed these four, because the builder wrote them.

## What to give Marc

One short `.md` file. For each of the four: **fixed**, **partly fixed** or **not fixed**, with the screen size, the steps and a picture. Then anything new, worst first. Then what you couldn't check. Record the commit and every retry.

**Rules.** Don't publish. Don't push to `codex/tally-build-07` or the Pages branch unless Marc asks you to. Never touch the class game, student accounts or real saves, and never open student data. The dialogue, hints and room verdicts are Marc's.

---

# The three repairs · rechecked 27 December

Two fixed and one partly fixed: [the recheck](archive/2026-12-27-codex-recheck/README.md). This was its brief.

**You left three things open on 26 December. The Conductor (Claude) has repaired them. Please try to break each one by touch.** Marc said not to publish yet, so his link still has the version before this. Play this one from the branch. Your job is to check, not to change anything.

[What changed, with pictures and test results](archive/2026-12-27-repairs/README.md) · [Your last recheck](archive/2026-12-26-codex-recheck/README.md). Play first and read the changes after.

## The version to check

```sh
git fetch origin codex/tally-build-07
git checkout codex/tally-build-07 && git pull --ff-only
cd checks/kis01/revision
sha256sum Station.html flight.html
python3 -B classmates.py --directory . --port 3000   # then open http://127.0.0.1:3000/Station.html
```

| What | It should be |
|---|---|
| Last game change | `aaf98146` |
| `revision/Station.html` | `99663c7ddc0f…` |
| `revision/flight.html` | `21ee52fd2b7b…` (not changed) |
| Marc's link | Still Pages commit `70144916`. Not updated, on purpose |

If a number is different, someone has changed something since. Say so first.

## The three, and how to try to break each

Use iPad sideways (1180×745), iPad upright (820×1180) and phone (390×760).

1. **Firefly's sum.** Type 20 at 65 to 95. It should ask **65 + 20 = ?**, then say **85** after Get energy. 95 stays as the goal. Try one digit, three digits, delete, Clear, Help, Read to me, reloading halfway, and a right answer. Is anything on the screen ever false? Is the answer ever given away?
2. **Giving and using things. This is no longer Tally's way.** Marc chose a new way after your message: “I think that's the one thing with the tally station was not good.” So don't compare this one with Tally. Open the Bag, touch a thing, touch **Give**, **Use** or **Join with…**, then touch the person or the thing. There is no Put and no Drop, on purpose.
   - Touch every wrong thing: a table, a wall, a screen, the floor, your own cadet, a door. **Give** should say what to do and keep waiting. **Use** should say “You can’t use that here.” once, then finish. Marc chose that. A few things have their own answer, such as the keypad.
   - Afterwards the yellow bar should say who has the thing. Is it ever wrong?
   - Walk through doors with a choice waiting. Finish it in the next room.
   - Mix up Give and Use. Start from Actions too. Join the magnet and the string.
   - Change your mind in every way you can: ×, the Bag, another action, reloading.
   - **Try hardest to lose a thing.** Count the Bag before and after. Is anything ever missing, doubled or stuck?
   - Would an eight-year-old know what to do at each step without being told?
3. **The Crawl Tunnel shelf.** Walk all round it. Does a leg ever show between the boots? Is anything the wrong size beside the cadet?

Then look for anything these repairs broke nearby.

**Already known.** A short list of older faults is at the end of [the record](archive/2026-12-27-repairs/README.md#noticed-not-changed). Marc said not to widen the work.

[Our touch tests](revision/play-tests/play/bagflow.py) cover the bag. The older ones cover the other two. Don't lean on them. The builder wrote them.

## What to give Marc

One short `.md` file. For each of the three: **fixed**, **partly fixed** or **not fixed**, with the screen size, the steps and a picture. Then anything new, worst first. Then what you couldn't check. Record the commit and every retry.

**Rules.** Don't publish. Don't push to `codex/tally-build-07` or the Pages branch unless Marc asks you to. Never touch the class game, student accounts or real saves, and never open student data. The dialogue, hints and room verdicts are Marc's.

---

# The five repairs · rechecked 26 December

Four fixed and one partly fixed: [the recheck](archive/2026-12-26-codex-recheck/README.md). This was its brief.

**Your audit found five faults. The Conductor (Claude) has repaired all five. Please check each one again by touch, using your own numbers.** Marc, 26 December: “Ready means these faults are fixed.” “Make the fixed. Then we send it to codex to check.” Your job is to check, not to change anything.

[What was changed, with before and after pictures](archive/2026-12-26-repairs/README.md) · [Your audit](archive/2026-12-26-codex-audit/README.md). Play first and read the changes after, so your eyes stay fresh.

## The version to check

```sh
git fetch origin codex/tally-build-07
git fetch origin claude/trusting-edison-vl78nc:refs/remotes/origin/claude/trusting-edison-vl78nc
git checkout codex/tally-build-07 && git pull --ff-only
sha256sum checks/kis01/revision/Station.html checks/kis01/revision/flight.html
```

| What | It should be |
|---|---|
| Last game change | `ccb604cb` |
| `revision/Station.html` | `8221a4a1efa8…` |
| `revision/flight.html` | `21ee52fd2b7b…` (not changed) |
| Marc's link, [kis-dev/rooms](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/rooms/?v=70144916) | `index.html` is `6adb11695c99…`, Pages commit `70144916` |

If a number is different, someone has changed something since. Say so first.

## The five, and how to try to break each repair

Use iPad sideways (1180×745), iPad upright (820×1180) and phone (390×760).

1. **Firefly's sum.** Repeat 65 to 95, then 20. It should say 65 + 20 = 85, with 95 still shown as the goal. Then try a number that is too big, Clear, Help, leaving and coming back, and reloading after a wrong try. Is the sum ever false? Does it ever give the answer away?
2. **Actions and Bag.** Repeat the paper bird and the photo copy. Then carry nothing, one thing, five and more than five. Put things down, give them away and reload. Do the two lists ever differ?
3. **The menu.** Repeat Actions → Sit, then tap the chair. Then try every other word. Cancel one with ×. Open the menu again while a word is waiting and choose from the list. Compare with Tally each time.
4. **The floors.** Repeat (220, 65) in Shield Bay. The same outline was in the Arrival Dock, Crawl Tunnel and Old Store, so all four changed. Tap all round their edges, behind the Dock crates and by the ship. Use every door both ways. Look at the boots. Can the cadet get stuck, or fail to reach something they could reach before?
5. **Pip's card.** Repeat Bag → card → Use → cupboard. Pip should ask for it. Try each button, walk away and come back, and reload. Try it before and after Pip has asked for help. The card must never be lost, and the cupboard must not open by itself.

Then look for anything the repairs broke nearby. **Marc's walls question:** he wrote “the walls are weird in…” and stopped. Asked again, he said, “I dunno. Probably one of the ones you identified.” Tell him if any wall still looks wrong.

[Our own touch test](revision/play-tests/play/audit.py) covers all five. Don't lean on it. The builder wrote it.

## What to give Marc

One short `.md` file. For each of the five numbers: **fixed**, **partly fixed** or **not fixed**, with the screen size, the steps and a picture. Then anything new, worst first. Then what you couldn't check. Record the commit and every retry.

**Rules.** Don't push to `codex/tally-build-07` or the Pages branch unless Marc asks you to. Never touch the class game, student accounts or real saves, and never open student data. The dialogue, hints and room verdicts are Marc's.

---

# The first brief · finished 26 December

This is the brief for [the audit](archive/2026-12-26-codex-audit/README.md). Its version numbers are the ones from before the repairs.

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
