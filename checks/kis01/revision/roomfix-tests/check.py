"""Offline Chromium checks for KIS rooms.

From revision/, run python roomfix-tests/check.py Station.html
or select routes, e.g. python roomfix-tests/check.py Station.html jo labels.
Use --out /tmp/rooms to save pictures. No live accounts are touched.

Each route has its own local browser state. Door, monitor, retry and grid use
fresh play. The label check walks a cadet into and out of an overlap. Items
and drain supply specific objects to isolate responses. The naming preview
uses five fitted parts. Pip supplies three marks and varies the key card state.
This isolates dialogue priority from the separate three-job engine journey.
The small pictures here show the isolated room patch before the wider station
controls are combined. They are examples for visual comparison.
"""
import argparse
import shutil
from pathlib import Path
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright

sizes = [(1024,768), (1180,820), (768,1024), (820,1180), (390,660), (390,760), (844,390)]


# The last button says goodbye to people and "Step back" from things. See goodbye.py.
WAYS_OUT=["Leave","Step back","Leave it there","Not now","Goodbye!","See you later!","Bye for now!","See you soon!"]
def way_out(page):
    words=page.locator('dialog[open] button:visible').all_text_contents()
    return next(w.strip() for w in reversed(words) if w.strip() in WAYS_OUT)


