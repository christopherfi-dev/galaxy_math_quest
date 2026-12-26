#!/bin/bash
set -o pipefail
cd @WORK@/kx; @PY@ -B allrooms.py 3000 400 | tee /dev/stderr | grep -q "TOTAL 0 new"
