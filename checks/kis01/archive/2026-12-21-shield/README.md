# One Shield on the cadet’s own ship

[Design and open questions](../../day-review/SHIP.md#coach-rae-and-the-shield-generator) · [Playable files and SHA-256](files.tsv) · [First integrated builds at bc9a148](https://github.com/christopherfi-dev/galaxy_math_quest/commit/bc9a148524b06581c01fef0e7001a6f83030815d) · [Tests at e79d875](https://github.com/christopherfi-dev/galaxy_math_quest/commit/e79d8756a62a639e7b86d2c995f85633ade2bab8)

The private First Day and Station routes keep their respective saves. Practice uses its own local key `kis-rae-practice-01` and a named ship with all three jobs complete. To take another turn in practice, exit the conversation and choose **New practice**. This control exists only on the practice page. Nothing here publishes to Pages.

Run these commands from `checks/kis01` at the revision containing the revised offer. For building, use the verified Tally client and room image inputs described in the [connected walk](../../connected/README.md). To repeat the tests on the archived files, skip the three build commands. Python needs Playwright and Chromium. No signed-in accounts are required.

```sh
d=archive/2026-12-21-shield
out=$(mktemp -d)
root=$(git rev-parse --show-toplevel)
pin=048902c80877b107cdb98a1eea1c03495ba662db
git -C "$root" show "$pin:docs/tally-demo/index.html" > "$out/tally.html"
git -C "$root" archive "$pin" docs/rooms/img | tar -x -C "$out"
python3 -B connected/pack.py --client "$out/tally.html" --images "$out/docs/rooms/img" --arrival "$out/KIS-First-Day-Shield.html"
python3 -B connected/pack.py --client "$out/tally.html" --images "$out/docs/rooms/img" "$out/KIS-Shield.html"
python3 -B connected/coach-preview.py --client "$out/tally.html" --images "$out/docs/rooms/img" "$out/Coach-Rae.html"
python3 -B archive/verify.py
node --test ../../mechanics/world.test.js connected/*.test.js
python3 -B connected/check.py archive/2026-12-21-display-guide/KIS-First-Day-Displays.html qualify --width 1024 --prior --out "$out/previous"
python3 -B connected/check.py "$d/KIS-First-Day-Shield.html" qualify --width 1024 --out "$out/qualify"
python3 -B connected/check.py "$d/KIS-Shield.html" photos --width 768 --out "$out/photos"
python3 -B connected/coach_test.py "$d/Coach-Rae.html" --out "$out/practice"
```

The [older walk](previous) had no progress notices. [First](first) holds the intermediate pre-review pack. [Qualifying walk](evidence/qualify) records returning to Rae in one session. [Reload walk](evidence/reload) adds two full reloads. Each walk uses real inputs and known answers. The [practice tests](evidence/practice) exercise the same dialog in isolation at 320 × 568, 390 × 664, 768 × 1024 and 1024 × 768. The [coach](evidence/coach-test) and [lesson](evidence/chance-math-tests) folders preserve specialist mock screens and local harnesses. Their HTML files use test data. For actual play use only the three top-level files.

[Shield credit](../../connected/shield-award.js) listens to the existing saves for Shuttle 3, the fourth wave and the first successful grid. Completing or replaying the optional second grid never earns another credit. The part earned, the choice reserved and the part installed are distinct saved states. [Rae](../../connected/coach.js) and [the lesson](../../connected/chance-lesson.js) read the ship’s actual bag. On the first part two red tokens can be changed. If previous choices eventually affect the bag, only eligible red tokens can change, the gold cap and guaranteed final gold still apply, and no other part receives this lesson. Normal changes to future odds from the chosen part still follow the original rules. The lesson previews the change. Going back before a correct second answer keeps the old bag. Success stores the changed bag once, before the cadet decides whether to draw.

## Reading the evidence

[The independent visitor](evidence/visitor/observations.md) saw the [before-feedback build](before-feedback). The original player report is preserved verbatim. See the [comparison with their actual screen](../../day-review/SHIP.md#coach-rae-and-the-shield-generator) before drawing conclusions. [The revised checks](evidence/revised) cover the offer and the clearer retry. The photo regression ran on the earlier wording. The visitor and specialist scripts record their original working paths. Use the portable checks above to repeat play.
