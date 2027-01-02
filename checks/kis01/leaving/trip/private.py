"""Marc's private copy of the trips.    python3 -B private.py BUILD OUT      (BUILD: see "How to make it" in README.md)

The same page as ../private, with four starts and its own saves, so it never mixes with anyone's game or with the older private copy.
The class log-in is taken out, so this copy can't reach the class server.
"""
from pathlib import Path
import re, runpy, shutil, sys, tempfile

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
     " [4,'Landing on Voltara','You are in Galaxy Numerix. Tap Voltara and watch.'],\n [2,'In space, beside KIS','Tap any galaxy. Tally Station is still dark.'],\n [3,'After you helped','Tally Station has its power back, and Voltara’s city has light. Look at them from space.'],\n [1,'Inside KIS','Your ship is finished. Go to Launch Bay and lift off.']"),
    ("overflow:auto;display:grid;align-content:center;", "overflow:auto;display:grid;align-content:safe center;"),      # four starts are taller than a phone, and the top one must stay in reach
    # The game keeps a second copy of the save for the open tab. "Start this again" has to clear that one too, or the old game comes back.
    ("if(fresh)for(const k of saved(n))store.removeItem(k);",
     "if(fresh){for(const k of saved(n))store.removeItem(k);try{for(const k of Object.keys(sessionStorage))if(k.startsWith(pre(n)))sessionStorage.removeItem(k)}catch{}}")])
make = swap((OLD / "make.py").read_text(encoding="utf8"), [
    ("HERE = Path(__file__).resolve().parent", f"HERE = Path({str(OLD)!r})"), ("kis-leaving", "kis-trip"), ("([1-2])", "([1-4])"),
    # Start 4 is start 2, already inside Galaxy Numerix and with the call for help answered. The ship has never landed on Voltara, so the whole film plays
    ('["8"]\n', '["8"]\nSAVE = "gmq-rehearsal-kis-fg-01-station-sketch-v6"\nstarts["4"] = {**starts["2"], SAVE: json.dumps({**json.loads(starts["2"][SAVE]), "at": "numerix", "sos": 1}, ensure_ascii=False)}\n'),
    # The screen is as sharp as in the real game. The paintings here come in the smaller size, so a large one that is asked for gets the small one
    ("Object.defineProperty(window,'devicePixelRatio',{get:()=>1});\n", ""),
    (r".replace(/\\.\\w+$/,'.webp')]||all)", r".replace('_2360','_1180').replace(/\\.\\w+$/,'.webp')]||all)"),
    ('page = (HERE / "index.html").read_text(encoding="utf8")', "page = PAGE")])
with tempfile.TemporaryDirectory() as tmp:
    script = Path(tmp) / "make.py"
    script.write_text("PAGE = " + repr(page) + "\n" + make, encoding="utf8")
    sys.argv[0] = str(script)
    runpy.run_path(str(script), run_name="__main__")

def no_login(html):
    """Takes the class log-in out of a page: its look, its code, and the address it may talk to."""
    a = html.index("\n<style>\n#kisClass{")
    html = html[:a] + html[html.index("</style>", a) + 8:]
    end = re.search(r"kisClass\.start\('https://[^']*'\);\n</script>", html)
    html = html[:html.rindex("<script>", 0, end.start())] + html[end.end():]
    html, n = re.subn(r"connect-src ('self' )?https://[^\"; ]+", lambda m: "connect-src " + (m[1] or "'none'").strip(), html)
    assert n == 1 and "constraintlayer" not in html and not re.search(r"\bkisClass\b", html), "the class log-in looks different now"
    return html


for name in ("Station.html", "flight.html"):
    file = Path(sys.argv[2]) / "kis" / name
    file.write_text(no_login(file.read_text(encoding="utf8")), encoding="utf8")

# The new Tally Station's pictures travel as files of their own, in a folder with the website's name. They load when a child gets there, so nobody waits for them at the start
kis = Path(sys.argv[2]) / "kis"
shutil.copytree(HERE.parents[3] / "docs/rooms/img/tally", kis / "tally-demo/art", dirs_exist_ok=True)
(kis / "flight.html").write_text(swap((kis / "flight.html").read_text(encoding="utf8"), [
    ("(/\\/kis-play\\/kis\\//.test(location.pathname) ? '../../tally-demo/art/' : TALLY_IMG + 'tally/')", "'tally-demo/art/'")]), encoding="utf8")
