# Tally integration trial | 17 December 2026

**Private candidate for testing.** The playable client is `docs/next/index.html`. The prototype has the same bytes. This branch leaves `docs/index.html`, the standalone demo, the existing server installation and all real accounts unchanged. The candidate is based on the development branch at `8c76c3ec`, with preview 150.6 as the main game and Tally Build 07 as the station. Always test on a separate address. The normal class storage keys are intentionally active.

## What to review

- The game starts and loads the same way as the preview. Tally-specific controls operate inside Tally. The prototype, preview and private server copy resolve room art relative to their own locations. The private test pack adds 30 PNG and JPEG alternatives for older devices.
- A returning cadet keeps a chosen lead. With no saved lead, the station can prioritise local work before a newly available radio clue. A floor tap close to the edge of a blocked grid cell uses a visible neighbouring cell to approach the destination. The integration checks exercise the original stuck position.
- The Hangar question now uses distance and fuel, leaving direction to testimony. The original signal, the current and Ravi’s later message remain distinct. Other open Tally review items still apply.
- The first game with Nok is free. New crew matches do not themselves count as academic work. Earlier class logs containing the old unmarked Nok entry still count once, preserving earned battles. This is a proposed migration policy. The same rule runs in the sketch, the preview, the standalone JavaScript counter and the test PHP counter. Crew and classmate wins remain distinct. The test class uses the server's visibility controls.
- The existing server packaging script now includes the scores handler, both image formats, and the battle component from the actual game selected. The PHP package still needs a private installation and separate test accounts. Never replace a running server's config or data with this folder.

## Repeat the technical checks

Use a full trusted checkout, a current Node runtime, Python with Playwright and a Chromium browser. Supply the local Chromium executable through CHROMIUM if necessary. For the JavaScript browser suites Playwright must be able to launch Chromium. These tests use synthetic saves.

```sh
set -eu
root="$PWD"
c="$root/checks/tally07"
export GMQ_INTEGRATED=1 GAME="$root/docs/next/index.html" GMQ_IMAGES="$root/docs/rooms/img"
npm ci --prefix "$c/php-test" --ignore-scripts
node checks/parse_check.js "$GAME"
node checks/class_update_test.js docs/index.html "$GAME"
node checks/tally_update_test.js docs/index.html "$GAME"
python3 "$c/integration/preview.py"
node "$c/integration/credits.mjs"
run=$(mktemp -d)
mkdir "$run/api"
cp engines/gmq-world/server/api/gmq-world-*.php docs/battle/cards.json "$run/api/"
cd "$run"
for suite in run audit verify discovery independent/verify
do
  node "$c/$suite.cjs" "$GAME"
done
for suite in checkHandlers.js verifyData.js
do
  node "$c/maths/review.cjs" "$GAME" "$suite"
done
python3 "$c/journey.py" "$GAME" 1
python3 "$c/journey.py" "$GAME" 66
node "$c/php-test/test.mjs" "$run/api"
python3 "$c/pair07.py" "$GAME" "$run/api" "$c/table-tests/after.json"
cd "$root"
GMQ_PACKAGE="$run/gmq-test.zip" sh engines/gmq-world/build_test_folder.sh docs/next/index.html
```

Serve only the isolated preview for offline use. The delivered private ZIP additionally includes a byte-identical `preview.html` alongside `play.html` so the first can be tried without sign-in.

## What passed and what remains

The final candidate has Git blob `49e4d36d3d7bd36f18abb7da7434d8bdd8981c7e`. All ten general and seven Tally simulated migrations passed. Packing progress survived even though the open panel closed. The two synthetic journeys finished in different orders. The movement check covered 775 routes, the interactions check 867 assertions and the independent regression scripts 1,442 assertions. The PHP and JavaScript counters agreed on 720 constructed histories. Two synthetic players completed a match through the in-memory PHP API and saw one shared win. This test supplies eligibility and invokes the join API directly. It cannot establish production sign-in, class performance or how an unassisted child plays.

The earlier full inventory run timed out in Tamber and Ossaline. Both passed a focused 24-check replay against the original and candidate. The broad legacy verb run stopped at 8,480 checks and treated the telescope panel as silence. A browser check verified the pictured response to “use eyepiece”. Do not report a complete verb or inventory sweep as green. Test on two school iPads with a representative private class history, a newly eligible player, reconnects, an older browser, a mid-quest save and a full launch. Reconcile any server changes made since the branch was prepared. No deployment, adoption or finding closure is implied.
