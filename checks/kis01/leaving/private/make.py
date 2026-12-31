"""Make Marc's private copy of the flight, to play before anything changes for the children.

    python3 -B ../../revision/build.py --out BUILD
    python3 -B make.py BUILD OUT

It doesn't touch the play link. Its games have their own names, so they never mix with anyone's saves.
A private page can't load the website's paintings, so they travel along in pictures-*.json: every world a child can land on, at the
smaller size and with the astronaut these two starts use. The game in kis/ differs only by the script in front of it.
"""
import base64
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
KIS = HERE.parents[1]
FIRST = '<meta charset="utf-8">'
APART = """<script>(()=>{
const who=/^kis-leaving-([1-2])$/.exec(window.name),pre='kis-leaving:'+(who?who[1]:0)+':';
if(!who)return location.replace('../index.html');
for(const f of ['getItem','setItem','removeItem']){const real=Storage.prototype[f];Storage.prototype[f]=function(k,...v){return real.call(this,pre+k,...v)}}
const Channel=window.BroadcastChannel;if(Channel)window.BroadcastChannel=class extends Channel{constructor(name){super(pre+name)}};
Object.defineProperty(window,'devicePixelRatio',{get:()=>1});
const packed=t=>typeof t==='string'&&t.includes('rooms/img/')?t.replace(/rooms\\/img\\/([\\w-]+\\.\\w+)/g,(all,name)=>parent.PICTURES[name.replace(/\\.\\w+$/,'.webp')]||all):t;
const wrap=(type,name)=>{const d=Object.getOwnPropertyDescriptor(type.prototype,name);Object.defineProperty(type.prototype,name,{...d,set(v){d.set.call(this,packed(v))}})};
wrap(HTMLImageElement,'src');wrap(Element,'innerHTML');
for(const [f,at] of [['setAttribute',1],['setAttributeNS',2],['insertAdjacentHTML',1]]){const real=Element.prototype[f];Element.prototype[f]=function(...a){a[at]=packed(a[at]);return real.apply(this,a)}}
})()</script>"""

build, out = Path(sys.argv[1]), Path(sys.argv[2])
(out / "kis").mkdir(parents=True, exist_ok=True)
for name in ("Station.html", "flight.html"):
    game = (build / name).read_text(encoding="utf8")
    assert game.startswith(FIRST), name
    (out / "kis" / name).write_text(FIRST + APART + game[len(FIRST):], encoding="utf8")

starts = json.loads((HERE / "starts.json").read_text(encoding="utf8"))
starts["1"] = json.loads((KIS / "archive/2026-12-29-star-projector/private/starts.json").read_text(encoding="utf8"))["8"]

pictures = [p for p in sorted((KIS.parents[1] / "docs/rooms/img").glob("*.webp"))
            if not re.search(r"_2360|^os_|^cadet_[1-46-9]", p.name)]
packs, size = [[]], 0
for p in pictures:
    data = base64.b64encode(p.read_bytes()).decode()
    if size + len(data) > 12_000_000:
        packs.append([])
        size = 0
    size += len(data)
    packs[-1].append(json.dumps([p.name, data]))
for i, rows in enumerate(packs):
    (out / f"pictures-{i}.json").write_text("[\n" + ",\n".join(rows) + "\n]", encoding="utf8")

page = (HERE / "index.html").read_text(encoding="utf8")
for mark, value in (("/*STARTS*/", starts), ("/*PACKS*/", len(packs))):
    assert page.count(mark) == 1
    page = page.replace(mark, json.dumps(value, ensure_ascii=False).replace("</", "<\\/"))
(out / "index.html").write_text(page, encoding="utf8")
print("made", out, len(pictures), "pictures in", len(packs), "packs")
