# Private classmate game checks

23 December 2026 · KIS-11 · Developer verification with disposable pilots in touch-enabled Chromium. This is a local test. No real pupils, logins, class data, public deployment or physical iPads were involved.

## What a player could do

I repeated the [student and F/G comparison](../../archive/2026-12-23-student/README.md) at publication `973a4518` with the room and launch cases. The version 147.6 student client took a new pilot to its Launch Bay training screen. Its simulated room showed practice for two new pilots and friendly once **either** pilot had done all 15 jobs. The unmodified F/G trial had no training screen in Launch Bay. Typing `battle` produced “Which thing? Tap it in the room.”

I then ran the [private server](../classmates.py) on loopback. Two independent browser profiles walked from the Dock through Navigation Bay to Launch Bay, tapped the training screen, and chose **Battle a classmate**. The [original game server rules](../../../../engines/gmq-world/server/api/gmq-world-live.php) handled the invitations, moves, countdowns, debits and results. The browser kept its station save. The PHP guest adapter used a disposable local directory and the card catalogue in the tested Station file.

In the [practice run](practice.txt), Cadet Comet and Cadet Orbit had no personal cards and no completed jobs. Only [Practice battle](01-beginners.jpg) was offered. Orbit [accepted](02-invite.jpg). Both players started with the same 20-card deck and the standard five-part ship. Their [landscape](03-seat-zero.jpg) and [portrait](04-seat-one.jpg) views showed each ship from its own side. The test chose cards, ordered attacks and allocated hits by tapping the visible game controls, with the usual timers and animations.

Both games recorded the same 27 moves in eight rounds. Neither needed a timeout. Each reported the winner, [Comet](05-end-0.jpg) and [Orbit](05-end-1.jpg) saw the result from their own side, and both [returned to Launch Bay](06-return.jpg) with two battles left and no cards added or lost.

In the [friendly run](friendly.txt), I supplied Comet with a synthetic 15-job save, five fitted parts and two copies of Pebble Popper. Orbit still had no completed jobs. Comet could [invite Orbit to either kind of battle](07-friendly.jpg). Comet saw [all five fitted parts and 13 borrowed cards](08-fitted.jpg), and Orbit saw [the standard ship and 20-card practice deck](09-standard.jpg).

Orbit reloaded after a move, tapped [Back to my battle](10-rejoin.jpg) and resumed the same match without a second debit. After Orbit chose Leave and confirmed, the game [flew Orbit’s ship](11-away.jpg) and recorded a computer move. Comet then confirmed Leave too. Both returned to Launch Bay with two battles left and their collections unchanged. The friendly check ended there. The complete playthrough above used the practice deck.

The [protocol tests](protocol.txt) checked cancellation, declining an invitation, the 14/15 job boundary, both personal decks, fitting five parts, copies of a card, leaving, the computer taking over, an unfinished battle, refunds and earned battles. One check advanced a temporary battle clock past the minute and grace period. HTTP checks also covered the page and sprite allowlist, guest capability marker, and rejection of login, save and cross-site requests.

## Repeating the checks

Use Python 3, Playwright for Python, Chromium and PHP CLI 8 in a checkout with the original world server and room images. From the [revision directory](../README.md), after building the game, run

```sh
out=$(mktemp -d)
python3 -B classmates-tests/protocol.py --directory .
python3 -B classmates-tests/play.py --directory . --out "$out/practice"
python3 -B classmates-tests/play.py --directory . --out "$out/friendly" --friendly
```

Both scripts accept `--php /path/to/php`. The browser tests start their own server on a free loopback port. Each uses a fresh deal, so exact rounds and winners vary. The test logs identify the integrated development files by SHA-256. I repeated the server checks on development file `17ef673c998bf445d6dece82e6a7628649f918689c9133fa55418ed2d37dbb98`. Its only difference in the battle code since the friendly run was an added training-screen note about the fitted ship. The captures show the files identified in the two test logs. Later edits need a new run.

To play by hand, run `python3 -B classmates.py --directory .` and open the printed address in **two separate browser profiles**. A second tab shares the first pilot's save. The server assigns a temporary cadet name when a pilot first enters the room. The page sends a random guest identifier, job and find counts, completed station task flags, fitted tiers, card IDs, starter seed and battle messages. User-entered names, complete saves and award text stay out of the room. The room is a private rehearsal and trusts the pilot's local battle inputs. It has no authentication of its own. Keep the default loopback binding except behind an owner-only authenticated preview.

The pilot's used battle count survives a page reload in local storage. Active live rooms, invitations and matches end with the server process. A running match can be rejoined after a browser reload while the server is running. A static copy still allows computer play. Real devices, the deployed class service and real pupil play remain separate checks.
