"""One trip, for Marc to try: KIS to Galaxy Metrica through a wormhole, with the safe planets lit.

    python3 -B trip.py OUT                      (from the children's version, CHILDREN below)
    python3 -B trip.py OUT --flight a.html --station b.html

It takes the children's version of the game out of git, changes the flight, and leaves KIS as it is. OUT gets Station.html and flight.html.
Nothing here is on the children's link, and the older work in ../space.js isn't in it. Marc's eight rules are in this folder's README.
"""
from pathlib import Path
import base64, json, subprocess, sys

HERE = Path(__file__).resolve().parent
CHILDREN = "fc542726"      # codex/tally-build-07. The children play 658a7233, and the game is the same in both
OLD_ART = ["ship", "mate", "chronosia", "brindaro", "xylophora", "tamber"] + [f"rock{i}" for i in range(5)]


def fly(html):
    def patch(before, after, times=1):
        nonlocal html
        assert html.count(before) == times, (html.count(before), before[:140])
        html = html.replace(before, after)

    def cut(start, end, put=""):
        """Replace everything from start up to (not including) end, and give back what was there."""
        nonlocal html
        assert html.count(start) == 1, (html.count(start), start)
        a = html.index(start)
        b = html.index(end, a)
        was, html = html[a:b], html[:a] + put + html[b:]
        return was

    art = [HERE.parent / "art" / f"{n}.webp" for n in OLD_ART] + sorted((HERE / "art").glob("*.webp"))
    art = {p.stem: "data:image/webp;base64," + base64.b64encode(p.read_bytes()).decode() for p in art}

    # The map, the flight, the wormhole and the inside of Metrica. The close view of Voltara stays as it was.
    was = cut("function drawSpace(dt) {", "/* SPACE HAZARDS: quick sums on the way.")
    near = was[was.index("  if (SP.zoom > 0) { const k ="):was.rindex("}")]
    cut("function flyTo(id, out) {", "/* ===== GMQ FLY-IN: start =====")
    cut("function spaceHint() {", "function actSpace(text, out) {")
    cut("function tapSpace(e) {", "/* =====================================================================\n   GALACTIC TRADE")
    html = html.replace("/* SPACE HAZARDS: quick sums on the way.", "const SPPIC = " + json.dumps(art) + ";\n" + (HERE / "trip.js").read_text() +
                        "/* the close view of Voltara and the trade beacon, as it was */\nfunction ktNumerix() {\n" + near + "}\n/* SPACE HAZARDS: quick sums on the way.", 1)

    # KIS in the middle, and the five galaxies around it
    for name, old, new in [("station", "x: .5,  y: .6", "x: .5,  y: .45"), ("numerix", "x: .2,  y: .38", "x: .17, y: .3"), ("patternox", "x: .84, y: .42", "x: .83, y: .3"),
                           ("metrica", "x: .78, y: .8", "x: .8,  y: .7"), ("geometrica", "x: .22, y: .82", "x: .2,  y: .7"), ("databa", "x: .6,  y: .22", "x: .5,  y: .13")]:
        a = html.index("const GAL = {")
        b = html.index("};", a)
        block = html[a:b]
        row = next(r for r in block.split("\n") if r.strip().startswith(name + ":"))
        assert row.count(old) == 1, row
        html = html[:a] + block.replace(row, row.replace(old, new)) + html[b:]

    # The screen
    patch("pill('Planet Voltara', vw * .56, vh * .5 + m * .41, true); pill('Tap the planet, or type: land', vw * .56, vh * .5 + m * .41 + 32);",
          "{ const y = ktFloor(vh * .5 + m * .41, 74); pill('Planet Voltara', vw * .56, y, true); pill('Tap the planet, or type: land', vw * .56, y + 32); }")
    patch("tNow += dt; zap = Math.max(0, zap - dt); setPlace();", "tNow += dt; zap = Math.max(0, zap - dt); setPlace(); ktTick();")
    patch("(widget && widget.kind === 'haz' ? 'Asteroid Belt' : 'Deep Space')", "(widget && widget.kind === 'haz' ? 'Asteroid Belt' : ktIn() ? 'Galaxy Metrica' : 'Deep Space')")
    patch('<div class="wrap">\n  <p id="netbar"', '<div id="ktbar"><button type="button" class="ktb" id="ktmap" hidden>Space map</button><button type="button" class="ktb" id="ktmenu" aria-expanded="false" hidden>Menu</button></div><button type="button" class="ktb" id="ktskip" hidden>Skip</button>\n<div class="wrap">\n  <p id="netbar"')
    html = html.replace("</style>", (HERE / "trip.css").read_text() + "</style>", 1)
    # In space the words sit on the picture. A card used to cover the flight and wait for OK.
    patch("if (READ.on && S && !widget && S.mode !== 'intro' && S.mode !== 'arrive') {", "if (READ.on && S && !widget && S.mode !== 'intro' && S.mode !== 'arrive' && S.mode !== 'space') {")
    patch("S.ended ? 'You are in space. Tap a galaxy to fly there.'", "S.ended ? (S.at === 'station' ? KTW.space : 'You are in space. ' + spaceHint())")

    # The belt is a place to choose now, so its first words can't say it is the only way in.
    patch("'<p>An asteroid belt rings every galaxy, all the way round. The only way in is through it.</p>'", "'<p>You don’t have to go in. Pilots fly through the belt to win cards and credits.</p>'")
    # Marc agreed to that line on 1 January, and asked to update anything that contradicts it: old and new are in README.md
    patch(": 'A practice run'}</h3>`", ": 'Fly through the rocks?'}</h3>`")
    patch("  { const t = w.dest ? '→ ' + GAL[w.dest].name : 'Practice run'; cx.font", "  if (w.dest) { const t = '→ ' + GAL[w.dest].name; cx.font")
    patch("out('You steer into the asteroid belt, for practice.'); return startHaz(", "out('You fly to the asteroid belt.'); return startHaz(")
    patch(": 'You leave the practice run.'); }", ": 'You turn back.'); }")
    patch("'An asteroid belt is in the way. Tap Go!, or Turn back.'", "'You are at the asteroid belt. Tap Go!, or Turn back.'")
    patch("To fly in for practice, type: practice.", "To fly in, type: practice.")
    # The page for grown-ups: the same words as KIS has in revision/freeflight.py
    patch("Fly to Galaxy Numerix and land on Voltara.</li>", "Choose any galaxy to fly to.</li>")
    patch("On, every flight to a galaxy passes through 10 quick questions in 2 minutes, at the level the cadet is ready for (to Galaxy Numerix, adding within 20 at most). The way home to the station is always clear. Off, on this iPad only: flights skip the belt.",
          "On, it is a place on the space map: 10 quick questions in 2 minutes, at the level the cadet is ready for. Nobody has to fly through it. Off, on this iPad only: it isn’t on the map.")

    # Other cadets fly painted ships too
    patch("  rocket(x, y, s, ang, { flame: fly && !calm, col: '#c4cfdf', col2: '#5f7aa8' });", "  spShip(x, y, s * 1.25, fly ? spTilt(Math.cos(ang), Math.sin(ang)) : -.2, fly && Math.cos(ang) < 0, fly && !calm, 'mate');")
    patch("rocket(gx * vw, gy * vh, R * .42, dir > 0 ? .3 : Math.PI - .3, { flame: true, col: '#c4cfdf', col2: '#5f7aa8' });", "spShip(gx * vw, gy * vh, R * .55, .1, dir < 0, true, 'mate');")
    return html


def main():
    out, args = Path(sys.argv[1]), dict(zip(sys.argv[2::2], sys.argv[3::2]))
    out.mkdir(parents=True, exist_ok=True)
    for name, flag in (("flight.html", "--flight"), ("Station.html", "--station")):
        game = Path(args[flag]).read_bytes() if flag in args else subprocess.run(["git", "show", f"{CHILDREN}:checks/kis01/revision/{name}"], cwd=HERE, check=True, capture_output=True).stdout
        (out / name).write_bytes(fly(game.decode()).encode() if name == "flight.html" else game)
    print("made", out, {n: (out / n).stat().st_size for n in ("flight.html", "Station.html")})


if __name__ == "__main__":
    main()
