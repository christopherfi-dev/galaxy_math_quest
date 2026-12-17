"""Retest the old overlap positions after moving every count to the engine panel.
Run python3 checks/kis01/floor.py docs/next/index.html [docs]
Use KIS_SCREENS for local evidence. Simulated position, real touch.
"""
from pathlib import Path
from urllib.parse import urlparse,unquote
import os,shutil,sys
from playwright.sync_api import sync_playwright

client=Path(sys.argv[1] if len(sys.argv)>1 else 'docs/next/index.html').resolve()
root=Path(sys.argv[2] if len(sys.argv)>2 else 'docs').resolve()
def serve(r):
    u=urlparse(r.request.url)
    if u.netloc!='localhost': return r.abort()
    if u.path=='/next/': return r.fulfill(path=client)
    f=(root/unquote(u.path).lstrip('/')).resolve()
    if f.is_relative_to(root) and f.is_file(): return r.fulfill(path=f)
    return r.abort()

screens=os.getenv("KIS_SCREENS")
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'))
    for width,height in [(820,600),(390,760),(1180,745),(768,1024)]:
        ctx=browser.new_context(has_touch=True,viewport={'width':width,'height':height},service_workers='block')
        ctx.route('**/*',serve)
        p=ctx.new_page()
        p.set_default_timeout(6500)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        ev=p.evaluate
        def shot(name):
            if screens: p.screenshot(path=str(Path(screens)/f'floor-{width}-{name}.png'))
        p.goto('http://localhost/next/')
        ev("""() => {
          const s=Object.assign(fresh(),{mode:'station',storyTold:true,cadet:1,ship:'Nova',tut:3,battleSeen:1,seed:775});
          localStorage.setItem(KEY,JSON.stringify(s));sessionStorage.setItem(KEY,JSON.stringify(s));
        }""")
        p.reload()
        p.wait_for_function("S.mode==='station' && vw>0 && vh>0")
        p.wait_for_timeout(400)
        ev("""() => {
            while(READ.open)readOk(true);
            READ.on=false;window.GMQ_NO_CARDPOP=true;window.GMQ_NO_PV=true;
            S.room='engine';S.seen=['dock','shield','engine'];S.bot=true;
            S.gems=[[5,2,0],[6,2,1],[8,1,1],[3,3,2],[4,2,3],[9,3,0],[5,4,2],[9,2,3],[5,1,1],[7,3,3],[8,4,2],[2,2,3],[8,3,2],[10,2,3]];
            S.gemCount=[2,3,4,5];P.x=S.x=5;P.y=S.y=2;BOT.x=6;BOT.y=2;P.route=[];
            S.kisFocus='core';drawStatus();snap=true;save();say(kisGoal().text);
        }""")
        p.wait_for_timeout(500)
        p.wait_for_function("!!kisStage")
        shot("room")
        def stage(u,v):
            ev("()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(true))))")
            x,y=ev("([u,v])=>{const a=kisStage,r=cv.getBoundingClientRect();return [r.left+a.x+u*a.w,r.top+a.y+v*a.h]}",[u,v])
            assert ev("([x,y])=>document.elementFromPoint(x,y)===cv",[x,y]),(width,x,y)
            p.touchscreen.tap(x,y)
            ev("()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(true))))")
            p.wait_for_function("!P.route.length && !READ.open")
        stage(.517,.297)
        p.get_by_role('button',name='Check the plugs',exact=True).first.tap()
        p.wait_for_selector('#plugPanel')
        p.wait_for_timeout(320)
        shot('scan')
        assert ev("""()=>[...document.querySelectorAll('#plugPanel [data-socket]')].length===S.gems.length &&
          S.gems.every(([x,y,k],i)=>{
            const e=document.querySelector('[data-socket="'+i+'"]'),r=e.getBoundingClientRect();
            return e.getAttribute('transform')==='translate('+((x-2)*30+2)+' '+((y-1)*30+2)+')' &&
              e.querySelector('svg > [stroke]').getAttribute('stroke')===GEMC[k][1] &&
              e.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))
          })"""),width
        p.tap('[data-socket="0"]')
        assert ev("S.gemMarks.length===1 && !$('g0').value")
        p.tap('#leave')
        ev("()=>{readOk(true);startCore()}")
        assert p.get_attribute('[data-socket="0"]','aria-pressed')=='true'
        p.tap('[data-socket="0"]')
        assert ev("!S.gemMarks.length")
        for i,n in enumerate([2,2,4,5]): p.fill('#g'+str(i),str(n))
        p.tap('#try')
        assert ev("!S.done.core && $('g1').classList.contains('wrong')")
        p.fill('#g1','3')
        p.tap('#try')
        assert ev("!!S.done.core")
        ev("()=>{while(READ.open)readOk(true);if(widget)closeToy()}")
        p.wait_for_timeout(320)
        shot('lit')
        assert ev("S.done.core && !S.parts.includes('Engine Core') && !S.done.species && !S.done.starmap")
        for u,v,id in [(.306,.29,'scanner'),(.735,.287,'easel'),(.9,.349,'valve'),(.83,.65,'toolbox')]:
            stage(u,v)
            assert ev("FOCUS && FOCUS.id")==id,(width,id,ev("[FOCUS && FOCUS.id,P.x,P.y]"))
        stage(.105,.49)
        p.wait_for_function("S.room==='shield'")
        assert not errors,errors
        print('PASS',width,height,'painted engine, 14 sockets clear with robot, recovery and correction, all four fixtures and exit',flush=True)
        ctx.close()
    browser.close()
