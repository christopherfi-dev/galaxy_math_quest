"""Rebuild Marc's private station from the published trial and class client, offline."""
from pathlib import Path
import argparse, hashlib, importlib
from flight import client
from station import restore
import doorways, survey, tallynew, classlogin

HERE = Path(__file__).resolve().parent
FG = HERE.parent / "archive/2026-12-23-fg/Station.html"

# Work Marc hasn't been sent yet. Only a scratch build may hold it.
NEXT = ("freeflight", "classlogin")

def build(target, omit=(), extra=()):
    data = FG.read_bytes()
    assert hashlib.sha256(data).hexdigest()=="0d2fa7add2c6de69197ed087d0c0ec11b99688cb1bbbc507f71a9ca06d1d2cdf"
    html=data.decode()
    # Keep the two large inline art payloads byte-for-byte outside the edits.
    art = {}
    for prefix in ('</style><script>const roomArt={', 'Object.assign(roomArt,{"F1":'):
        start = html.index(prefix)
        end = html.index("\n", start)
        marker = f"/*KIS-IMAGES-{len(art)}*/"
        art[marker] = html[start:end]
        html = html[:start] + marker + html[end:]

    doorways.straighten(art)
    survey.ROOM = doorways.ART / "H1.webp"
    for name in ("roomfix", "discoveries", "survey", "loose", "nametags", "flights", "observatory", "window", "leo", "heatcard", "goodbye", "jar", "experiment", "classmates"):
        if name not in omit:
            html = importlib.import_module(name).apply(html)
    html = restore(html)
    for name in ("looks", "photowords", "launchbay", "battlelook", "niawords", "routes", "mapfit", "doorwalk",
                 "trophyroom", "enginebay", "weaponsbay", "navigation", "powerbay", "lookfix", "crewsize", "cardfirst", "auditfix", "shelffix", "bagflow", "threefixes", "farewell", "partsfirst", "pipnotices", "niahello", "threeroutes", "targetwords", "targetpad", "blockedways", "proudcrew", "jofinale", "flyingpan", "paintings", "tess", "smoother", "staytalk", "quickopen", "freechoice", *(name for name in extra if name != "classlogin")):
        html = importlib.import_module(name).apply(html)
    for marker, payload in art.items():
        assert html.count(marker)==1
        html=html.replace(marker,payload)
    original = tallynew.base()
    target.mkdir(exist_ok=True, parents=True)
    pages = {"flight.html": client(original, html), "Station.html": html}
    if "classlogin" in extra:
        pages = {"flight.html": classlogin.flight(pages["flight.html"]), "Station.html": classlogin.station(html)}
    for name, body in pages.items():
        path=target/name
        assert not path.is_symlink() and not (path.exists() and path.samefile(FG))
        assert "classlogin" in extra or "tools.constraintlayer.ai" not in body
        path.write_text(body)
        print(name,hashlib.sha256(body.encode()).hexdigest())

if __name__ == "__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path,default=HERE)
    parser.add_argument("--omit",action="append",choices=["roomfix","discoveries","survey","loose","classmates"],default=[],help="for isolated tests only")
    parser.add_argument("--next",action="append",choices=NEXT,default=[],help="add work that isn't released yet")
    args=parser.parse_args()
    if (args.omit or args.next) and args.out.resolve()==HERE:
        parser.error("use a scratch --out for partial builds")
    build(args.out,args.omit,args.next)
