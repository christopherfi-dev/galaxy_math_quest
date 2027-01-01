"""The trips from KIS to every galaxy, for Marc to try: each through its own wormhole, with only the safe planets lit.

    python3 -B trip.py OUT                      (from the children's version, CHILDREN below)
    python3 -B trip.py OUT --flight a.html --station b.html

It takes the children's version of the game out of git, changes the flight, and lets a child go inside the ship while flying. The rest of KIS stays as it is:
aboard.js sleeps there until the save says the ship is in space. OUT gets Station.html and flight.html.
Nothing here is on the children's link, and the older work in ../space.js isn't in it. Marc's eight rules are in this folder's README.
"""
from pathlib import Path
import base64, json, subprocess, sys

HERE = Path(__file__).resolve().parent
CHILDREN = "fc542726"      # codex/tally-build-07. The children play 658a7233, and the game is the same in both
OLD_ART = ["ship", "mate", "chronosia", "brindaro", "xylophora", "tamber", "voltara", "beacon", "tally"] + [f"rock{i}" for i in range(5)]


# The ship's bar. It has the same place and the same look as the one on KIS: what the child has on top, what the ship can do below
DOCK = """<nav id="ktdock" aria-label="Your ship's menu"><div><button type="button" id="ktb_bag" data-kt="bag">Bag</button><button type="button" id="ktb_ship" data-kt="ship">My ship</button><button type="button" id="ktb_cards" data-kt="cards">My cards</button></div><div><button type="button" data-kt="messages">Messages<i id="ktdot" hidden>1</i></button><button type="button" data-kt="coords">Coordinates</button><button type="button" data-kt="hint">Hint</button><button type="button" id="ktb_more" data-kt="more" aria-label="More options">☰</button></div></nav>
<div id="ktcard" role="dialog" aria-live="polite" hidden><div id="ktbox"></div></div>
"""


