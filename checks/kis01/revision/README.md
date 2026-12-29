# Private KIS development

**[Six approved changes and classroom comparisons](review/README.md)** · [Phone PDF](review/KIS.pdf). The first backup, Jo’s explanation, practice crew, classroom Firefly call, return to KIS and Rae’s opening are in this private build. Keep the returning pilot, rusty drone, Pip’s engine offer, cargo directions and word book as they are. Star Map, Target Practice and Power Allocation are unchanged. Wait for Marc’s words for both rescued pilots before changing the sequence. Each pilot will speak before the task count and card.

[Previous full dialogue list](dialogue/README.md) · [Previous PDF](dialogue/Dialogue.pdf). This covers F/G through 5712cb22. The remaining dialogue awaits Marc’s playthrough. Show him the old and proposed words first.

**23 December 2026.** Marc authorised fixing the audit findings and restoring features used by his class. The [student client](../../../docs/index.html) defines how the features work. The [F/G comparison](../archive/2026-12-23-student/README.md) shows what was missing. Work in this directory. Before a classroom release, use the [regression checklist](../ROADMAP.md#keep-the-class-game-working). The student game, accounts and published test stay untouched.

**The latest work is [the Bag repairs](../archive/2026-12-27-bag-repairs/README.md)** ([bagflow.py](bagflow.py)). Before that, [the repairs after the recheck](../archive/2026-12-27-repairs/README.md) ([auditfix.py](auditfix.py), [shelffix.py](shelffix.py), [bagflow.py](bagflow.py), last in the build). [The five repairs](../archive/2026-12-26-repairs/README.md) came before. [run.sh](play-tests/run.sh) runs every saved check. [When to do that](../../../AGENTS.md#how-much-to-check).

## Build and run

From this directory in a full checkout, use Python 3 and PHP CLI 8. The build reads the frozen [F/G guest](../archive/2026-12-23-fg/Station.html) and the student HTML blob from Git. It needs no network, classroom API or credentials.

```sh
python3 -B build.py
python3 -B classmates.py --directory . --port 3000
```

Open `http://127.0.0.1:3000/`. Use that plain address, because `/Station.html` skips the opening story. Use two separate browser profiles for two anonymous players. Two tabs of the same profile share a pilot and pause if one falls behind. Classmate play uses the original PHP battle rules with temporary seats. The server serves the two game pages and the local images needed for flight. It stores no class logins. A standalone static copy has computer play only. Keep both HTML files together. An authenticated preview is for Marc alone.

## Source and responsibilities

- [Station](station.py) and [layout](station.css) expose the actual My ship and My cards buttons, dot, card book and reading controls. [Launch Bay](launch.js) adds the physical training screen. The flight desk and My cards provide other entrances. Typing `battle` takes the cadet through real doors.
- [Classmates](classmates.py), [browser bridge](classmates-bridge.js) and [PHP adapter](classmates-guest.php) connect the existing game to isolated practice opponents. Keep the original battle count and friendly rules.
- [Flight](flight.py) runs the student flight client with external connections disabled. Save the painted KIS rooms separately from Tally Station while away.
- [Rooms](roomfix.py) addresses approaches, encounters, labels and Shield controls. [Discoveries](discoveries.py) restores optional finds, inventory actions and the Cargo floor. Keep the rewards separate from the 15 job marks.
- [Survey](survey.py) fits [Marc’s H1 painting](../archive/2026-12-23-h/README.md), the doors, floor, objects and older saves. [Loose finds](loose.py) rest flat, and Earth answers from the Dining Hall window. [Name tags](nametags.py) for everyone, with Kit now Leo. [Five Star Map flights](flights.py) with [their number rules](star-flights.js) and [tests](star-flights-test.js). [The Observatory’s name](observatory.py) and [its window](window.py). [Leo running the Star Map](leo.py). [The surprise card for the flight log](heatcard.py). [The goodbye words](goodbye.py). [Things that stand, lie and hang properly](looks.py). [Sal’s photo words](photowords.py).

## Evidence

**Start with [the full list in the root README](../../../README.md#what-every-contributor-must-preserve).** Marc asked what the earlier review covered beyond cards. See the [whole-station review](../archive/2026-12-23-keep/README.md#check-the-whole-station-as-rooms-change), the [student comparison](../archive/2026-12-23-student/README.md) and the [four independent F/G visits](../archive/2026-12-23-fg-audit/PLAYERS.md). The earlier findings apply to the published trial. This directory has the implementation and checks since that audit.

### What a child can do now

| Area | Private build and evidence |
| --- | --- |
| Start or return | [Choose a cadet](evidence/intro-cadets.jpg), see [Earth](evidence/intro-earth.jpg), ask a question, ride with Jo and [name the ship](evidence/intro-naming.jpg). [Reload](evidence/intro.txt) during the opening and after reaching the Dock. The root plays the opening. A first visit to `/Station.html` goes to the Dock for comparisons. |
| Move and try things | [The doorway](evidence/dock.jpg) leads to Dining. [Earth](evidence/earth.jpg) has its own window. Jo explains why the ship matters. The hat, tool hook, drains, steps, crew labels, Cargo lift and chair respond to the room. [Room tests](roomfix-tests/check.py) · [Seven screen sizes](evidence/room.txt). |
| Finish a job | Keep the reading delay. Shield number keys and Charge stay still on a retry. Pip offers an earned Engine Core before an optional errand. A fresh player came back midway through Firefly and [heard the first request again](evidence/before-resume.jpg). Now the pilot [remembers the repair](evidence/pilot.jpg) and [resumes the power question](evidence/resume.txt). |
| Build a ship | [Three Shield credits, odds, Lucky Draw and reload](evidence/qualify.txt) · [final Power job from 14 previous marks](evidence/air.txt) · [all five installed](evidence/five.jpg). The fitted versions appear on the ship and carry into a personal battle. |
| Find things | [Guided visit](evidence/expedition.txt) with all 18 original finds, six associated card awards and a separate Cargo job. [Bag, chart, optional objects and older guest saves](discover-tests/README.md) include spoilers. |
| Find a card again | [My cards and dot](evidence/phone-new.jpg) · [book](evidence/tablet-book.jpg) · [what it does and why it was earned](evidence/phone-detail.jpg) · [rotating a phone and returning](evidence/phone.txt). |
| Play the computer | [Training screen](evidence/battle-bay.jpg) or the flight desk in Launch Bay, typing `battle` or following the link from My cards. [Resume](evidence/battle-resume.jpg) and [finish](evidence/battle-result.jpg). [One debit, no free collection cards](evidence/battle.txt). [14 jobs](evidence/qualified-fourteen.jpg) and [15 jobs](evidence/qualified-fifteen.jpg) tested with synthetic past work. [Cards and part stats](evidence/qualified.txt). |
| Battle another player | [Two separate browsers](classmates-tests/README.md) completed a practice match, then tested a friendly between a fitted ship and a beginner. Rejoined the same match, then left for computer takeover. [Extra cases](evidence/protocol.txt) include both personal decks, cancellations, refunds and earning more battles. |
| Leave and return | [Stay or launch](evidence/flight-warning.jpg), resume the flight, [start the timed belt](evidence/flight-belt.jpg), earn a card, [land on Voltara](evidence/flight-voltara.jpg), [return to KIS](review/flight-returned.jpg) or [return after all 18 finds](review/complete-returned.jpg) with ship, discoveries, Bag and collection [checked](evidence/flight.txt). |
| Classroom alternatives | The four [optional activities](hands-on.js) use the existing `?real` switch. Screen work is the default. [Synthetic confirmations](evidence/classroom.txt) checked rejected input, leaving, credit, cards and reload. The test sets prior access to the lift. The revised lift also tolerates a cleared gate without an old list of crates. |
| Reading and controls | [Word book](evidence/reading-words.jpg) · [actions](evidence/reading-actions.jpg) · [zoom, music and sound switches](evidence/reading.txt). Carry over the student vocabulary and use the current job descriptions. |

### What still needs checking

- Marc approved the 15 jobs and Pip’s adventure. The room revision, Dock grouping and optional Energy Grid practice decision remain his. The artwork and walking pace in other bays still need review. No public release or classroom trial was approved.
- These are touch-enabled Chromium checks on successive development builds. Logs identify the tested build where available. The [published F/G audit](../archive/2026-12-23-fg-audit/TRAINING.md#fifteen-jobs) checked every job separately. The private checks used some prepared saves. Repeat an uninterrupted new-cadet journey and later worlds through reporting home before release.
- Verify on physical iPads, including directions, reading aloud, sound, motion and rotation. Confirm real teacher workflows, isolation of pupil accounts, older partial and complete class saves and cross-device recovery in an authorised test environment. All work here used disposable guests. No class connection was made.
- Private matches last while the rehearsal server runs. Browser reload can rejoin a live match. Restarting the server clears the temporary room. Guest progress is local to that browser.

### Repeat the checks

Run the server above and use a second terminal with Python Playwright and Chromium installed. The checks refuse external browser requests.

```sh
out=$(mktemp -d)
for route in intro phone book tablet reading classroom battle qualified flight complete rae mechanic practice stories
do
  python3 -B verify.py "$route" --port 3000 --out "$out" || exit 1
done
python3 -B roomfix-tests/check.py Station.html --out "$out"
python3 -B discover-tests/walk.py Station.html station
python3 -B classmates-tests/protocol.py --directory .
```

See [two-player tests](classmates-tests/README.md#repeating-the-checks) and [individual exploration checks](discover-tests/README.md) for the remaining routes. Run `sha256sum Station.html flight.html` against [the export record](evidence/build.txt) before comparing a replay.

## Sal's jar

[`jar.py`](jar.py) makes the water slosh. [`experiment.py`](experiment.py) is Marc's experiment. Tap the jar in the Observatory, tilt it, then choose **Find out**.

- Six things to try. Four do nothing. One warmth and one light do a little. Together they wake the dots. The working pair changes from child to child.
- After three different tries, the game says why two things might work, using what the child saw. Then the child chooses two at the same time or one at a time. Marc: “You’re trying to do buttons without explaining the thinking behind it.”
- The dots blink a number pattern. Copying it does nothing. A miss brings new numbers.
- The dots turn rainbow colors. Sal calls, and gives one random card in Navigation Bay.
- Nothing mentions the card before Sal calls.

`node jar-test.js` checks the rules on 20,000 made-up children.
