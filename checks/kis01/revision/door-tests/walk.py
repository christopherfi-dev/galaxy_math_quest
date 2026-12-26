"""Watch every frame of the cadet at every door. Serve a build first, then: walk.py PORT land|port|phone [room,room,...]

It should be the walk in Tally Station's demo, which moves the picture for 0.55 seconds:
- the cadet rides out with the old picture, in full view, and is already walking when the new one stops;
- the cadet is never hidden or faded, and the whole change of room takes less than 0.8 seconds;
- walking, the cadet's height changes by less than 4% from one frame to the next, and their feet move less than 45 units;
- they leave and come in through the painted opening, never through the wall or a post beside it;
- a painted doorway stays as it was painted, with no sliding door over it;
- the crew of the next room are there before the cadet is.
"""
import sys, json, shutil
from playwright.sync_api import sync_playwright
SIZES = {"land": (1180, 745), "port": (820, 1180), "phone": (390, 760)}
port, dev = int(sys.argv[1]), sys.argv[2]
only = sys.argv[3].split(",") if len(sys.argv) > 3 else None
PLACE = """r=>{const s=rehearsal.story;s.room=r;s.loaded=s.moved=s.unlocked=s.light=true;if(!s.seen.includes(r))s.seen.push(r);
 kisTab.store('kis-fg-story-01',JSON.stringify(s));S.tally.room='ks_'+r;S.tally.x=1000;S.tally.y=800;save()}"""
WATCH = r"""()=>{window.frames_=[];window.watching=true;const watch=()=>{
 const e=rehearsal.engine,stage=document.querySelector('.rm-stage').getBoundingClientRect(),k=2000/stage.width;
 const cadet=Object.values(e.cadetEl()).find(d=>d.offsetParent&&d.style.display!=='none');
 const moving=[...document.querySelectorAll('.rm-stage .room')].some(r=>{const m=getComputedStyle(r).transform;
   return r.style.display!=='none'&&m!=='none'&&(Math.abs(new DOMMatrixReadOnly(m).m41)+Math.abs(new DOMMatrixReadOnly(m).m42))>1&&r.dataset.room===rehearsal.engine.state.room});
 const b=cadet&&cadet.getBoundingClientRect();
 frames_.push({t:performance.now(),room:e.state.room,moving,seen:cadet?+getComputedStyle(cadet).opacity:0,
  h:b?b.height*k:0,x:b?(b.x+b.width/2-stage.x)*k:0,y:b?(b.bottom-stage.y)*k:0,
  black:[...document.querySelectorAll('.rm-stage .door')].some(d=>d.style.visibility==='visible'&&/^data:image\/(webp|jpe?g)/.test(stationRooms[d.closest('.room').dataset.room.slice(3)]||'')),
  crew:document.querySelectorAll('.rm-stage .room[data-room="'+e.state.room+'"] .mate').length,scale:stage.width});
 if(watching)requestAnimationFrame(watch)};watch()}"""
READY = "()=>!rehearsal.engine.walking&&!rehearsal.engine.busy"

def wait(p, test, arg=None, seconds=9):
    for _ in range(int(seconds * 20)):
        if p.evaluate(test, arg): return True
        p.wait_for_timeout(50)
    return False

def through(f, dx, dy):
    """Is this cadet in the opening of the door that leads (dx, dy)? In every painting the side walls meet the floor
    on lines to the far point (1000, -200), and the side openings run from 591 to 951 down those lines."""
    x, y = f["x"], f["y"]
    if dx: return (x - 1000) * dx > .7825 * (y + 200) - 12 and 600 < y < 951
    if dy > 0: return y > 950 and 830 < x < 1170
    return y < 490 and 880 < x < 1120


