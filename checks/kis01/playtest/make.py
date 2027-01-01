"""Make the private playtest folder: the player screen, and the frozen game with one small script in front.

    python3 -B make.py OUT

The script gives each player their own saves. Nothing else in the game changes, and make.py checks that.
The game sits in kis/ because at /Station.html it would skip the opening story.
"""
import hashlib
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
GAME = {"Station.html": "456b70c2cb1750fdcf2c74d46a1b054023e054501d9d13ddcfd371326d01499c",
        "flight.html": "c8829f29850a4bad30b3f887f008ac24c56fbb5a2486ee5232d4deaccb6384a8"}
FIRST = '<meta charset="utf-8">'
# Also keeps the game from asking another open tab for a save that belongs to someone else.
APART = """<script>(()=>{
const who=/^kis-player-([1-6])$/.exec(window.name),pre='kis-playtest:'+(who?who[1]:0)+':';
if(!who)location.replace('../index.html');
for(const f of ['getItem','setItem','removeItem']){const real=Storage.prototype[f];Storage.prototype[f]=function(k,...v){return real.call(this,pre+k,...v)}}
const Channel=window.BroadcastChannel;if(Channel)window.BroadcastChannel=class extends Channel{constructor(name){super(pre+name)}};
})()</script>"""

out = Path(sys.argv[1])
(out / "kis").mkdir(parents=True, exist_ok=True)
for name, want in GAME.items():
    raw = (HERE.parent / "revision" / name).read_bytes()
    assert hashlib.sha256(raw).hexdigest() == want, name + " is not the frozen build"
    page = raw.decode("utf8")
    assert page.startswith(FIRST), name
    made = FIRST + APART + page[len(FIRST):]
    assert made.replace(APART, "", 1) == page
    (out / "kis" / name).write_bytes(made.encode("utf8"))
    print(name, len(made.encode("utf8")))
    if name == "Station.html":  # how much script and style there is, for the loading bar
        size = sum(len(m[1].encode("utf-16-le")) // 2 for m in re.finditer(r"<(?:script|style)\b[^>]*>(.*?)</(?:script|style)>", made, re.S))
first = (HERE / "index.html").read_text(encoding="utf8")
assert first.count("SIZE=/*SIZE*/0") == 1
(out / "index.html").write_text(first.replace("SIZE=/*SIZE*/0", f"SIZE={size}"), encoding="utf8")
