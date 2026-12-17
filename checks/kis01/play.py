"""Local KIS regression. python play.py /path/to/client.html /path/to/docs
Set CHROMIUM to your executable. No site or account needed. All requests are intercepted.
"""
from pathlib import Path
from urllib.parse import urlparse, unquote
from playwright.sync_api import sync_playwright
import os, shutil, sys

client = Path(sys.argv[1] if len(sys.argv)>1 else Path("docs/next/index.html")).resolve()
root = Path(sys.argv[2]).resolve() if len(sys.argv)>2 else client.parent.parent
def serve(r):
    u=urlparse(r.request.url)
    if u.netloc!='localhost': return r.abort()
    if u.path=='/next/': return r.fulfill(path=client)
    f=(root/unquote(u.path).lstrip('/')).resolve()
    if f.is_file() and f.is_relative_to(root): return r.fulfill(path=f)
    return r.abort()

def run(p):
    p.set_default_timeout(14000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto("http://localhost/next/")
    ev=p.evaluate
    wait=p.wait_for_function
    tap=lambda s:p.locator(s).first.tap()
    def choice(text): p.locator('#sbtns button').filter(has_text=text).first.tap()
    def read():
        p.wait_for_timeout(70)
        ev('while (READ.open) readOk(true)')
    def settle():
        wait('!P.route.length')
        read()
    def tile(x,y):
        pt=ev('([x,y])=>[cv.getBoundingClientRect().left+sx(x),cv.getBoundingClientRect().top+sy(y)]',[x,y])
        assert ev('([x,y])=> document.elementFromPoint(x,y)===cv',pt), ('obstructed',x,y,pt)
        p.touchscreen.tap(*pt)
    def travel(room,via):
        point=ev("""([dest,kind])=>{
          const w=sWaysOf(S.room).find(w=>w.to===dest), [a,b]=DIRS[w.side];
          const d=DOORSIGN.map(sExitSign).find(d=>d&&d.to===dest);
          const r=cv.getBoundingClientRect(), n=kind==='arrow'?1:0;
          if(S.room==='engine' && kisStage && dest==='shield')return [r.left+kisStage.x+kisStage.w*.1,r.top+kisStage.y+kisStage.h*.5];
          return [r.left+(kind==='label'?d.x+d.w/2:sx(w.at[0]+.5-a*n)),
                  r.top+(kind==='label'?d.y:sy(w.at[1]+.5-b*n))]
        }""",[room,via])
        assert ev('([x,y])=>document.elementFromPoint(x,y)===cv',point),(room,via,point)
        p.touchscreen.tap(*point)
        settle()
        assert ev('S.room')==room,(room,via,point,ev('[S.room,S.x,S.y]'))
        ev("snap=true"); p.wait_for_timeout(130)
    def setup():
        ev("""() => { const s=Object.assign(fresh(),{mode:'station', storyTold:true, cadet:1,ship:'Test',tut:3});
            localStorage.setItem(KEY,JSON.stringify(s)); sessionStorage.setItem(KEY,JSON.stringify(s)); }""")
        reload()
    def reload():
        p.reload(); wait("S.mode==='station' && vw>0 && vh>0"); p.wait_for_timeout(620); read(); ev('snap=true'); p.wait_for_timeout(160)
    try:
        assert not errors, errors
        setup()
        tile(20,8.5); settle(); choice('Open the hatch'); settle()
        assert ev("sLeftAt('ship')==='wrench' && !has('wrench') && S.secrets.length===1")
        choice('Leave it here'); read(); reload()
        tile(19.2,9.7); settle(); choice('Take the wrench'); read()
        assert ev("has('wrench')&&!sLeftAt('ship') && S.secrets.length===1")
        def aim():
            tap("#packBtn:visible, #invb:visible"); tap('[data-inv="i:wrench"]')
            # Inspect the camera on the Use click itself. The next frame could hide a stale Bag transform.
            ev("""() => {
              window.aimView = null;
              document.querySelector('[data-iv="use"]').addEventListener('click', () => {
                window.aimView = [vw, vh, cv.clientWidth, cv.clientHeight];
              }, {once:true});
            }""")
            tap('[data-iv="use"]')
            view = ev('window.aimView')
            assert view and view[:2] == view[2:], ('stale Bag camera', view)
            assert ev("$('cmd').value==='use wrench on ' && has('wrench')")
        aim(); choice('Cancel'); tile(20,8.5); settle()
        assert ev("!sToolDraft && !S.vent && !S.bot && has('wrench')")
        aim(); tile(24.5,12.5); settle()
        assert ev("!widget && !S.locker && has('wrench') && !sToolDraft")
        tap("#packBtn:visible, #invb:visible"); tap('[data-inv="i:wrench"]'); tap('[data-iv="drop"]'); read()
        assert ev("!has('wrench') && S.floorIt.length===1")
        reload()
        x,y=ev('S.floorIt[0].slice(2)')
        tile(x+.5,y+.62); choice('Take the wrench'); settle()
        assert ev("has('wrench') && !S.floorIt.length && S.secrets.length===1")
        print('PASS hatch, decline, reload, take, Bag target, cancel, wrong target, drop, reload, tap recovery')
        aim(); tile(23.5,3.5); settle()
        assert ev("S.vent && has('wrench') && S.secrets.length===2")
        print('PASS selected vent with wrench')
        setup()
        travel('shield','door')
        assert ev("widget && widget.kind==='battle'")
        tap('#leave'); read(); ev('snap=true;alarm=0'); p.wait_for_timeout(200)
        travel('dock','label')
        for other in ('shield','nav'):
            for route in ('arrow','label','door'):
                travel(other,route); assert ev('!widget')
                travel('dock',route)
        print('PASS dock doors, arrows and labels both ways, shield alarm fires once')
        travel('shield','label')
        for other in ('engine','weapons'):
            travel(other,'label'); travel('shield','arrow')
        travel('dock','door'); travel('nav','arrow')
        travel('launch','door'); travel('nav','label')
        tile(27.5,13.5); settle()
        assert ev("S.room==='nav' && !S.done.cargo && /cargo pile/.test(JSON.stringify(lines))")
        ev('S.done.cargo=1')
        travel('power','label'); travel('nav','arrow')
        print('PASS side bays, cargo block and unlocked return')
        # Synthetic placements to isolate the other optional finds from unrelated tasks.
        ev("""() => {
          window.GMQ_NO_CARDPOP=true;
          S.poster=S.gap=S.crate=true;
          for (const [id, run] of [['locker',()=>openLocker()],['grate',()=>DO.grate.use('magnet')],['drawer',()=>DO.drawer.use('keycard')],['ammo',()=>DO.ammo.open()],['chest',()=>DO.chest.open()],['toolbox',()=>DO.toolbox.open()]]) {
            S.room=OBJ[id].room;
            const k=KIS_FINDS[id][0];
            run();readOk(true);
            if (sLeftAt(id)!==k||has(k)) throw Error('premature '+id);
            const n=S.secrets.length;
            sTakeFind(id); readOk(true);sTakeFind(id);
            if (S.inv.filter(x=>x===k).length!==1||sLeftAt(id)||n!==S.secrets.length) throw Error('retrieval '+id);
          }
          S.room='dock';S.secrets.push('wrench');delete S.kisLeft;
          DO.ship.open(); if(has('wrench')||sLeftAt('ship')) throw Error('old save');
        }""")
        assert not errors, errors
        print('PASS six additional finds by handler, no duplication, old save')
    except Exception:
        print('Page errors',errors[:3]); print(p.locator('body').inner_text()[:1200])
        print(ev('[S.room,S.x,S.y,S.inv,S.kisLeft,S.secrets,lines.slice(-3)]'))
        raise

if __name__=='__main__':
    with sync_playwright() as api:
        b=api.chromium.launch(executable_path=os.environ.get("CHROMIUM") or shutil.which('chromium'),args=['--disable-background-networking'])
        print("Chromium",b.version,client)
        c=b.new_context(viewport={'width':1180,'height':745},has_touch=True,service_workers='block')
        c.route('**/*',serve)
        run(c.new_page())
        b.close()
