"""Make the private copy of everything waiting for Marc's yes, with four places to start.

    python3 -B ../../../revision/build.py --next jofinale --next flyingpan --next paintings --out BUILD
    python3 -B make.py BUILD OUT

It doesn't touch the play link. Its games have their own names, so they never mix with anyone's saves.
"""
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
FIRST = '<meta charset="utf-8">'
APART = """<script>(()=>{
const who=/^kis-projector-([1-4])$/.exec(window.name),pre='kis-projector:'+(who?who[1]:0)+':';
if(!who)location.replace('../index.html');
for(const f of ['getItem','setItem','removeItem']){const real=Storage.prototype[f];Storage.prototype[f]=function(k,...v){return real.call(this,pre+k,...v)}}
const Channel=window.BroadcastChannel;if(Channel)window.BroadcastChannel=class extends Channel{constructor(name){super(pre+name)}};
})()</script>"""

build, out = Path(sys.argv[1]), Path(sys.argv[2])
(out / "kis").mkdir(parents=True, exist_ok=True)
starts = json.loads((HERE / "starts.json").read_text(encoding="utf8"))
page = (HERE / "index.html").read_text(encoding="utf8")
assert page.count("/*STARTS*/") == 1
(out / "index.html").write_text(page.replace("/*STARTS*/", json.dumps(starts, ensure_ascii=False).replace("</", "<\\/")), encoding="utf8")
for name in ("Station.html", "flight.html"):
    game = (build / name).read_text(encoding="utf8")
    assert game.startswith(FIRST), name
    (out / "kis" / name).write_text(FIRST + APART + game[len(FIRST):], encoding="utf8")
print("made", out)
