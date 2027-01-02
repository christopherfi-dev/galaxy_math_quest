"""Marc's private copy of Voltara: the first night, and KIS Station's steps, menu and Bag.

    python3 -B ../../../checks/kis01/revision/build.py --next voltarakis --out BUILD
    python3 -B add.py BUILD
    python3 -B private.py BUILD OUT

Only Voltara is in it, so it opens fast on a phone. Its saves have their own names and never mix with anyone's game.
The class log-in is taken out, so this copy can't reach the class server. Nothing here goes on the children's link.
private/starts.json holds the three starting points. They are made with a test cadet: no child's save is in them.
"""
from pathlib import Path
import json, re, shutil, sys

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
FIRST = '<meta charset="utf-8">'
APART = """<script>(()=>{
const who=/^kis-voltara-([123])$/.exec(window.name);if(!who)return location.replace('../index.html');
const pre='kis-voltara:'+who[1]+':';
for(const f of ['getItem','setItem','removeItem']){const real=Storage.prototype[f];Storage.prototype[f]=function(k,...v){return real.call(this,pre+k,...v)}}
const Channel=window.BroadcastChannel;if(Channel)window.BroadcastChannel=class extends Channel{constructor(name){super(pre+name)}};
})()</script>"""
STATION = """<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Only Voltara</title><meta name="viewport" content="width=device-width,initial-scale=1">
<style>html,body{margin:0;height:100%;background:#05051c;color:#fff;font:600 21px/1.4 system-ui,sans-serif}main{min-height:100%;display:grid;place-content:center;justify-items:center;gap:20px;padding:24px;text-align:center}p{margin:0;max-width:26em}button{font:700 20px/1.2 system-ui,sans-serif;min-height:56px;padding:10px 24px;border:0;border-radius:14px;background:#ffcf5a;color:#1b1640}</style></head>
<body><main><p>This private copy is only Voltara. KIS Station isn’t in it.</p><button type="button" id="back">Back to the starts</button></main><script>document.getElementById('back').onclick=()=>parent.location.reload()</script></body></html>"""

build, out = Path(sys.argv[1]), Path(sys.argv[2])
game = (build / "flight.html").read_text(encoding="utf8")
assert game.startswith(FIRST) and "function vFirstNight" in game, "run add.py on this build first"
game, n = re.subn(r"\n<style>\n#kisClass\{(?:(?!</style>).)*</style>\n<script>(?:(?!</script>).)*kisClass\.start\('https://[^']*'\);\n</script>", "", game, flags=re.S)
assert n == 1, "the class log-in looks different now"
game, n = re.subn(r"connect-src https://[^\"; ]+", "connect-src 'none'", game)
assert n == 1 and "constraintlayer" not in game and not re.search(r"\bkisClass\b", game)
shutil.rmtree(out, ignore_errors=True)
art = out / "game/rooms/img"
art.mkdir(parents=True)
(out / "game/flight.html").write_text(FIRST + APART + game[len(FIRST):], encoding="utf8")
(out / "game/Station.html").write_text(STATION, encoding="utf8")
for p in sorted((ROOT / "docs/rooms/img").glob("cadet_5_*")):      # the test cadet's pictures; the PNGs are asked for only before the page knows it can use WebP
    if p.suffix == ".webp" or "walk" not in p.name:
        shutil.copy(p, art)
things = art / "things"
things.mkdir()
for p in sorted((ROOT / "docs/rooms/img/things").glob("travel_*.webp")):      # pictures for the Bag
    shutil.copy(p, things)
for p in (HERE / "private").glob("*.webp"):
    shutil.copy(p, out)
page = (HERE / "private/index.html").read_text(encoding="utf8")
assert page.count("/*STARTS*/") == 1
starts = json.loads((HERE / "private/starts.json").read_text(encoding="utf8"))
(out / "index.html").write_text(page.replace("/*STARTS*/", json.dumps(starts, ensure_ascii=False).replace("</", "<\\/")), encoding="utf8")
print("made", out, "with" if "function vKis" in game else "without", "KIS's steps, menu and Bag,", sum(1 for p in out.rglob("*") if p.is_file()), "files,", round(sum(p.stat().st_size for p in out.rglob("*") if p.is_file()) / 1e6, 1), "MB")
