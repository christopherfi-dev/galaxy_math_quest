"""Make the private copy of everything waiting for Marc's yes, with places to start.

    python3 -B ../../../revision/build.py --out BUILD --next fromtalk --next onebag --next painted
    python3 -B make.py BUILD OUT

It doesn't touch the play link. Its games have their own names, so they never mix with anyone's saves.
The class log-in is taken out, so this copy can't reach the class server.
KIS Station, Tally Station, Voltara and space have their pictures here. The other places don't.
"""
import base64
import json
import re
import shutil
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
IMG = HERE.parents[4] / "docs/rooms/img"
FIRST = '<meta charset="utf-8">'
APART = """<script>(()=>{
const who=/^kis-projector-([1-9]|1[0-6])$/.exec(window.name),pre='kis-projector:'+(who?who[1]:0)+':';
if(!who)location.replace('../index.html');
for(const f of ['getItem','setItem','removeItem']){const real=Storage.prototype[f];Storage.prototype[f]=function(k,...v){return real.call(this,pre+k,...v)}}
const Channel=window.BroadcastChannel;if(Channel)window.BroadcastChannel=class extends Channel{constructor(name){super(pre+name)}};
// Only the small webp of each painting travels with the copy. The little pictures are in the start page; the rooms are files beside this page.
const here=t=>typeof t==='string'&&t.includes('rooms/img/')?t.replace(/rooms\\/img\\/((?:things\\/)?[\\w-]+?)(_2360|_1180)?\\.(?:png|jpg|webp)/g,(all,name,size)=>parent.PICTURES[name+=size?'_1180':'']||'rooms/img/'+name+'.webp'):t;
const wrap=(type,name)=>{const d=Object.getOwnPropertyDescriptor(type.prototype,name);Object.defineProperty(type.prototype,name,{...d,set(v){d.set.call(this,here(v))}})};
wrap(HTMLImageElement,'src');wrap(Element,'innerHTML');
for(const [f,at] of [['setAttribute',1],['setAttributeNS',2],['insertAdjacentHTML',1]]){const real=Element.prototype[f];Element.prototype[f]=function(...a){a[at]=here(a[at]);return real.apply(this,a)}}
})()</script>"""
# The pictures travel beside the pages, so each page looks for them in its own folder.
BESIDE = {
    "Station.html": ("(/\\/kis-play\\/kis\\//.test(location.pathname) ? '../../' : '../') + name", "name"),
    "flight.html": ("(/\\/kis-play\\/kis\\//.test(location.pathname) ? '../../tally-demo/art/' : TALLY_IMG + 'tally/')", "'tally-demo/art/'"),
}


def no_login(html):
    """Takes the class log-in out of a page: its look, its code, and the address it may talk to. The trips' private copy does the same."""
    a = html.index("\n<style>\n#kisClass{")
    html = html[:a] + html[html.index("</style>", a) + 8:]
    end = re.search(r"kisClass\.start\('https?://[^']*'\);\n</script>", html)
    html = html[:html.rindex("<script>", 0, end.start())] + html[end.end():]
    html, n = re.subn(r"connect-src ('self' )?https?://[^\"; ]+", lambda m: "connect-src " + (m[1] or "'none'").strip(), html)
    assert n == 1 and "constraintlayer" not in html and not re.search(r"\bkisClass\b", html), "the class log-in looks different now"
    return html


def take(pictures, folder):
    folder.mkdir(parents=True, exist_ok=True)
    for p in pictures:
        shutil.copy(p, folder)


build, out = Path(sys.argv[1]), Path(sys.argv[2])
(out / "kis").mkdir(parents=True, exist_ok=True)
little = r"cadet_[15]_|c\d\w*_|slippers|vitamins|tray|plant|suit|counter|common|mug|bike|height|grow|book|robot|tin|battery|card"
pictures = {p.relative_to(IMG).as_posix()[:-5]: "data:image/webp;base64," + base64.b64encode(p.read_bytes()).decode()
            for p in [*IMG.glob("*.webp"), *IMG.glob("things/travel_*.webp")] if p.parent != IMG or re.match(little, p.name)}
page = (HERE / "index.html").read_text(encoding="utf8")
for mark, value in (("/*STARTS*/", json.loads((HERE / "starts.json").read_text(encoding="utf8"))), ("/*PICTURES*/", pictures)):
    assert page.count(mark) == 1, mark
    page = page.replace(mark, json.dumps(value, ensure_ascii=False).replace("</", "<\\/"))
(out / "index.html").write_text(page, encoding="utf8")
for name, (before, after) in BESIDE.items():
    game = no_login((build / name).read_text(encoding="utf8"))
    assert game.startswith(FIRST) and game.count(before) == 1, name
    (out / "kis" / name).write_text(FIRST + APART + game[len(FIRST):].replace(before, after), encoding="utf8")
take((IMG / "tally").iterdir(), out / "kis/tally-demo/art")
take((p for p in IMG.glob("*.webp") if re.match(r"(?:(?:r\d\d|docking|hangar|entry|greenhouse|voltara)_|myship)(?!.*2360)", p.name)), out / "kis/rooms/img")
files = [p for p in out.rglob("*") if p.is_file()]
print("made", out, len(files), "files,", round(sum(p.stat().st_size for p in files) / 2**20, 1), "MiB,", len(pictures), "little pictures in the start page")
