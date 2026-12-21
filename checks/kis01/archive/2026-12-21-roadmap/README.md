# KIS readiness evidence · 21 December 2026

[Current roadmap](../../ROADMAP.md) · [Source reviewed at 0aaa853](https://github.com/christopherfi-dev/galaxy_math_quest/tree/0aaa8534ec6576fe20871bc76c89c6457b8404ba/checks/kis01) · [Exact guest files](../2026-12-21-card-draw/files.tsv) · [Release reference](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html)

This review changed tests and records. It left the playables and real saves untouched. The [inventory and older save probe](probe.cjs) reads the two archived walking guests. Their only differences are the two storage key prefixes. Both begin from the same opening with empty storage. The 15 named jobs each have one location. Being present in a room says nothing about the progress or card the job saves. [Output](probe.log).

## Independent source review

Audit checked the actual guest against the earlier release. In KIS 07 [a job](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L2376-L2397) saves a log and calls [stationCard](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L9857-L9861). Previously earned starter cards are recognised by task or older reason. Preserve those identifiers if a job changes rooms. A child's card book is distinct from the ship part. A chart scanned at the [guest desk](../../discoveries/story.js#L138-L139) marks the map. It does not open a class battle or launch the ship.

The [new Shield](../../connected/shield-award.js) stores its reservation in `kisShield.choice`. The [release](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L4532-L4549) uses `kisDraws.Shield`. We reproduced the auditor’s counterexample using disposable data. Give the guest a completed old Shield record with a reserved Nova but no installation. If passed through unchanged, it reads no choice and would permit a new one. There is no direct import today. This is a migration risk. No real Nova was lost. A future migration must resume the original result, keep the original number of rolls, avoid duplicate cards and honour earlier confirmations.

## Scripted checks

The [Standard route](standard.log) earned the three marks with known answers, skipped the chance lesson, took Standard and chose Later. Reload returned to the same reservation through Rae. Adding it once produced [the field](standard/1024-protected-ship.jpg) and [1 of 5 in My ship](standard/1024-my-ship.jpg). The deck did not change when choosing or adding a part.

The [second route](early.log) checked the point of credit and counted deck cards and log rows before any equipment choice. The shield was already full after Send energy. Leaving before Test shield and reloading preserved [one mark](early/1024-shield-1-of-3.jpg). The fourth wave and first successful grid made three. The second grid remained optional. The route included the probability challenge, draw, Later and installation. Both runs were offline Chromium touch simulations at 1024 × 768 with fresh storage.

Run from `checks/kis01` at the revision containing this review. Use Python Playwright, Chromium and Node.

```sh
out=$(mktemp -d)
game=archive/2026-12-21-card-draw/KIS-First-Day-Shield.html
node archive/2026-12-21-roadmap/probe.cjs
python3 -B connected/check.py "$game" qualify --standard --width 1024 --out "$out/standard"
python3 -B connected/check.py "$game" qualify --leave-before-test --width 1024 --out "$out/early"
python3 -B day-review/first-look/play.py "$game" "$out/visitor" 1024 768
```

The last command is interactive. It accepts screenshot coordinates. Give a fresh player only the opening and the ordinary controls. Do not send the archive or this review.
