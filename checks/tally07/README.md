# Tally Station Build 07 with the December 17 art batch

This review branch starts at `d805edcf1956abf2e914f050da5304bbbbb9d1c6`. The seven client patches and the server patch are already applied. The original Build 07 commit is `f4f78e3eb0727c27ec0b86287c24d572092511e2`. The first artwork update was `1648dd64`. The illustrated rescue client Git blob is `42c598ea6c2a348662f669677b69e2afe41256ba`.

## Review log

[Read and update the Tally review log](REVIEW_LOG.md) before and after a review or fix. Reuse the finding ID, include the build and evidence, and record any outstanding device or classroom checks. Keep reports from automated tests separate from observations of children playing.

[Start or resume a Tally role](roles/README.md) · [Copy a starter for a new thread](roles/STARTERS.md) · [Current handoff](roles/STATE.md)

## Review the game

Serve the repository’s `docs` directory on an isolated local origin and open `/tally-demo/`. Use a fresh browser profile. The demo shares local save keys with earlier versions on the same origin.

- [Tally demo](../../docs/tally-demo/index.html) includes the movement, inventory, object interactions, logbook, greenhouse, shared food supply, rescue and Common Room changes. It is a standalone station demo. Do not replace the integrated game with this file.
- After the rescue, the cadet can talk to Nok, Ada, Ravi and Teo, play with earned cards, leave, or return to a saved match. The first game with Nok is free. The other completed crew games use the existing allowance. The optional keepsake puzzle remains accessible.
- Use the existing cadet name, such as **Cadet Stacy**, for nearby classmates, invitations, games and scores. Keep classmate and crew wins separate. The names setting and scoreboard switch still apply.
- The [server changes](../../engines/gmq-world/server/api/) are in gmq-world-api.php, gmq-world-count.php and the new gmq-world-tally.php. The class comes from the signed-in session. Both live reports must agree on the winner. Crew totals use the saved game log. Neither total should be used for assessment.
- The [art folder](../../docs/rooms/img/tally/) contains 30 WebP files, 13 JPEG scenes and four transparent PNG props. Keep that directory beside the other room art when staging. [Asset index](Tally-art.md) lists the exact files and their uses. Use a local HTTP server so the browser can read the pose sheets on the same origin.
- The telescope offers eight directions with three separately illustrated distances each. The route question uses only the three original choices. The left Entry Hall frame opens the group photo. After the rescue the room shows the distant view of the game, and the table opens the closer view. The code reads the conversation and seated figures from their pose sheets.
- All seven rescue scenes use the new paintings in the flight and its replay. Pedal the Common Room bike to discover the five films in order. Previous and Next revisit unlocked films. A new film still requires pedalling. Nok appears on the wall screen before the rescue and beside her scoreboard.
- In the original client, Chromium 131 rendered 12-pixel packing tally inputs that rejected entries on two test routes. A minimum 44-pixel height and an explicit font and line height fixed both routes in the demo. The packing rules and rewards are unchanged.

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
python "$CHECKS/story-art.py" "$(dirname "$(dirname "$GAME")")"
python "$CHECKS/art-check.py" "$(dirname "$(dirname "$GAME")")"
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
