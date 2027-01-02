"""Rebuild Marc's private station from the published trial and class client, offline."""
from pathlib import Path
import argparse, hashlib, importlib
from flight import client
from station import restore
import doorways, survey, tallynew, classlogin, seeing, voltarawords, voltarashare, tallyfix, numberpad

HERE = Path(__file__).resolve().parent
FG = HERE.parent / "archive/2026-12-23-fg/Station.html"

# Work the children don't have yet. Only a scratch build may hold it.
NEXT = ("trips", "fromtalk", "voltarakis", "onebag")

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
                 "trophyroom", "enginebay", "weaponsbay", "navigation", "powerbay", "lookfix", "crewsize", "cardfirst", "auditfix", "shelffix", "bagflow", "threefixes", "farewell", "partsfirst", "pipnotices", "niahello", "threeroutes", "targetwords", "targetpad", "blockedways", "proudcrew", "jofinale", "flyingpan", "paintings", "tess", "smoother", "staytalk", "quickopen", "freechoice", *(["freeflight"] if "trips" in extra else [])):
        html = importlib.import_module(name).apply(html)
    for marker, payload in art.items():
        assert html.count(marker)==1
        html=html.replace(marker,payload)
    flight, station = numberpad.apply(tallyfix.apply(voltarashare.apply(voltarawords.apply(classlogin.flight(client(tallynew.base(),html)))))), seeing.station(classlogin.station(html))
    if "trips" in extra:
        import trips
        flight, station = trips.flight(flight), trips.station(station)
    if "fromtalk" in extra:
        import fromtalk
        station = fromtalk.apply(station)
    if "voltarakis" in extra:
        import voltarakis
        flight = voltarakis.apply(flight, station)
    if "onebag" in extra:
        import onebag
        flight, station = onebag.flight(flight), onebag.station(station)
    target.mkdir(exist_ok=True, parents=True)
    for name, body in (("flight.html",flight), ("Station.html",station)):
        path=target/name
        assert not path.is_symlink() and not (path.exists() and path.samefile(FG))
        assert body.count("tools.constraintlayer.ai") == (0 if "127.0.0.1" in classlogin.API else 2)   # where it may talk to, and the log-in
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
