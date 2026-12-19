"""Run local Tally touch journeys, recording transitions and blocked targets. No pupil accounts."""
import argparse,shutil,math
from playwright.sync_api import sync_playwright
from trial import page,asset,CSP,IMAGES
from pathlib import Path

def exercise(browser,html,images,width,height,zoom,folder,mustard=False):
    tag=str(width)+('-zoom' if zoom else '-fit')
    p=browser.new_page(viewport={'width':width,'height':height},has_touch=True)
    errors=[]
    p.on('pageerror',lambda ex:errors.append(str(ex)))
    def route(r):
        if r.request.resource_type=='document':
            r.fulfill(body=html,content_type='text/html',headers={'Content-Security-Policy':CSP})
        elif path:=asset(r.request.url,images):r.fulfill(path=path)
        else:r.abort()
    p.route('**/*',route)
    p.goto('http://localhost:8942/demo/')
    p.set_default_timeout(6500)
    e=p.evaluate
    def photo(name):
        if folder:
            folder.mkdir(exist_ok=True,parents=True)
            p.screenshot(path=folder/(tag+'-'+name+'.jpg'),quality=87)
    def start():
        p.wait_for_timeout(550)
        assert not errors,errors
        if e('READ.open'):
            p.locator('#cardok').tap(timeout=12000)
        p.wait_for_timeout(400)
        e('READ.on=false')
        if zoom and e('document.querySelector(".deck-zoom:not(#deckMap)").ariaPressed!=="true"'):
            p.tap('.deck-zoom:not(#deckMap)')
            p.wait_for_timeout(250)
        e('''()=>{
          const a=rehearsal.engine;
          window.trace=[];
          function sample(t){
            const s=TS(),el=a.cadetEl()[s.face],b=el.getBoundingClientRect();
            trace.push([s.room,s.x,s.y,a.walking,a.busy,Math.round(t),a.walkable(a.ROOMS[s.room],s.x,s.y),b.height]);
            requestAnimationFrame(sample);
          }
          requestAnimationFrame(sample);
        }''')
    start()
    def point(x,y):
        return e('''([x,y])=>{
            const b=document.querySelector('.rm-stage').getBoundingClientRect();
            const X=b.x+b.width*x/2000,Y=b.y+b.height*y/1125;
            return [Math.round(X),Math.round(Y),document.elementFromPoint(X,Y)?.className||'outside'];
        }''',[x,y])
    def status():return e('[TS().room,TS().x,TS().y,READ.open,!!widget,$("toy").innerText.slice(0,65)]')
    def touch(x,y,expect=None):
        if zoom and expect and not e('document.querySelector(".deck-zoom:not(#deckMap)").ariaPressed==="true"'):
            p.tap('.deck-zoom:not(#deckMap)')
            p.wait_for_timeout(350)
        a,b,hit=point(x,y)
        if a<3 or a>width-3:
            # Look across the room by walking on visible floor. A tap outside
            # the current camera image is never used as a substitute.
            xx=530 if a<3 else 1470
            u,v,_=point(xx,760)
            if not 5<u<width-5:u=75 if a<3 else width-75
            p.touchscreen.tap(u,v)
            p.wait_for_timeout(200)
            for _ in range(110):
                if not e('rehearsal.engine.walking'):break
                p.wait_for_timeout(60)
            a,b,hit=point(x,y)
        assert 0<a<width and 0<b<height,(tag,'off screen',x,y,a,b)
        if zoom and expect:
            assert e('document.querySelector(".deck-zoom:not(#deckMap)").ariaPressed==="true"'), (tag,expect)
        e('trace.length=0')
        p.touchscreen.tap(a,b)
        p.wait_for_timeout(130)
        for _ in range(130):
            if e('!rehearsal.engine.busy&&!rehearsal.engine.walking'):break
            p.wait_for_timeout(50)
        else:raise AssertionError(('stalled',status()))
        p.wait_for_timeout(240)
        assert not errors,errors
        s=status()
        rows=e('trace')
        assert all(q[6] for q in rows),(tag,'illegal feet',next(q for q in rows if not q[6]))
        if expect:
            route=list(dict.fromkeys(q[0] for q in rows))
            print(tag,expect,route,s[:3],str(hit)[:22])
            if s[0]!=expect[0] or math.dist(s[1:3],expect[1:])>1:
                photo('failed')
                raise AssertionError((tag,x,y,a,b,hit,s,expect))
            assert len(route)==2 and any(q[4] for q in rows),route
    if mustard:
        def count():
            return e("invAll().filter(x=>x.id==='tp:mustard').length")
        def press(label):
            p.get_by_role('button',name=label,exact=True).tap()
            p.wait_for_timeout(350)
        touch(700,250)
        assert e('TS().cool&&!!widget') and count()==0
        photo('offer')
        press('No, leave it')
        assert count()==0 and not e('TS().taken.mustard')
        photo('leave')
        touch(700,250)
        p.reload()
        start()
        assert count()==0 and e('TS().cool&&!TS().taken.mustard')
        touch(700,250)
        press('Yes, take it')
        assert count()==1 and e('TS().taken.mustard')
        photo('take')
        touch(700,250)
        touch(700,250)
        assert count()==1 and e('TS().cool&&!widget')
        p.reload()
        start()
        assert count()==1 and e('TS().cool&&TS().taken.mustard')
        p.tap('#packBtn')
        p.locator('[data-inv="tp:mustard"]').wait_for(state='visible')
        photo('bag')
        assert not errors,errors
        print(tag,'decline, interruption, take, no duplicate, reload and Bag OK')
        p.close()
        return
    photo('room')
    # Cross the room before meeting Bea. Travelling must never claim a mug.
    touch(1750,433,['research',620,650])
    touch(255,450,['breakfast',1387,650])
    assert e('!TS().mug&&!widget'),status()
    touch(1090,326)
    assert e('!!widget&&!TS().mug')
    p.reload()
    start()
    assert e('!TS().mug&&!widget'),status()
    print(tag,'walk past, return and interrupt choice OK')
    touch(1090,326)
    print(tag,'parcel',status())
    photo('parcel')
    assert e("!!widget && $('toy').innerText.includes('Fish')"),status()
    p.get_by_role('button',name='Not now',exact=True).tap()
    p.wait_for_timeout(350)
    assert e('!TS().mug')
    touch(704,302)
    assert e('TS().cool'),status()
    photo('fridge')
    touch(1090,326)
    p.get_by_role('button',name='Fish',exact=True).tap()
    p.wait_for_timeout(400)
    assert e("TS().mug==='Fish'")
    photo('chosen')
    print(tag,'parcel occlusion in logical px',e('''()=>{
      const b=TALLY.api.cadetEl()[TS().face].getBoundingClientRect();
      const r=document.querySelector('.rm-stage').getBoundingClientRect(),f=r.width/2000;
      const x=(b.x-r.x)/f,y=(b.y-r.y)/f;
      return [Math.max(0,Math.min(1146,x+b.width/f)-Math.max(1025,x)),Math.max(0,Math.min(381,y+b.height/f)-Math.max(276,y))].map(Math.round);
    }'''))
    touch(490,418)
    assert e('Math.abs(TS().x-606)<1'),status()
    touch(260,440,['motor',1370,660])
    touch(1720,464,['breakfast',613,650])
    photo('from-left')
    touch(1750,433,['research',620,650])
    touch(255,450,['breakfast',1387,650])
    photo('from-right')
    touch(1000,950,['arrival',1020,605])
    touch(1000,300,['breakfast',1000,857])
    photo('from-dock')
    p.reload();start()
    assert e('TS().room==="breakfast"&&TS().mug==="Fish"&&TS().cool')
    touch(920,310)
    assert e('!!widget&&document.body.innerText.includes("fish mug")'),status()
    photo('return')
    p.get_by_role('button',name='Leave',exact=True).tap()
    p.wait_for_timeout(300)
    # Same mate API as Tally, synthetic position samples. No second account.
    e("""()=>{
      window.mate=(x,y)=>rehearsal.engine.setMates([{id:'peer',look:3,face:'right',room:'breakfast',name:'Test',x,y}]);
      mate(535,680)
    }""")
    p.wait_for_timeout(340)
    e("mate(1060,680)")
    x,y,_=point(1000,850)
    p.touchscreen.tap(x,y)
    p.wait_for_timeout(1120)
    photo('cross')
    assert e("!!document.querySelector('.mate') && document.querySelector('.mate').getBoundingClientRect().width>0"), "missing second cadet"
    e('mate(1470,680)')
    p.wait_for_timeout(1700)
    assert e('Math.abs(TS().y-850)<6 && !rehearsal.engine.busy'),status()
    assert not errors,errors
    print(tag,'DONE')
    p.close()

if __name__=='__main__':
    arg=argparse.ArgumentParser()
    arg.add_argument('--client',type=Path)
    arg.add_argument('--images',type=Path,default=IMAGES)
    arg.add_argument('--out',type=Path)
    arg.add_argument('--width',type=int,choices=(1024,768))
    arg.add_argument('--zoom',action='store_true')
    arg.add_argument('--revised',action='store_true')
    arg.add_argument('--mustard',action='store_true')
    args=arg.parse_args()
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        exercise(b,page(args.client,args.revised,threshold=args.mustard,mustard=args.mustard),args.images,args.width,1792-args.width,args.zoom,args.out,args.mustard)
        b.close()
