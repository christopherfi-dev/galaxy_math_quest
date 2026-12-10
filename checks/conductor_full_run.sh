#!/bin/bash
# Full run in three lanes, on a detached worktree. Args: worktree dir, log dir.
W=$1; L=$2; cd "$W"; export NODE_PATH=/opt/node-tools/node_modules
ls checks/*_test.js | grep -v -E 'bigworld_|trade_market_test|battle_page_test|battle_cards_page_test|class_update_test|/stardust_test.js' > $L/tests.txt
lane() { n=$1; shift; for t in "$@"; do b=$(basename $t .js); s=$(date +%s); to=1200; case $b in tally_guide_test) to=3600;; esac; timeout $to node $t > $L/$b.log 2>&1; rc=$?; echo "$rc $b $(( $(date +%s)-s ))s" >> $L/lane$n.txt; done; echo done >> $L/lane$n.txt; }
mapfile -t T < <(grep -v tally_guide_test $L/tests.txt)
A=(); B=(); C=(); i=0; for t in "${T[@]}"; do case $((i%3)) in 0) A+=($t);; 1) B+=($t);; 2) C+=($t);; esac; i=$((i+1)); done
lane 1 "${A[@]}" & lane 2 "${B[@]}" & lane 3 "${C[@]}" & lane 4 $(grep tally_guide_test $L/tests.txt) & wait
for p in checks/*_check.py; do b=$(basename $p .py); timeout 600 python3 $p > $L/py_$b.log 2>&1; echo "$? $b" >> $L/py.txt; done
for j in checks/*_check.js; do b=$(basename $j .js); timeout 600 node $j > $L/js_$b.log 2>&1; echo "$? $b" >> $L/jschk.txt; done
node checks/class_update_test.js docs/index.html prototypes/kis_station_sketch.html > $L/class_update_classlink.log 2>&1; echo "$? class_update classlink" >> $L/extra.txt
node checks/class_update_test.js docs/next/index.html prototypes/kis_station_sketch.html > $L/class_update_preview.log 2>&1; echo "$? class_update preview" >> $L/extra.txt
echo ALLDONE >> $L/extra.txt