class Visit:
    def __init__(self, browser, url, out):
        self.out = out
        self.p = p = browser.new_page(viewport=dict(width=390,height=760), has_touch=True, is_mobile=True)
        self.errors = []
        p.on("pageerror",lambda err:self.errors.append(str(err)))
        p.set_default_timeout(30000)
        p.goto(url,timeout=90000)
        self.e, self.delay = p.evaluate, p.wait_for_timeout
        self.delay(960)
        assert self.room() == "dock" and not self.errors, self.errors

    def photo(self, name):
        if self.out:
            self.out.mkdir(exist_ok=True, parents=True)
            self.p.screenshot(path=self.out/(name + ".jpg"), quality=82)

    def room(self):
        return self.e("rehearsal.story.room")

    def size(self, width, height):
        self.p.set_viewport_size(dict(width=width,height=height))
        self.delay(380)

    def settle(self):
        self.delay(260)
        for _ in range(260):
            if self.e("!rehearsal.engine.busy && !rehearsal.engine.walking"): break
            self.delay(100)
        else:
            raise TimeoutError("walk did not finish")
        self.delay(190)
        assert not self.errors, self.errors

    def point(self, x, y):
        self.p.touchscreen.tap(x,y)
        self.settle()

    def tap(self, key):
        print("tap", key)
        x,y = self.e("""key=>{
          const [x,y,u,v]=rehearsal.world.here(key).box;
          const b=document.querySelector('.rm-stage').getBoundingClientRect();
          return [b.left+(x+u)*b.width/4000, b.top+(y+v)*b.height/2250]
        }""",key)
        self.point(x,y)

    def body(self, selector):
        x,y = self.e("""selector=>{
           const r=Array.from(rehearsal.engine.roomEls[S.tally.room].querySelectorAll(selector)).find(node=>node.getClientRects().length).getBoundingClientRect();
           return [r.x+r.width/2,r.y+r.height*.48]
        }""",selector)
        self.point(x,y)

    def go(self, dest):
        self.tap(self.room()+"_"+dest)
        assert self.room()==dest, (self.room(),dest)

    def gift(self, *items):
        # Isolate an item response without replaying the separate discovery tests.
        self.e("items=>{for(const k of items){rehearsal.story.taken[k]=true;rehearsal.story.pocket.push(k)}}", items)

    def use(self, item):
        print("use", item)
        for sel in ["#packBtn",'[data-inv="kis:'+item+'"]','[data-iv=use]']:
            self.p.locator(sel).tap()
        self.delay(270)

    def choose(self, label):
        if label=='Leave':label=way_out(self.p)
        print("button", label)
        self.p.get_by_role('button',name=label,exact=True).tap()
        self.delay(270)
        assert not self.errors, self.errors

    def read(self, contains):
        line = self.p.locator("#cardtext").inner_text()
        print(line)
        assert contains in line, line

    def labels(self):
        tag=".rm-mate:not(.fixture)"
        visible="""()=>{
          const dock=rehearsal.engine.roomEls.ks_dock;
          return Array.from(dock.querySelectorAll('.rm-mate')).filter(node=>node.getClientRects().length&&
            getComputedStyle(node).visibility!=='hidden').map(node=>node.textContent).sort();
        }"""
        assert self.e(visible)==["Jo","Sam"]
        self.photo("dock")
        self.size(1024,768)
        self.photo("wide")
        # Walk *behind* Sam, then across his name. The tag clears the helmet.
        self.point(422,293)
        self.e("rehearsal.engine.walkTo(829,655,()=>{})")
        self.settle()
        assert self.e(visible)==["Jo"]
        self.e("rehearsal.engine.walkTo(981,718,()=>{})")
        self.settle()
        assert self.e(visible)==["Jo","Sam"]
        self.body(tag)
        self.read("flying")
        self.choose("Leave")
        self.go("shield")
        self.body(tag)
        self.read("Coach Rae says, “A little ship")
        self.choose("The little ship")
        self.read("shield ready")

    def door(self):
        self.photo("dock")
        self.point(201,120)
        assert self.room()=="mess"
        self.go("dock")
        self.point(190,149)
        assert self.room()=="mess"
        self.go("dock")
        self.body("[data-prop=earth]")
        self.read("Earth")
        self.choose("Look closer")
        assert "town" in self.p.locator("#closeLook").inner_text()
        self.photo("earth")
        self.choose("Leave")
        self.go("shield")
        self.size(390,625)
        self.photo("shield")
        print("stage",self.p.locator(".rm-stage").bounding_box())
        self.point(195,246)
        assert self.room()=="weapons"

    def jo(self):
        self.tap("jo")
        self.choose("How can I help?")
        self.read("“You can fix the shield from here using my computer. It’s part of your pilot training. One day you may need to fix your own shield.”")
        self.choose("Help the Firefly")
        self.read("spaceship")
        assert self.e("READ.open && document.querySelector('#cardok').disabled")
        self.body("[data-prop=rescue_monitor]")
        assert self.e("READ.open && !S.done.calib && document.querySelector('#cardok').disabled")
        self.p.locator("#cardrow [data-tb='0']:enabled").wait_for()
        self.photo("handover")
        self.body("[data-prop=rescue_monitor]")
        self.read("pilot calls")

    def resume(self):
        # Reproduce the phone visitor's saved order, including a wrong answer.
        self.e("""()=>{
          const s=rehearsal.story;
          Object.assign(s.shuttleRepair,{left:60,full:95,levels:[12,12,12,12,12],
            phase:'order',digits:'5',notice:'That makes 65. You need more.'});
          kisTab.store('kis-fg-story-01',JSON.stringify(s));
        }""")
        self.p.reload(timeout=90000)
        self.delay(1100)
        self.tap('rescue_monitor')
        self.read('You fixed the shield')
        self.photo('pilot')
        self.choose('Continue repair')
        assert 'That makes 65' in self.p.locator('#closeLook').inner_text()
        self.photo('continued')
        assert self.e("rehearsal.story.shuttleRepair.digits==='5'&&!S.done.calib")

    def items(self):
        self.size(1024,768)
        self.photo("wide")
        self.tap("cap")
        self.choose("Take")
        if self.e("READ.open"): self.p.tap("#cardok")
        self.use("cap")
        self.body(".spr .cad")
        self.read("helmet")
        assert self.e("rehearsal.story.pocket.includes('cap') && document.querySelector('#aim').hidden")
        self.p.tap("#cardok")
        self.use("cap")
        self.body(".mate img")
        self.read("Who turned out the lights")
        self.p.tap("#cardok")
        self.gift("wrench")
        self.use("wrench")
        self.tap("locker")
        self.read("keypad")
        assert self.e("rehearsal.story.pocket.includes('wrench') && document.querySelector('#aim').hidden")
        self.p.tap("#cardok")
        self.e("""()=>{
          S.pv=Object.fromEntries(['Shield','Engine Core','Weapons','Navigation','Power'].map(k=>[k,{i:0}]));
          kisNames();
        }""")
        self.photo("naming")
        assert self.p.locator(".kis-ship [class^=mounted-]").count()==6

    def drain(self):
        self.go("shield")
        self.gift("magnet")
        self.use("magnet")
        self.tap("well")
        assert "below it" in self.p.locator("#closeLook").inner_text()
        assert self.p.locator('#closeLook [data-bars=closed]').count()==1
        self.photo("short")
        self.choose("Leave")
        self.use("magnet")
        self.tap("grate")
        assert self.p.locator('#closeLook [data-bars=closed]').count()==1
        self.photo("clip")
        self.choose("Take")
        if self.e("READ.open"): self.p.tap("#cardok")
        self.gift("string")
        self.p.tap("#packBtn")
        self.p.tap('[data-inv="kis:magnet"]')
        self.choose("Join with…")
        self.p.tap('[data-inv="kis:string"]')
        self.choose("Use")
        self.tap("well")
        assert self.p.locator('#closeLook [data-bars=closed]').count()==1
        self.photo("stick")
        self.choose("Look at the key")
        self.choose("Take")
        assert self.e("['card','key','magnet','string'].every(k=>rehearsal.story.pocket.includes(k))")


    def retry(self):
        self.go("shield")
        self.tap("battle")
        self.choose("Try it")
        def readings():
            results = []
            for w,h in sizes:
                self.size(w,h)
                result = self.e("""()=>{
                    const rect=q=>document.querySelector('.af '+q).getBoundingClientRect();
                    const charge=rect('.sr-main'), one=rect('[data-unit="1"]');
                    const clear=rect('[data-unit="clear"]'),back=rect('[data-unit="back"]');
                    if(charge.bottom>innerHeight||one.top<0||clear.width<44||back.width<44)
                       throw Error('A control is clipped or too small');
                    if(clear.top===back.top&&clear.left>back.left)throw Error('Wrong erase order');
                    return [one.top,charge.top];
                }""")
                print(w,h,result)
                results.append(result)
            return results
        first = readings()
        self.choose("1")
        self.choose("Charge")
        wrong = readings()
        assert first==wrong, (first,wrong)
        self.size(390,660)
        self.photo("retry")
        self.choose("Clear")
        self.choose("1")
        self.choose("Erase one digit")
        assert self.p.locator('#shieldAnswer').inner_text() == "?"

    def grid(self):
        self.go("shield")
        self.tap("grid")
        self.choose("Try it")
        gain = 1+self.e("rehearsal.story.shieldPractice.grid.variant||0")
        for n in str(gain*12): self.choose(n)
        self.choose("Check total")
        self.choose("Enter a number")
        for n in str(gain*4): self.choose(n)
        self.choose("Check plan")
        for wh in sizes:
            self.size(*wh)
            assert self.p.locator(".eg-row strong").all_text_contents() == ["A · Before","A · Backup"]
            assert self.e("""[...document.querySelectorAll('.eg-row')].every(r=>r.scrollWidth<=r.clientWidth+1 &&
                r.querySelector('strong').scrollWidth<=r.querySelector('strong').clientWidth+1)"""), wh
        self.size(390,660)
        self.photo("row")
        self.choose(str(gain))
        self.choose("Start backup")
        self.photo("credit")
        assert self.e("S.done.grid&&rehearsal.story.shieldPractice.grid.step===3&&rehearsal.story.shieldPractice.grid.job===0")
        assert "“The shield held! I can fix D now.”" in self.p.locator(".eg").inner_text()
        self.choose("Back to Shield Bay")
        assert self.e("S.done.grid && S.cards.filter(c=>c.task==='grid').length===1")

    def pip(self):
        self.go("mess")
        self.go("engine")
        self.e("""()=>{
          Object.assign(S.done,{core:true,species:true,starmap:true});
          S.parts.push("Engine Core");
        }""")
        for state in ("unknown","shelf","bag","returned"):
            self.e("""state=>{
                const s=rehearsal.story;
                if(state==="shelf")s.open=true;
                if(state==="returned"){
                    s.pocket=s.pocket.filter(k=>k!=="pippass");
                    s.handed.push({thing:"pippass",at:"pip"});
                    rehearsal.repaint();
                }
            }""",state)
            if state=="bag": self.gift("pippass")
            self.body(".mate img")
            self.read("earned your Engine Core")
            choices=self.p.locator("#cardrow [data-tb]").all_text_contents()
            assert choices[0]=="Choose my engine"
            if state=="returned":
                self.photo("tools")
                assert "About your key card…" not in choices
                self.choose("Leave")
                break
            if state=="unknown":
                self.photo("pip")
                assert not self.e("rehearsal.story.pipAsked")
            self.choose(choices[1])
            self.read({"unknown":"locker","shelf":"shelf","bag":"key card"}[state])
            self.choose("Leave")

def run():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("html", type=Path)
    parser.add_argument("routes", nargs="*")
    parser.add_argument("--out", type=Path)
    args=parser.parse_args()
    class Local(BaseHTTPRequestHandler):
        def do_GET(self):
            if self.path != "/Station.html":
                return self.send_error(404)
            self.send_response(200)
            self.send_header("Content-Type","text/html")
            self.end_headers()
            with args.html.open('rb') as f:
                shutil.copyfileobj(f,self.wfile)

        def log_message(self,*args): pass

    with ThreadingHTTPServer(("127.0.0.1",0),Local) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever,daemon=True).start()
        url="http://127.0.0.1:%d/Station.html"%server.server_port
        browser=pw.chromium.launch(executable_path=shutil.which("chromium"))
        try:
            for route in args.routes or ["door","jo","resume","items","drain","retry","grid","pip","labels"]:
                print("Checking",route)
                v=Visit(browser,url,args.out)
                try:
                    getattr(v,route)()
                    assert not v.errors,v.errors
                    print("PASS",route)
                except Exception:
                    v.photo(route+"-failed")
                    print("Errors", v.errors)
                    raise
                finally:
                    v.p.close()
        finally:
            server.shutdown()
            browser.close()


if __name__=="__main__":
    run()
