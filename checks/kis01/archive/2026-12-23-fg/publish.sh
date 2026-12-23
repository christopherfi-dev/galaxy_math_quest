#!/usr/bin/env bash
# One-time creation of Marc's separate F/G guest. Refuse to overwrite a route.
set -euo pipefail
cd "$(dirname "$0")"
branch=claude/trusting-edison-vl78nc
parent=$(git rev-parse "origin/$branch")
test "$(git ls-remote origin "refs/heads/$branch" | cut -f1)" = "$parent"
test -z "$(git ls-tree "$parent" -- :/docs/kis-dev/fg)"
test "$(git rev-parse HEAD:checks/kis01/archive/2026-12-23-fg/Station.html)" = "$(git hash-object Station.html)"
dir=$(mktemp -d)
trap 'rm -f "$dir/index" "$dir/index.lock"; rmdir "$dir"' EXIT
export GIT_INDEX_FILE="$dir/index"
page=docs/kis-dev/fg/index.html
hash=$(git hash-object -w Station.html)
cd "$(git rev-parse --show-toplevel)"
git read-tree "$parent"
git update-index --add --cacheinfo 100644,"$hash","$page"
tree=$(git write-tree --missing-ok)
test "$(git diff --name-only "$parent" "$tree")" = "$page"
commit=$(git commit-tree "$tree" -p "$parent" -m "Publish just the F and G guest at kis-dev/fg")
git push origin "$commit:refs/heads/$branch"
test "$(git ls-remote origin "refs/heads/$branch" | cut -f1)" = "$commit"
git diff --name-only "$parent" "$commit"
git show "$commit:$page" | sha256sum
echo "$commit $hash"
