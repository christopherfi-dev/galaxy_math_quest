"""Check an archived deliverable list against the files at the checked-out revision."""
import csv
import hashlib
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[3]
bad = []
n = 0
for table in sys.argv[1:] or sorted(Path(__file__).parent.glob("*/files.tsv")):
    with open(table, encoding="utf-8") as f:
        for row in csv.DictReader(f, delimiter="\t"):
            path = root / row["Repository path"]
            if not path.is_file() or hashlib.sha256(path.read_bytes()).hexdigest() != row["SHA256"]:
                bad.append(row["Download"])
            n += 1
if not n or bad:
    raise SystemExit(f"{n} entries, mismatched files: {bad}")
print(f"Verified {n} archived deliverables")