def shut(p):
    for _ in range(8):
        if p.evaluate("READ.open"):
            p.locator("#cardrow button, #cardok").locator("visible=true").last.tap()
        elif p.evaluate("!!document.querySelector('dialog[open]')"): p.keyboard.press("Escape")
        else: return
        p.wait_for_timeout(350)

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=shutil.which("chromium") or "/opt/pw-browsers/chromium")
    p = b.new_page(viewport=dict(zip(("width", "height"), SIZES[dev])), is_mobile=True, has_touch=True, service_workers="block")
    errors = []; p.on("pageerror", lambda e: errors.append(str(e)))
    p.goto(f"http://127.0.0.1:{port}/Station.html", timeout=90000); p.wait_for_timeout(1000); shut(p)
    doors = p.evaluate("""()=>Object.entries(rehearsal.world.rooms).flatMap(([k,r])=>r.spots.filter(s=>s.exit).map(s=>[k.slice(3),s.id,s.exit.to,s.exit.dx,s.exit.dy,!!s.exit.shortcut]))""")
    bad, done, shutdoors = [], 0, []
    for room, door, to, dx, dy, hatch in doors:
        if only and room not in only: continue
        p.evaluate(PLACE, room); p.reload(); p.wait_for_timeout(900); shut(p); wait(p, READY)
        # The blue door needs its key. Walking through it is what matters here.
        p.evaluate("()=>{delete rehearsal.world.rooms.ks_launch.spots.find(s=>s.id==='launch_club').requires}")
        p.evaluate(WATCH)
        p.evaluate("""id=>{const s=rehearsal.world.here(id);rehearsal.engine.tapSpot?rehearsal.engine.tapSpot(id):0}""", door)
        there = False
        for _ in range(8):
            there = wait(p, "to=>rehearsal.engine.state.room===to", to, 1)
            if there: break
            # The secret ways ask first. Say yes.
            yes = p.locator("dialog[open] button, #cardrow button").locator("visible=true")
            if p.evaluate("()=>!rehearsal.engine.busy") and yes.count(): yes.first.tap()
        if not there: shutdoors.append(door); p.evaluate("()=>{watching=false}"); continue
        wait(p, READY); p.wait_for_timeout(120); p.evaluate("()=>{watching=false}")
        F = p.evaluate("frames_"); done += 1; faults = set()
        for a, c in zip(F, F[1:]):
            gap = max(1, (c["t"] - a["t"]) / 16.7)
            if c["seen"] < 1: faults.add("the cadet faded or vanished")
            if a["room"] == c["room"] and not a["moving"] and not c["moving"]:
                if abs(c["h"] / a["h"] - 1) > .04 * gap: faults.add(f"size {a['h']:.0f} to {c['h']:.0f}")
                if max(abs(c["x"] - a["x"]), abs(c["y"] - a["y"])) > 45 * gap: faults.add("jumped")
        if len({round(f["scale"]) for f in F}) > 1: faults.add("the picture changed size")
        if any(f["black"] for f in F): faults.add("a black box over the painted doorway")
        if not any(f["seen"] > .9 and f["room"] == to for f in F): faults.add("never came out")
        after = [f for f in F if f["room"] == to]
        if after[0]["crew"] != after[-1]["crew"]: faults.add("crew appeared late")
        slide = [f["t"] for f in F if f["moving"]]
        took = after[0]["t"] - slide[0] if slide else 0
        if took > 800: faults.add(f"took {took:.0f} ms")
        # The blue door is a shut door in the wall, and the hatches are in floors and walls of their own.
        if not hatch and door not in ("launch_club", "dock_tunnel", "tunnel_store", "tunnel_dock", "store_tunnel"):
            last = [f for f in F if f["room"] != to and not f["moving"]][-1]
            first = after[0]
            if not through(last, dx, dy): faults.add(f"left through the wall at {last['x']:.0f},{last['y']:.0f}")
            if door != "club_launch" and not through(first, -dx, -dy): faults.add(f"came in away from the door at {first['x']:.0f},{first['y']:.0f}")
        print(f"{dev} {door}: {room} to {to[3:]}, {len(F)} frames, changed rooms in {took:.0f} ms", "FAULT " + "; ".join(sorted(faults)) if faults else "good", flush=True)
        if faults: bad.append(door)
    print(dev, "doors", done, "shut", shutdoors, "faults", bad, errors); b.close()
    assert done and not bad and not errors
    print("PASS")
