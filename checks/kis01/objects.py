"""KIS-01 station interaction regression, Playwright and Chromium.
Use python3 checks/kis01/objects.py docs/next/index.html from the repo root.
No school service, each room is synthetic. Touch points are CSS pixels from
the actual camera. Normal movement is retained. Some reading overlays are off.
"""
from pathlib import Path
import sys,os,shutil
from playwright.sync_api import sync_playwright

client = Path(sys.argv[1] if len(sys.argv)>1 else 'docs/next/index.html').resolve()
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'))
    c = b.new_context(has_touch=True, viewport={'width':1180,'height':745},service_workers='block')
    c.route('**/*', lambda r:r.fulfill(path=client, content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p=c.new_page()
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.set_default_timeout(9000)
    ev=p.evaluate
    p.goto('http://localhost/next/')
    ev("""() => {
      const s=Object.assign(fresh(),{mode:'station',storyTold:true,cadet:1,ship:'Test',tut:3,battleSeen:1,cols:3,rows:3});
      localStorage.setItem(KEY,JSON.stringify(s)); sessionStorage.setItem(KEY,JSON.stringify(s));
    }""")
    p.reload()
    p.wait_for_function("S.mode==='station' && vw>0 && vh>0")
    p.wait_for_timeout(380)
    ev("while(READ.open)readOk(true); READ.on=false; window.GMQ_NO_CARDPOP=true")
    def frame():
        ev("()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(true))))")
    def at(room,x,y):
        ev("""([room,x,y])=>{
          if(widget)closeToy();
          sBtnsHide();clearPick();sClearTool();
          S.room=room; S.seen=[room]; P.route=[]; P.then=null;
          P.x=S.x=x; P.y=S.y=y; FOCUS=null; hover=null; snap=true;
          drawStatus();setPlace();
        }""",[room,x,y])
        frame()
    def tap(x,y,want=None,source='world'):
        pt=ev("""([x,y,t])=>{FOCUS=null;
          const r=cv.getBoundingClientRect();
          return [r.left+(t==='world'?sx(x):x),r.top+(t==='world'?sy(y):y)];
        }""",[x,y,source])
        where=(ev('S.room'),x,y,want)
        assert ev("([x,y])=>document.elementFromPoint(x,y)===cv",pt),('obstructed',where,pt)
        p.touchscreen.tap(*pt)
        frame()
        p.wait_for_function('!P.route.length')
        frame()
        assert not errors,errors
        if want:
            actual=ev('FOCUS && FOCUS.id')
            assert actual==want,(where,actual,ev("[S.room,S.x,S.y,lines.slice(-2),sInk.filter(h=>h.id)]"))
    def ink(code,want=None):
        q=ev("()=>{const h=sInk.find(o=>"+code+");return h&&[h.x,h.y]}")
        assert q,(code,ev('sInk'))
        tap(*q,want,source='ink')
    def last():
        return ev("lines.filter(l=>l.text).slice(-1)[0].text")
    def choose(label):
        p.locator('#sbtns button').filter(has_text=label).first.tap()
        frame()
    at('dock',18,12)
    tap(19.2,9.65,'ship')
    ink("o.id==='ship' && o.w",'ship')
    assert 'Open the hatch' in p.locator('#sbtns').inner_text()
    at('dock',14,4)
    for x in (13,14,15): tap(x+.5,3.5,'dockglass')
    tap(14.2,8.35,'stack')
    tap(20.5,3.5,'sign')
    tap(23.5,3.5,'vent')
    tap(22.5,3.5)
    assert 'metal' in last(),last()
    at('dock',16,12)
    tap(15.5,13.5,'crate')
    choose('Push the crate')
    p.wait_for_function("S.gap")
    tap(15.55,14.5,'gap')
    assert not ev('S.poster')
    choose('Crawl in')
    p.wait_for_function("S.room==='tunnel'")
    ev("snap=true")
    frame()
    tap(15.5,15.5)
    assert ev('S.room==="tunnel" && S.y===14') and 'dark' in last().lower(),last()
    tap(15.5,14.5)
    assert ev('S.room==="dock"')
    print('PASS dock windows, ship label, sign, stack, vent, wall, crate and dark gap')
    at('shield',2,8)
    for y in (7,8,9,10,11): tap(1.5,y+.5,'window')
    tap(3.5,11.5,'grate')
    assert 'card' in last().lower()
    at('shield',5,8)
    tap(6.5,8.32,'panel')
    ink("o.id==='grid' && o.radius",'grid')
    assert 'Fill the grid' in p.locator('#sbtns').inner_text()
    at('shield',8,8)
    tap(8.5,9.5,'mat')
    tap(9.5,11.5,'robot')
    tap(9.4,5.4,'poster')
    print('PASS all shield windows, grate, rings, badge, token mat, robot and poster')
    at('nav',29,8)
    tap(27.5,6.5,'drawer')
    tap(30.5,8.19,'table')
    tap(33.35,8.95,'scale')
    tap(35.5,8.46,'gauge')
    at('nav',27,9)
    tap(29.5,10.5,'chair')
    choose('Roll the chair')
    p.wait_for_function('S.chair')
    tap(29.5,10.53,'bolt')
    for i,(x,y) in enumerate(ev('PILE')):
        tap(x+.5,y+.5,'scale')
        assert ev('CARGO['+str(i)+'][0]') in last(),(i,last())
        assert ('Voltara needs' in last()) == (i in (7,5))
    ev('S.done.cargo=1;S.cargoPick=[0,1,2,5,6,7,9]')
    at('nav',31,9)
    tap(32.57,11.91,'scale')
    assert 'Space food' in last()
    tap(30.5,11.5,'scale')
    assert 'stays here' in last()
    print('PASS drawer, compass, dial, fuel, chair/bolt, all loose cargo, loaded and left crates')
    at('launch',28,2)
    for x in range(27,34): tap(x+.5,.36,'launchglass')
    tap(29.76,1.4,'console')
    tap(32.69,3.3,'console')
    tap(30.5,3.0,'console')
    assert 'Check ship' in p.locator('#sbtns').inner_text()
    print('PASS launch windows, console edge, rails and pad')
    at('engine',6,3)
    tap(9.5,.47,'valve')
    tap(3.5,.4,'scanner')
    tap(6.94,1.4,'core')
    at('engine',4,4)
    tap(2.5,4.5,'toolbox')
    tap(10.5,4.4,'easel')
    print('PASS fallback room with valve, heat scanner, engine, toolbox and test screen')
    at('weapons',6,15)
    tap(4.5,13.5,'rack')
    tap(9.5,13.5,'wall9')
    tap(7.5,14.42,'drones')
    tap(6.5,17.6,'cannon')
    tap(2.5,17.5,'ammo')
    at('weapons',8,15)
    tap(10.5,17.6,'junk')
    print('PASS racks, wall, drone, cannon, box and rusty drone')
    at('power',27,15)
    tap(29.5,13.5,'cells')
    tap(31.5,13.5,'board')
    tap(34.5,13.5,'fusebox')
    assert not ev("thingAt(33,17)")
    ev('S.fuse=true');frame()
    tap(33.5,17.5,'plate')
    tap(28.5,17.5,'bench')
    tap(26.5,17.5,'battery')
    ev('S.poster=true')
    at('store',20,16)
    tap(22.5,16.5,'chest')
    print('PASS power cells unobstructed, board, box, plate, bench, battery and lit chest')
    at('dock',19,12)
    ev("S.inv=['wrench'];sAimTool('wrench','put')")
    frame()
    tap(21.5,13.5)
    assert ev("!has('wrench') && S.floorIt.some(f=>f[0]==='wrench' && f[2]===21 && f[3]===13)")
    at('dock',20,13)
    ink('o.floor && o.floor[0]==="wrench"')
    choose('Take the wrench')
    p.wait_for_function("has('wrench')")
    p.tap('#kisMap')
    assert p.locator('#stationMap .dm-here').inner_text().strip() == 'Arrival Dock'
    p.tap('#stationMap button')
    assert not errors,errors
    print('PASS floor destination, label recovery and map tap')
    b.close()
