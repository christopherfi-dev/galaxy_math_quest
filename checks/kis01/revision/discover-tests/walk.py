"""Offline touchscreen regression. Pass a built Station.html and a journey name."""
from itertools import combinations
from pathlib import Path
import argparse, shutil, threading
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('html',type=Path)
parser.add_argument('journey',choices=['station','gear','cargo','old','join'])
parser.add_argument('--shots',type=Path)
parser.add_argument('--portrait',action='store_true')
parser.add_argument('--reduced',action='store_true')
args=parser.parse_args()
# The last button says goodbye to people and "Step back" from things. See goodbye.py.
WAYS_OUT=["Leave","Step back","Leave it there","Not now","Goodbye!","See you later!","Bye for now!","See you soon!"]
def way_out(page):
    words=page.locator('dialog[open] button:visible').all_text_contents()
    return next(w.strip() for w in reversed(words) if w.strip() in WAYS_OUT)

def play(p):
    errors=[]
    p.set_default_timeout(13000)
    p.on('pageerror',lambda err:errors.append(str(err)))
    # Never request a public game, real account, font or API.
    class TrialFile(BaseHTTPRequestHandler):
        def do_GET(self):
            if self.path!='/Station.html':return self.send_error(404)
            data=args.html.read_bytes()
            self.send_response(200)
            self.send_header('Content-Type','text/html; charset=utf-8')
            self.send_header('Content-Length',str(len(data)))
            self.end_headers()
            self.wfile.write(data)
        def log_message(self,*a):pass
    server=ThreadingHTTPServer(('127.0.0.1',0),TrialFile)
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/Station.html'
    p.route('**/*',lambda r:r.continue_() if r.request.url==url else r.abort())
    p.goto(url,timeout=90000)
    e=p.evaluate
    wait=p.wait_for_timeout
    wait(720)
    def snap(name):
        if args.shots:
            args.shots.mkdir(exist_ok=True,parents=True)
            p.screenshot(path=args.shots/(name+'.jpg'),quality=78)
    def check(expr):
        assert not errors,errors
        assert e(expr),expr
    def read():
        for _ in range(6):
            if not e('READ.open'):return
            p.tap('#cardok');wait(300)
    def choose(label):
        if label=='Leave':label=way_out(p)
        print('Choose',label)
        p.get_by_role('button',name=label,exact=True).tap()
        wait(315)
    def settle():
        wait(260)
        for _ in range(152):
            if e("!rehearsal.engine.walking&&!rehearsal.engine.busy"):break
            wait(100)
        wait(250)
        assert not errors,errors
    def touch(key,x=None,y=None):
        read()
        print('Tap',key)
        if x is None:
            x,y=e("""id=>{
                const [l,t,r,b]=rehearsal.world.here(id).box;
                return [(l+r)/2,(t+b)/2]
            }""",key)
        b=p.locator('.rm-stage').bounding_box()
        p.touchscreen.tap(b['x']+x*b['width']/2000,b['y']+y*b['height']/1125)
        settle()
    def go(*places):
        for dest in places:
            touch(e('rehearsal.story.room')+'_'+dest)
            check("rehearsal.story.room==='"+dest+"'")
    def bag(k,how='use'):
        read()
        print('Bag',k,how)
        p.tap('#packBtn')
        item=p.locator('[data-inv="kis:'+k+'"]')
        for _ in range(8):
            if item.count():break
            p.tap('[data-ipg="1"]')
        item.tap()
        p.tap('[data-iv="'+how+'"]')
        wait(200)
    def card():
        for _ in range(100):
            read()
            if p.locator('#gmqc-add').is_visible():break
            wait(150)
        p.tap('#gmqc-add')
        for _ in range(126):
            if e("!GMQCards.isOpen()"):break
            wait(100)
        check('!S.cards.some(c=>c.unseen)')
        print('Card',e('S.cards.at(-1).why'))
    def reload():
        before=e('[rehearsal.story.room,S.cards,S.secrets,rehearsal.story.pocket,rehearsal.story.load]')
        p.reload(timeout=90000);wait(850)
        assert not errors, errors
        assert before==e('[rehearsal.story.room,S.cards,S.secrets,rehearsal.story.pocket,rehearsal.story.load]')
        print('Reload',before[0],before[2],len(before[1]))
    def launch_gear():
        # Find the fuse first, before learning about it from the steam pipe.
        go('shield','weapons')
        snap('weapons')
        touch('ammo');choose('Open');read()
        bag('fuse');touch('junk');read()
        check('rehearsal.story.pocket.includes("fuse")&&!rehearsal.story.junk')
        go('shield','engine')
        snap('engine')
        touch('valve');choose('Turn');read()
        touch('toolbox');choose('Open');read()
        snap('oil')
        reload()
        go('shield','weapons')
        bag('oil');touch('junk');card()
        check('rehearsal.story.junk&&rehearsal.story.pocket.includes("oil")')
        reload()
        go('shield','dock','nav')
    def chair():
        touch('chair');choose('Sit down');read()
        check('!rehearsal.story.chair')
        touch('chair');choose('Push');read()
        snap('rolled')
        reload()
        touch('bolt');choose('Take');card()
        touch('chair');choose('Push');read()
        check('rehearsal.story.taken.bolt&&S.secrets.includes("bolt")')
    def cargo():
        room='rehearsal.engine.roomEls.ks_nav'
        check(room+'.querySelectorAll("[data-prop^=freight-]").length===11')
        snap('eleven')
        touch('nav_power');choose('Leave');read()
        check('!rehearsal.story.loaded')
        touch('scale',670,817);choose('Load the lift')
        weights=e("Array.from(document.querySelectorAll('.cl [data-crate] b'),b=>+b.innerText.match(/[0-9]+/)[0])")
        ids=next(c for c in combinations(range(11),7) if {5,7}.issubset(c) and sum(weights[i] for i in c)==30)
        for i in ids[:3]:p.tap(f'.cl [data-crate="{i}"]')
        choose('Leave');read()
        check(room+""".querySelectorAll('[data-chosen][opacity="1"]').length===3""")
        reload()
        snap('three')
        touch('crate',1104,861)
        check('document.querySelectorAll(".cl [aria-pressed=true]").length===3')
        for i in ids[3:]:p.tap(f'.cl [data-crate="{i}"]')
        for n in '29':p.tap(f'.cl [data-unit="{n}"]')
        choose('Weigh');check('!rehearsal.story.loaded&&!S.done.cargo')
        for n in '30':p.tap(f'.cl [data-unit="{n}"]')
        choose('Weigh');check('rehearsal.story.loaded&&S.done.cargo')
        choose('Collect my battle card');card();wait(1100)
        check(room+'.querySelectorAll("[data-prop^=freight-]").length===4')
        check('S.cards.filter(c=>c.task==="cargo").length===1')
        snap('four')
        reload()
        touch('cargo');choose('Leave');read()
        go('power')
    def power():
        snap('unlit')
        check('!rehearsal.story.fuse')
        bag('bolt');touch('fusebox');read()
        check('rehearsal.story.pocket.includes("bolt")&&!rehearsal.story.fuse')
        bag('fuse');touch('fusebox');read()
        check('rehearsal.story.fuse&&!rehearsal.story.pocket.includes("fuse")')
        snap('lit')
        reload()
        touch('plate');choose('Lift');card()
        reload()
        check('!rehearsal.story.pocket.includes("fuse")&&rehearsal.story.taken.platechip')
        touch('plate');choose('Leave');read()
        go('nav')
    def prior_finds():
        touch('wing');choose('Open');choose('Take the wrench');read()
        bag('wrench');touch('dockvent');choose('Leave it here');read();card()
        touch('locker');choose('Enter passcode')
        for k in str(e('rehearsal.story.pipNumber')):
            p.locator('#moonView').get_by_role('button',name=k,exact=True).tap()
        p.locator('#moonView').get_by_role('button',name='Unlock',exact=True).tap()
        wait(670);choose('Take magnet');read()
        go('shield')
        bag('wrench');touch('robot',352,701);read();card()
        bag('magnet');touch('grate');choose('Take');read()
        touch('poster');choose('Look behind');choose('Press');read()
        go('dock')
        touch('dock_tunnel');choose('Push');wait(900)
        choose('Go down');settle();touch('tunnel_store');choose('Follow the tracks');settle()
        touch('chest');choose('Open');choose('Leave');read();card()
        go('tunnel','dock','nav')
        bag('card');touch('drawer');choose('Take');read()
        go('launch')
        bag('chart');touch('console');choose('Map')
        wait(480);snap('map')
        check('document.querySelector("[data-deck-room=ks_nav]").textContent.includes("★")')
        check('!document.querySelector("[data-deck-room=ks_dock]").textContent.includes("★")')
        p.keyboard.press('Escape');wait(500)
        go('nav','dock');reload()
    def old():
        # Synthetic pre-credit story. An existing robot card must retain its
        # original ID and a genuinely missing chest award must recover once.
        e("""()=>{
          const s=rehearsal.story;
          Object.assign(s,{up:true,drawer:true,scanned:true,armFixed:true,chest:true,open:true,wingOpen:true,
            ventOpen:true,moved:true,light:true});
          s.seen.push('store');s.taken.card=true;s.taken.chart=true;
          kisTab.store('kis-fg-story-01',JSON.stringify(s));
          S.secrets=['wrench','vent'];
          S.cards.push({...GMQCards.record(GMQCards.pick(55,'rare',[]),'For repairing the robot’s arm.'),unseen:false});
          save();
        }""")
        before=e('S.cards[0].id')
        p.reload(timeout=90000);wait(800)
        print(e("[S.secrets,S.cards.map(c=>[c.id,c.why,c.unseen])]"))
        check('S.secrets.length===11&&S.cards.length===3&&S.cards.filter(c=>c.unseen).length===2')
        assert before==e('S.cards[0].id')
        reload()
        # Start with boots where a previous version left open floor.
        # Both the partial load and the robot should survive the move.
        e('''()=>{
          const s=rehearsal.story;
          Object.assign(s,{room:'nav',load:[1,5,7],total:'9'});
          if(!s.seen.includes('nav'))s.seen.push('nav');
          kisTab.store('kis-fg-story-01',JSON.stringify(s));
          Object.assign(S.tally,{room:'ks_nav',x:964,y:934,robotRoom:'ks_nav',rx:1056,ry:919});
          S.cards.forEach(c=>delete c.unseen);
          save();
        }''')
        p.reload(timeout=90000);wait(730)
        check('S.cards.length===3&&S.secrets.length===11&&S.tally.room==="ks_nav"')
        check('rehearsal.story.load.join()==="1,5,7"&&rehearsal.story.total==="9"')
        check('[[TS().x,TS().y],[TS().rx,TS().ry]].every(([x,y])=>rehearsal.engine.walkable(rehearsal.world.rooms.ks_nav,x,y))')
    def join():
        def other(k):p.tap('[data-inv="kis:'+k+'"]');wait(315)  # The bag asks for the other thing.
        e("""()=>{const s=rehearsal.story;s.taken={magnet:true,string:true,wrench:true,cap:true,ball:true,fuse:true,oil:true,card:true};kisTab.store('kis-fg-story-01',JSON.stringify(s))}""")
        p.reload(timeout=90000);wait(820)
        bag('wrench','join');other('string');choose('Leave');read()
        check('!rehearsal.story.tied&&rehearsal.story.pocket.length===8')
        bag('magnet','join');other('string');choose('Leave');read()
        check('rehearsal.story.tied&&invAll().length===7')
        reload()
        bag('magnet','untie');choose('Leave');read()
        check('!rehearsal.story.tied&&invAll().length===8')
        go('shield');bag('string');touch('well');read()
        check('!rehearsal.story.raised')
        bag('string','join');other('magnet');choose('Use');touch('well')
        choose('Look at the key');choose('Take');read()
        check('rehearsal.story.raised&&rehearsal.story.taken.key')
    try:
        check("rehearsal.story.room==='dock'")
        if args.journey=='old':old()
        elif args.journey=='join':join()
        elif args.journey=='cargo':
            go('nav');cargo();go('nav');reload()
        elif args.journey in ('gear','station'):
            if args.journey=='station':prior_finds()
            launch_gear();chair();cargo();power()
            if args.journey=='station':
                check('Object.keys(SEC_ROOM).every(k=>S.secrets.includes(k))&&S.secrets.length===18')
                check('new Set(S.cards.map(c=>c.why)).size===7 && S.cards.length===7')
                reload()
        assert not errors,errors
        print('PASS',args.journey)
    except BaseException:
        print(errors,e('document.body.innerText.slice(-650)'))
        snap('failure')
        raise

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
        w,h=(768,1024) if args.portrait else (1024,768)
        page=browser.new_page(viewport=dict(width=w,height=h),has_touch=True,is_mobile=True,
                              reduced_motion='reduce' if args.reduced else 'no-preference')
        play(page)
        browser.close()
