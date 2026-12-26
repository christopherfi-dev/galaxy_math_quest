"""KIS must use Tally Station's walking, doors, camera and taps. This compares the code of the two, one function at a time.

Marc, 26 December: "We are supposed to be using the mechanics from Tally demo for everything."
Usage: same.py [Station.html]. It fails when a function differs from the Tally demo and isn't listed below, or when a listed
difference has changed. If it fails, put Tally's version back. If KIS truly needs to differ, film both stations doing the
same thing first, then give the reason and the new code here.
"""
import hashlib, re, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve()
TALLY = "0b16759d4865b391c77d661964870f64a24a0b96"  # docs/tally-demo/index.html, as published for the class
KIS = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE.parents[1] / "Station.html"
DIFFERENT = {
    "findPath": ("Tries the exact spot first, so the cadet can leave a tight corner beside a crate", "8329236944"),
    "wholeWay": ("Part of findPath", "e255cff069"),
    "nearSquares": ("Part of findPath", "00f2d07161"),
    "gridPath": ("Part of findPath: Tally's own path search", "130a9f645c"),
    "bgSrc": ("Loads the KIS paintings", "7f6188eafb"),
    "sprSrc": ("Loads the KIS objects", "d32b369243"),
    "buildRoom": ("A sliding door can follow a painted frame", "9419b47194"),
    "drawAll": ("The Shield Bay robot glides on wheels, without Tally's bobbing", "ba6080ccf1"),
    "tick": ("The robot skips a step that would put it inside furniture", "5f8b2fc356"),
    "onTap": ("A tap can follow an object's outline, and an object behind the robot can still be tapped", "0f518f0934"),
    "goThrough": ("Same slide and timing. The people in the next room are in place before it slides in", "6986306c73"),
    "kisPassage": ("Part of goThrough", "bdb2930e14"),
    "stationFrame": ("Leftovers of an upright view that is switched off", "11823201bc"),
    "stationControls": ("Leftovers of the same view", "edb4cc8031"),
    "setMates": ("Adults are taller than cadets", "d264433704"),
    "drawMates": ("Adults are taller, the next room's people show early, and a name never covers the cadet", "4a701d5b8a"),
}


def functions(text):
    assert text.count("GMQRoomsMake = function") + text.count("function GMQRoomsMake") == 1
    lines = text[re.search(r"GMQRoomsMake = function|function GMQRoomsMake", text).start():].split("\n")
    out, i = {}, 1
    while i < len(lines) and not lines[i].startswith("};"):
        m = re.match(r"(  |)function (\w+)\(", lines[i])
        if m:
            j = i + 1
            if lines[i].count("{") != lines[i].count("}"):
                while not lines[j].startswith(m[1] + "}") and not lines[j].startswith("  function "): j += 1
                if lines[j].startswith(m[1] + "}"): j += 1
            out[m[2]] = "\n".join(lines[i:j]); i = j
        else: i += 1
    return out


published = subprocess.run(["git", "cat-file", "blob", TALLY], cwd=HERE.parent, capture_output=True, text=True)
assert not published.returncode, "Get the published Tally first: git fetch origin claude/trusting-edison-vl78nc"
tally, kis = functions(published.stdout), functions(KIS.read_text())
assert len(tally) > 60, len(tally)
faults, same = [], 0
for name in sorted(tally.keys() | kis.keys()):
    if tally.get(name) == kis.get(name): same += 1; continue
    mark = hashlib.sha256((tally.get(name, "") + "\0" + kis.get(name, "")).encode()).hexdigest()[:10]
    reason, known = DIFFERENT.get(name, ("NOT LISTED", ""))
    if mark != known: faults.append(name)
    print(f"{'ok ' if mark == known else 'NEW'} {name} {mark} · {reason}")
print(f"{same} functions are the same as Tally's, {len(DIFFERENT)} listed differences")
print("PASS" if not faults else f"FAIL {faults}")
sys.exit(bool(faults))