def aboard(html):
    """Inside the ship while flying: aboard.js and aboard.css, and the places in KIS's page where they join in. Each one asks inSpace() first."""
    def patch(before, after):
        nonlocal html
        assert html.count(before) == 1, (html.count(before), before[:140])
        html = html.replace(before, after)

    view = {p.stem: "data:image/webp;base64," + base64.b64encode(p.read_bytes()).decode() for p in sorted((HERE / "window").glob("*.webp"))}
    ship, seat = (HERE / "aboard.js").read_text().split("/* ==== the pilot's seat: this part goes inside sitDown, where its buttons are made ==== */\n")
    patch("function depart(){", "const SPACE_WINDOW=" + json.dumps(view) + ";\n" + ship + "function depart(){")
    patch(" box.addEventListener('click',ev=>{\n   const b=ev.target.closest('[data-do]');if(!b)return;", seat + " box.addEventListener('click',ev=>{\n   const b=ev.target.closest('[data-do]');if(!b)return;")

    # The page opens dark when the ship is in space, before anything is drawn
    key = html[html.index("\nconst KEY = '") + 14:].split("'", 1)[0]
    html = html.replace("<style>", f"""<script>try{{if((localStorage.getItem('{key}')||'').includes('"kisAboard":{{'))document.documentElement.className='inSpace boarding';setTimeout(()=>document.documentElement.classList.remove('boarding'),30000)}}catch{{}}</script>
      <style>""" + (HERE / "aboard.css").read_text(), 1)
    patch("const rehearsal=startWorld(plan,connection);\ndockWords();\nwatchTess();wear();", "const rehearsal=startWorld(plan,connection);\ndressBar();\ndockWords();\nwatchTess();wear();")
    # KIS walks every path of the station each time it opens, to check them. That is most of the wait, and the ship has three small rooms
    patch("    settleSave(world,engine);\n    verifyRoutes(world,engine);\n", "    settleSave(world,engine);\n    if(!S.kisAboard)verifyRoutes(world,engine);\n")

    # The bar, the typed words and the Bag
    patch("    if (text==='map') return showDeck();", "    if (scene?.aboard?.(text)) return;\n    if (text==='map') return showDeck();")
    patch(" reminder:pipReminder,", " reminder:()=>inSpace()?flyWords():pipReminder(),\n aboard:text=>inSpace()&&aboardWords(text),")
    patch("function missionText(){", "function missionText(){\n if(inSpace())return flyWords();")
    patch("  INVW.splice(0,INVW.length,{w:'tally',here:()=>true,", "  INVW.all=INVW.slice();\n  INVW.splice(0,INVW.length,{w:'tally',here:()=>true,")
    patch("   invAll=heldRows;\n", "   invAll=()=>inSpace()?[...heldRows(),...planetRows()]:heldRows();\n")
    patch("     const rows=heldRows(), row=", "     const rows=invAll(), row=")
    patch(" if(!heldRows().length)return tSay(", " if(!invAll().length)return tSay(")
    patch("take:id=>begin(id.slice(4),verb)", "take:id=>id.startsWith('kis:')?begin(id.slice(4),verb):tSay(CANT)")

    # Tess stays at KIS, and so do her key and her story
    patch("   if(!s.seen.includes(s.room))s.seen.push(s.room);\n", "   if(!inSpace()&&!s.seen.includes(s.room))s.seen.push(s.room);\n")
    patch("const tessHere=(room=mouth())=>!!tess.met&&", "const tessHere=(room=mouth())=>!inSpace()&&!!tess.met&&")
    patch("function tessArrives(room){", "function tessArrives(room){\n if(inSpace())return aboardArrives(room);")
    patch(" dock_cabin:()=>!!mine.open,cabin_dock:()=>true,", " dock_cabin:()=>!!mine.open,cabin_dock:()=>!inSpace(),")
    patch("launch_club:blueDoor,dock_cabin:shipDoor,", "launch_club:blueDoor,dock_cabin:shipDoor,cabin_dock:()=>inSpace()?['There’s only space out there. The door stays shut.',{}]:null,")

    # What is outside
    patch("function dockCopy(){", "function dockCopy(){\n if(inSpace())return spaceView();")
    for room, head in (("cabin", "function drawCabin(place,node,glass){\n if(!host||!host.engine.roomEls.ks_dock)return;\n const tag=tagger(node);\n"), ("kitchen", "function drawKitchen(place,node){\n const tag=tagger(node);\n"),
                       ("bed", "function drawBed(place,node){\n const tag=tagger(node),lamp=mine.lamp||'off';\n")):
        patch(head, head + f" if(inSpace())drawOutside('{room}',tag);\n")
    patch("function portholeOptions(){", "function portholeOptions(){\n if(inSpace()&&S.kisAboard.at!=='station')return starOptions();")
    patch("say:'Click! Pink! Jo looks over and raises one eyebrow.'", "get say(){return inSpace()?'Click! Pink! Everything looks like bubble gum.':'Click! Pink! Jo looks over and raises one eyebrow.'}")

    # The pilot's seat: the same desk, the galaxy outside, and Fly beside Get up
    patch("aboard=tess.at==='cabin'&&!!tess.met,lou=louDozes()&&!aboard;", "aboard=!inSpace()&&tess.at==='cabin'&&!!tess.met,lou=louDozes()&&!aboard;")
    patch("""'<button type="button" class="end">Get up</button>';""", """(inSpace()?'<button type="button" class="fly">Fly</button>':'')+'<button type="button" class="end">Get up</button>';""")
    patch("(aboard||lou?1330:1210)-w/2));oy=Math.min(DOCK_VIEW.y+DOCK_VIEW.h-h,250);", "(inSpace()?DOCK_VIEW.x+WINDOW_AT[S.kisAboard.at]*DOCK_VIEW.w:aboard||lou?1330:1210)-w/2));oy=inSpace()?DOCK_VIEW.y+(DOCK_VIEW.h-h)/2:Math.min(DOCK_VIEW.y+DOCK_VIEW.h-h,250);")
    patch("   if(mine.left==='moustache')mine.sawTache=true;", "   if(mine.left==='moustache'&&!inSpace())mine.sawTache=true;")
    patch(" set(lou?'Lou is snoring in the seat beside you.", " if(inSpace())return set(seatWords());\n set(lou?'Lou is snoring in the seat beside you.")
    return html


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

    # The map, the flight, the wormholes and the insides of the galaxies
    cut("function drawSpace(dt) {", "/* SPACE HAZARDS: quick sums on the way.")
    cut("function flyTo(id, out) {", "/* ===== GMQ FLY-IN: start =====")
    cut("function spaceHint() {", "function actSpace(text, out) {")
    cut("function tapSpace(e) {", "/* =====================================================================\n   GALACTIC TRADE")
    cut("function nearZoomAvoid() {", "/* one classmate's ship:")
    html = html.replace("/* SPACE HAZARDS: quick sums on the way.", "const SPPIC = " + json.dumps(art) + ";\nconst KTTHINGS = " + (HERE / "things.json").read_text() + ";\n" + (HERE / "trip.js").read_text() + "/* SPACE HAZARDS: quick sums on the way.", 1)

    # KIS in the middle, and the five galaxies around it
    for name, old, new in [("station", "x: .5,  y: .6", "x: .5,  y: .45"), ("numerix", "x: .2,  y: .38", "x: .17, y: .3"), ("patternox", "x: .84, y: .42", "x: .83, y: .3"),
                           ("metrica", "x: .78, y: .8", "x: .8,  y: .67"), ("geometrica", "x: .22, y: .82", "x: .2,  y: .67"), ("databa", "x: .6,  y: .22", "x: .5,  y: .13")]:
        a = html.index("const GAL = {")
        b = html.index("};", a)
        block = html[a:b]
        row = next(r for r in block.split("\n") if r.strip().startswith(name + ":"))
        assert row.count(old) == 1, row
        html = html[:a] + block.replace(row, row.replace(old, new)) + html[b:]

    # The screen
    patch("tNow += dt; zap = Math.max(0, zap - dt); setPlace();", "tNow += dt; zap = Math.max(0, zap - dt); setPlace(); ktTick();")
    patch("(widget && widget.kind === 'haz' ? 'Asteroid Belt' : 'Deep Space')", "(widget && widget.kind === 'haz' ? 'Asteroid Belt' : ktIn() ? GAL[S.at].name : 'Deep Space')")
    patch('<div class="wrap">\n  <p id="netbar"', '<div id="ktbar"><button type="button" class="ktb" id="ktmap" hidden>Space map</button></div><button type="button" class="ktb" id="ktskip" hidden>Skip</button>\n' + DOCK + '<div class="wrap">\n  <p id="netbar"')
    html = html.replace("</style>", (HERE / "trip.css").read_text() + "</style>", 1)
    patch('<div id="side">', '<div id="side">\n  <section id="ktbag"></section>\n  <button type="button" class="word" id="ktgoin">Go inside</button>')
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

    # Classmates' ships in every galaxy, not only Numerix: a child can still ask for a battle there. Where they park is in trip.js
    a = html.index("function nearDrawZoom()")
    b = html.index("\nfunction nearHit(", a)
    zoom = html[a:b]
    for before, after, n in [("m.g === 'numerix'", "m.g === S.at", 2), ("key = `${vw}x${vh}:z:", "h = ktHome(), key = `${vw}x${vh}:z:${S.at}:${Math.round(h[1] / 30)}:", 1), ("nearSpots(vw * .17, vh * .76,", "nearSpots(h[0], h[1],", 2),
                             ("const x = vw * .17 + mm * .2, y = vh * .76 - mm * .1;", "const x = h[0] + mm * .03, y = h[1] - mm * .17;", 1)]:
        assert zoom.count(before) == n, (zoom.count(before), before)
        zoom = zoom.replace(before, after)
    html = html[:a] + zoom + html[b:]
    patch("body({ x: SP.zoom > .6 ? vw * .17 : SP.x * vw, y: SP.zoom > .6 ? vh * .76 : SP.y * vh,", "body({ x: SP.zoom > .6 ? ktHome()[0] : SP.x * vw, y: SP.zoom > .6 ? ktHome()[1] : SP.y * vh,")
    patch("busy: !!((widget && widget.kind !== 'nearask') || SP.to) }; }", "busy: !!((widget && widget.kind !== 'nearask') || SP.to || (KT.hop && !KT.hop.back)) }; }")

    # The film of the landing on Voltara began with the old drawn rocket fading out of the old close view. That view is gone, so it isn't there
    patch("al = first ? 1 - ss(0, .5, T) : 1 - ss(1.7, 2.1, T)", "al = first ? 0 : 1 - ss(1.7, 2.1, T)")

    # Orrindell is an unfinished test world made by AI. Marc, 1 January: "Orindell shouldn't be a place we can visit right now." Every way in is shut here: typed words, the Actions
    # list, the teacher's button and the teacher's typed shortcut. A game saved on Orrindell opens in space, in the same galaxy, and keeps everything but the story card that was open there (S.card). To open Orrindell again, take this block out.
    # Typing "land on Zephyron" used to land on Orrindell. Now it says what a tap on Zephyron says
    cut("  if (S.at === 'geometrica' && !SP.to && (tk.includes('orrindell')", "  if (S.at === 'metrica' && !SP.to && (tk.includes('land') || tk.includes('chronosia'))")
    patch("  if (S.at === 'databa' && !SP.to && ['dock', 'land', 'stardust', 'board', 'tally']", "  if (/^((go|get|walk|climb) )?((in|into|inside|aboard|enter|board)( of)? )?((my|the) )?(ship|cockpit)$/.test(text) || (S.at !== 'station' && /^(go )?inside$/.test(text))) return ktAboard();\n  if (tk.includes('orrindell')) return out(spaceHint());\n"
          "  if (tk.includes('zephyron') || (S.at === 'geometrica' && tk.includes('land'))) return out(S.at === 'geometrica' && !SP.to ? KTW.zephyron : spaceHint());\n"
          "  if (S.at === 'databa' && !SP.to && ['dock', 'land', 'stardust', 'board', 'tally']")
    patch(", orrindell: ['geometrica', 'Orrindell']", "")
    patch("S.at === 'geometrica' && !SP.to ? [['land orrindell', 'land on Orrindell']] : ", "")
    patch("|tamber|orrindell|ossaline)$/.test(text)) return readNudge();", "|tamber|ossaline)$/.test(text)) return readNudge();")
    cut("  if (text === 'teacher orrindell')", "  if (text === 'teacher ossaline')")
    patch('<button class="word" type="button" id="t_orr">Go to Orrindell</button>', "")
    patch("$('t_orr').onclick = goOrrindell; ", "")
    patch("if (S.mode === 'star') S.mode = 'tally';", "if (S.mode === 'orrindell') { S.mode = 'space'; S.at = 'geometrica'; delete S.card; }\nif (S.mode === 'star') S.mode = 'tally';")

    # Other cadets fly painted ships too
    patch("  rocket(x, y, s, ang, { flame: fly && !calm, col: '#c4cfdf', col2: '#5f7aa8' });", "  spShip(x, y, s * 1.25, fly ? spTilt(Math.cos(ang), Math.sin(ang)) : -.2, fly && Math.cos(ang) < 0, fly && !calm, 'mate');")
    patch("rocket(gx * vw, gy * vh, R * .42, dir > 0 ? .3 : Math.PI - .3, { flame: true, col: '#c4cfdf', col2: '#5f7aa8' });", "spShip(gx * vw, gy * vh, R * .55, .1, dir < 0, true, 'mate');")
    return html


def main():
    out, args = Path(sys.argv[1]), dict(zip(sys.argv[2::2], sys.argv[3::2]))
    out.mkdir(parents=True, exist_ok=True)
    for name, flag in (("flight.html", "--flight"), ("Station.html", "--station")):
        game = Path(args[flag]).read_bytes() if flag in args else subprocess.run(["git", "show", f"{CHILDREN}:checks/kis01/revision/{name}"], cwd=HERE, check=True, capture_output=True).stdout
        (out / name).write_bytes((fly if name == "flight.html" else aboard)(game.decode()).encode())
    print("made", out, {n: (out / n).stat().st_size for n in ("flight.html", "Station.html")})


if __name__ == "__main__":
    main()
