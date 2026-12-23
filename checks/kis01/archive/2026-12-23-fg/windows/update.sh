#!/usr/bin/env bash
# Only replace the reviewed F/G guest. Fail if someone has changed it.
set -euo pipefail
cd "$(dirname "$0")"/..
branch=claude/trusting-edison-vl78nc
parent=$(git rev-parse "origin/$branch")
test "$(git ls-remote origin "refs/heads/$branch" | cut -f1)" = "$parent"
page=docs/kis-dev/fg/index.html
test "$(git rev-parse "$parent:$page")" = b1bfd75e9dd20e36598e69cea4deca75fa8b0757
hash=$(git hash-object Station.html)
test "$(git rev-parse HEAD:checks/kis01/archive/2026-12-23-fg/Station.html)" = "$hash"
dir=$(mktemp -d)
trap 'rm -f "$dir/index" "$dir/index.lock"; rmdir "$dir"' EXIT
export GIT_INDEX_FILE="$dir/index"
cd "$(git rev-parse --show-toplevel)"
git read-tree "$parent"
git update-index --cacheinfo 100644,"$hash","$page"
tree=$(git write-tree --missing-ok)
test "$(git diff --name-only "$parent" "$tree")" = "$page"
commit=$(git commit-tree "$tree" -p "$parent" -m "Fit Shield Bay and add the view of home to the F/G guest only")
git push origin "$commit:refs/heads/$branch"
test "$(git ls-remote origin "refs/heads/$branch" | cut -f1)" = "$commit"
git diff --name-only "$parent" "$commit"
git show "$commit:$page" | sha256sum
echo "$commit $hash"
