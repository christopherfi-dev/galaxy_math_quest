# Tally Station Build 07

This review branch starts at `d805edcf1956abf2e914f050da5304bbbbb9d1c6`. The seven client patches and the server patch are already applied. The tested client Git blob is `807f9ee15d7151843de7e0cd8b6ce056946a1639`.

## Review the game

Serve the repository’s `docs` directory on an isolated local origin and open `/tally-demo/`. Use a fresh browser profile. The demo shares local save keys with earlier versions on the same origin.

- [Tally demo](../../docs/tally-demo/index.html) includes the movement, inventory, object interactions, logbook, greenhouse, shared food supply, rescue and Common Room changes. It is a standalone station demo. Do not replace the integrated game with this file.
- After the rescue, the cadet can talk to Nok, Ada, Ravi and Teo, play with earned cards, leave, or return to a saved match. The first game with Nok is free. The other completed crew games use the existing allowance. The optional keepsake puzzle remains accessible.
- Use the existing cadet name, such as **Cadet Stacy**, for nearby classmates, invitations, games and scores. Keep classmate and crew wins separate. The names setting and scoreboard switch still apply.
- The [server changes](../../engines/gmq-world/server/api/) are in gmq-world-api.php, gmq-world-count.php and the new gmq-world-tally.php. The class comes from the signed-in session. Both live reports must agree on the winner. Crew totals use the saved game log. Neither total should be used for assessment.
- The pending group illustration goes in `docs/rooms/img/rescue-08-one-more-game.png`. The invitation uses the existing room until that file arrives.

## What still needs checking

On two actual iPads, use a private test server and disposable accounts. Check sign-in, the point at which a fresh cadet qualifies to use earned cards, invitations, reconnecting and identical standings on both screens. For this trial only, insert `<meta name="trail-demo-gmq-api" content="/api/gmq-world-api.php">` after the charset tag in a separate served copy, using the test API’s actual same-origin path. The demo defaults to local play. No server deployment is part of this branch.

Review the integrated game’s current battle code and server revision before porting. The full class board reads retained match logs. Check response time with representative class history. Crew totals depend on saved client progress. The test class used generated accounts and gave both players the station eligibility they needed for an earned-card match.

## Reproduce the checks

Use Node 20 or later and Python 3 with Playwright and Chromium installed. Set CHROMIUM if using a separate browser executable. Run from the repository root. The temporary directory keeps generated reports and screenshots out of the checkout.

```sh
set -e
export GAME="$PWD/docs/tally-demo/index.html"
export GMQ_IMAGES="$PWD/docs/rooms/img"
export PYTHONDONTWRITEBYTECODE=1
CHECKS="$PWD/checks/tally07"
RUN=$(mktemp -d)
mkdir "$RUN/api"
cp engines/gmq-world/server/api/gmq-world-*.php "$RUN/api/"
cp docs/battle/cards.json "$RUN/api/"
npm ci --prefix "$CHECKS/php-test"
cd "$RUN"
for suite in run audit verify discovery independent/verify
do
  node "$CHECKS/$suite.cjs" "$GAME"
done
for suite in checkHandlers.js verifyData.js
do
  node "$CHECKS/maths/review.cjs" "$GAME" "$suite"
done
python "$CHECKS/independent/touch.py" "$GAME"
python "$CHECKS/journey.py" "$GAME" 1
python "$CHECKS/journey.py" "$GAME" 66
node "$CHECKS/table-tests/style.cjs" "$GAME"
for suite in stand chat mop crew pending legacy live
do
  python "$CHECKS/table-tests/$suite.py" "$GAME"
done
node "$CHECKS/php-test/test.mjs" "$RUN/api"
python "$CHECKS/pair07.py" "$GAME" "$RUN/api" "$CHECKS/table-tests/after.json"
```

The [independent table review](table-tests/README.md) documents the earlier candidate. Its checks were rerun against the final client. The journey scripts use generated answers and place the cadet directly in rooms. The two-client check uses an in-memory PHP service, scripted sessions and engine-selected moves. The final run replayed 30 moves and both accounts credited Mai with one win. These tests leave real-device play and classroom comprehension open.
