"""The card comes first, then the news, for all 15 tasks. Serve a build first, then: order.py PORT land|port|phone [part,part]

Each task is credited directly, the way its last step does it, and every screen the child sees is written down in order.
"""
import sys, urllib.request
from playwright.sync_api import sync_playwright
SIZES = {"land": (1180, 745), "port": (820, 1180), "phone": (390, 760)}
PARTS = {"shield": ("shield", "calib battle grid"), "engine": ("engine", "core species starmap"),
         "weapons": ("weapons", "racks target drones"), "navigation": ("nav", "fuel hop cargo"), "power": ("power", "board alloc blocks")}
port, dev = int(sys.argv[1]), sys.argv[2]
only = sys.argv[3].split(",") if len(sys.argv) > 3 else PARTS
END = "\ncreditNavigation();\ncreditPower();\n"
HOOK = END + "window.taskTest={shield:shieldCourse,engine:engineCourse,weapons:weaponsCourse,navigation:navigationCourse,power:powerCourse,go:announceAward};\n"
PLACE = """r=>{const s=rehearsal.story;s.room=r;s.loaded=true;if(!s.seen.includes(r))s.seen.push(r);
 kisTab.store('kis-fg-story-01',JSON.stringify(s));S.tally.room='ks_'+r;S.tally.x=1000;S.tally.y=720;save()}"""
WATCH = r"""()=>{window.seen_=[];let was='';setInterval(()=>{
 const now=GMQCards.isOpen()?'CARD':READ.open?'SAY '+document.getElementById('cardtext').innerText.replace(/\s+/g,' ').trim():'';
 if(now&&now!==was)seen_.push(now);was=now},40)}"""
FINISH = """([part,job])=>{seen_.length=0;const k=S['kis'+part[0].toUpperCase()+part.slice(1)];if(k)k.latest=job;
 taskTest[part].credit({[job]:true},{});taskTest.go()}"""
KEEP = "()=>{const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent&&/Add to my cards/.test(b.innerText)&&!b.disabled);if(b)b.click();return !!b}"
CLOSE = "()=>{if(READ.open){const b=document.getElementById('cardok');if(b&&!b.disabled)b.click()}}"
faults = []
page = urllib.request.build_opener(urllib.request.ProxyHandler({})).open(f"http://127.0.0.1:{port}/Station.html").read().decode()
assert page.count(END) == 1
page = page.replace(END, HOOK)

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="/opt/pw-browsers/chromium")
    for part in only:
        room, jobs = PARTS[part]
        p = b.new_context(viewport=dict(zip(("width", "height"), SIZES[dev])), has_touch=True, is_mobile=True).new_page()
        p.on("pageerror", lambda e: faults.append(str(e)))
        p.route("**/Station.html", lambda r: r.fulfill(body=page, content_type="text/html; charset=utf-8"))
        p.goto(f"http://127.0.0.1:{port}/Station.html"); p.wait_for_timeout(900)
        p.evaluate(PLACE, room); p.reload(); p.wait_for_timeout(900); p.evaluate(WATCH)
        for job in jobs.split():
            for _ in range(20): p.evaluate(CLOSE); p.wait_for_timeout(50)
            p.evaluate(FINISH, [part, job])
            for _ in range(80):
                p.evaluate(KEEP); p.wait_for_timeout(150)
                seen = p.evaluate("seen_")
                if any("tasks complete" in x for x in seen): break
            p.wait_for_timeout(600)
            seen = p.evaluate("seen_")
            good = seen[:1] == ["CARD"] and "tasks complete" in " ".join(seen[1:2]) and "battle card" not in " ".join(seen)
            print(dev, part, job, "good" if good else "WRONG", [x[:90] for x in seen], flush=True)
            if not good: faults.append(job)
            for _ in range(40): p.evaluate(CLOSE); p.wait_for_timeout(50)
        p.close()
print("PASS" if not faults else f"FAIL {faults}")
sys.exit(bool(faults))
