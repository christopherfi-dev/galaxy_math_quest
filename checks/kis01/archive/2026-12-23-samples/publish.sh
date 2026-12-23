#!/usr/bin/env bash
# From repository root, pass one release file, the expected old Pages blob and a commit message.
# Updates only the separate samples test copy. Fetch into a specific remote ref even for sparse clones.
set -euo pipefail
branch=claude/trusting-edison-vl78nc
git fetch origin "refs/heads/$branch:refs/remotes/origin/$branch"
parent=$(git rev-parse "origin/$branch")
dir=$(mktemp -d)
trap 'rm -f "$dir/index" "$dir/index.lock"; rmdir "$dir"' EXIT
export GIT_INDEX_FILE="$dir/index"
page=docs/kis-dev/samples/index.html
previous=$(git ls-tree "$parent" "$page" |cut -f1|cut -d' ' -f3)
test "$previous" = "$2"
git read-tree "$parent"
hash=$(git hash-object -w "$1")
git update-index --add --cacheinfo 100644,"$hash","$page"
tree=$(git write-tree --missing-ok)
test "$(git diff --name-only "$parent" "$tree")" = "$page"
commit=$(git commit-tree "$tree" -p "$parent" -m "$3")
git push origin "$commit:refs/heads/$branch"
git ls-remote origin refs/heads/"$branch"
echo "$commit $hash"
