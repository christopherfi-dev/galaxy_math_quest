#!/usr/bin/env bash
# Put the phone copy at docs/kis-dev/rooms/ on the Pages branch. Touch nothing else.
# Usage: publish.sh "commit message"
set -euo pipefail
cd "$(dirname "$0")"
branch=claude/trusting-edison-vl78nc
git fetch -q origin "$branch"
parent=$(git rev-parse FETCH_HEAD)
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
python3 -B page.py --out "$dir/rooms"
export GIT_INDEX_FILE="$dir/index"
cd "$(git rev-parse --show-toplevel)"
git read-tree "$parent"
for name in index.html flight.html; do
  git update-index --add --cacheinfo "100644,$(git hash-object -w "$dir/rooms/$name"),docs/kis-dev/rooms/$name"
done
tree=$(git write-tree)
# Stop if anything outside the one test page would change.
if git diff --name-only "$parent" "$tree" | grep -v '^docs/kis-dev/rooms/'; then
  echo "Other files would change. Nothing was pushed." >&2; exit 1
fi
commit=$(git commit-tree "$tree" -p "$parent" -m "$1")
git push origin "$commit:refs/heads/$branch"
test "$(git ls-remote origin "refs/heads/$branch" | cut -f1)" = "$commit"
git diff --stat "$parent" "$commit"
echo "$commit"
