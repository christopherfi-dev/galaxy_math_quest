#!/usr/bin/env bash
# Run the checks used on 26 December. Usage: run.sh NEW_FOLDER ['name pattern']
# Example: run.sh /tmp/kis-checks '^(tally|cards-land|walk-land)'. With no pattern it runs all of them, in about two hours.
# It needs Python with playwright and pillow, Node, and Chromium. Set PY and CHROME if they aren't in the usual places.
# It uses ports 3000, 3100 and 3202 on this computer, and never the class game or real saves.
set -euo pipefail
cd "$(dirname "$0")"; HERE=$PWD; REPO=$(git rev-parse --show-toplevel)
PAGES=origin/claude/trusting-edison-vl78nc
[ $# -ge 1 ] || { sed -n 2,6p run.sh; exit 2; }
[ ! -e "$1" ] || { echo "$1 already exists. Give a new folder." >&2; exit 2; }
git rev-parse -q --verify "$PAGES" >/dev/null || { echo "First: git fetch origin claude/trusting-edison-vl78nc:refs/remotes/$PAGES" >&2; exit 2; }
git cat-file -e 51bfa388^{commit} 2>/dev/null || { echo "This copy is missing older versions. First: git fetch --deepen=300 origin codex/tally-build-07" >&2; exit 2; }
mkdir -p "$1"; WORK=$(cd "$1" && pwd); PATTERN=${2:-.}
PY=$(command -v "${PY:-python3}"); CHROME=${CHROME:-$(command -v chromium || echo /opt/pw-browsers/chromium)}

cp -r play kx queue.txt "$WORK"
mkdir "$WORK/play/classmates-tests"; cp ../classmates-tests/move.js "$WORK/play/classmates-tests"
grep -rlE '@(WORK|REPO|CHROME|PY)@' "$WORK" | xargs sed -i "s#@WORK@#$WORK#g; s#@REPO@#$REPO#g; s#@CHROME@#$CHROME#g; s#@PY@#$PY#g"
grep -oh "$WORK/out/[a-z0-9-]*" "$WORK/queue.txt" | sort -u | xargs mkdir -p
mkdir -p "$WORK"/{bin,b11,site,l8,nosurvey,kx/old}; ln -s "$CHROME" "$WORK/bin/chromium"; export PATH="$WORK/bin:$PATH"

# Earlier versions of the game, for the checks that open an old save.
old() { git show "$1:checks/kis01/revision/Station.html" > "$WORK/$2"; }
old 34302cdb prelaunch.html; old 1c87efc9 prelast.html; old 1c87efc9 kx/old/Station.html
old 51bfa388 nosurvey/Station.html; old 0cc82c6d st.html; old d7e1e70a preaudit.html

cd ..   # revision/
# Building the game again must give exactly the saved one.
"$PY" -B build.py --out "$WORK/b11" > "$WORK/build.log"
cmp "$WORK/b11/Station.html" Station.html && cmp "$WORK/b11/flight.html" flight.html
# The published site, with this build at the address Marc plays.
(cd "$REPO" && git archive "$PAGES" docs) | tar -x -C "$WORK/site"
mv "$WORK/site/docs" "$WORK/site/galaxy_math_quest"
"$PY" -B ../archive/2026-12-23-h/page.py --out "$WORK/site/galaxy_math_quest/kis-dev/rooms" > "$WORK/page.log"

"$PY" -B classmates.py --directory . --port 3000 > "$WORK/3000.log" 2>&1 & A=$!
"$PY" -B classmates.py --directory "$WORK/b11" --port 3202 > "$WORK/3202.log" 2>&1 & B=$!
"$PY" -m http.server 3100 --bind 127.0.0.1 --directory "$WORK/site" > "$WORK/3100.log" 2>&1 & C=$!
trap 'kill $A $B $C $(pgrep -P $$) 2>/dev/null' EXIT  # stopping the script stops the checks too
sleep 3; kill -0 $A && kill -0 $B && kill -0 $C || { tail -n 2 "$WORK"/3*.log; exit 1; }

grep -E "$PATTERN" "$WORK/queue.txt" > "$WORK/now.txt" || { echo "No check has that name." >&2; exit 2; }
echo "$(wc -l < "$WORK/now.txt") checks. Results: $WORK/result.txt"
export WORK REPO
xargs -d '\n' -P "${JOBS:-3}" -I{} bash -c 'n="${1%%|*}"; c="${1#*|}"; [ "$n" = world ] && cd "$REPO"
  timeout 900 bash -c "$c" > "$WORK/out/$n.log" 2>&1; echo "$n exit $?" | tee -a "$WORK/result.txt"' _ {} < "$WORK/now.txt" || true
echo "$(grep -c "exit 0$" "$WORK/result.txt") passed"; ! grep -v "exit 0$" "$WORK/result.txt"
