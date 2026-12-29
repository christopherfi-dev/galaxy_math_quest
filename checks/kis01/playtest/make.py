"""Make the private playtest folder: the player screen, and the frozen game with one small script in front.

    python3 -B make.py OUT

The script gives each player their own saves. Nothing else in the game changes, and make.py checks that.
The game sits in kis/ because at /Station.html it would skip the opening story.
"""
import hashlib
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
GAME = {"Station.html": "e28addc6dff11270343d2bb190a97caa56b6cc1b95dfcbf492cb52f1ad7206ae",
        "flight.html": "21ee52fd2b7bd86bba5d06b000a5f015bb0aa2a2fb16cac8fa1e34ea97931105"}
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
(out / "index.html").write_text((HERE / "index.html").read_text(encoding="utf8"), encoding="utf8")
for name, want in GAME.items():
    raw = (HERE.parent / "revision" / name).read_bytes()
    assert hashlib.sha256(raw).hexdigest() == want, name + " is not the frozen build"
    page = raw.decode("utf8")
    assert page.startswith(FIRST), name
    made = FIRST + APART + page[len(FIRST):]
    assert made.replace(APART, "", 1) == page
    (out / "kis" / name).write_bytes(made.encode("utf8"))
    print(name, len(made.encode("utf8")))
