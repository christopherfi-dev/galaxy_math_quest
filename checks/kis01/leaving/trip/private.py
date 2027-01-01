"""Marc's private copy of the trip.    python3 -B trip.py BUILD   then   python3 -B private.py BUILD OUT

The same page as ../private, with its own two starts and its own saves, so it never mixes with anyone's game or with the older private copy.
"""
from pathlib import Path
import runpy, shutil, sys, tempfile

HERE = Path(__file__).resolve().parent
OLD = HERE.parent / "private"


def swap(text, pairs):
    for before, after in pairs:
        assert before in text, before
        text = text.replace(before, after)
    return text


page = swap((OLD / "index.html").read_text(encoding="utf8"), [
    ("kis-leaving", "kis-trip"),
    ("<title>KIS flight private copy</title>", "<title>KIS to every galaxy</title>"),
    ("Lift off in a finished ship, choose any galaxy, land on a world and fly home.", "Fly from KIS Station through a wormhole to any galaxy. In each one, only what is safe lights up."),
    ("<h1>Where will you fly?</h1>", "<h1>Fly to any galaxy</h1>"),
    (" [1,'Lift off','Your ship is finished. Go to Launch Bay and tap the star on the flight desk.'],\n [2,'Already in space','You left KIS before the change. Now you can fly anywhere.']",
     " [2,'In space, beside KIS','Start here. Tap any galaxy.'],\n [1,'Inside KIS','Your ship is finished. Go to Launch Bay and lift off.']"),
    # The game keeps a second copy of the save for the open tab. "Start this again" has to clear that one too, or the old game comes back.
    ("if(fresh)for(const k of saved(n))store.removeItem(k);",
     "if(fresh){for(const k of saved(n))store.removeItem(k);try{for(const k of Object.keys(sessionStorage))if(k.startsWith(pre(n)))sessionStorage.removeItem(k)}catch{}}")])
make = swap((OLD / "make.py").read_text(encoding="utf8"), [
    ("HERE = Path(__file__).resolve().parent", f"HERE = Path({str(OLD)!r})"), ("kis-leaving", "kis-trip"),
    ('page = (HERE / "index.html").read_text(encoding="utf8")', "page = PAGE")])
with tempfile.TemporaryDirectory() as tmp:
    script = Path(tmp) / "make.py"
    script.write_text("PAGE = " + repr(page) + "\n" + make, encoding="utf8")
    sys.argv[0] = str(script)
    runpy.run_path(str(script), run_name="__main__")

# The new Tally Station's pictures travel as files of their own, in a folder with the website's name. They load when a child gets there, so nobody waits for them at the start
kis = Path(sys.argv[2]) / "kis"
shutil.copytree(HERE.parents[3] / "docs/rooms/img/tally", kis / "tally-demo/art", dirs_exist_ok=True)
(kis / "flight.html").write_text(swap((kis / "flight.html").read_text(encoding="utf8"), [
    ("(/\\/kis-play\\/kis\\//.test(location.pathname) ? '../../tally-demo/art/' : TALLY_IMG + 'tally/')", "'tally-demo/art/'")]), encoding="utf8")
