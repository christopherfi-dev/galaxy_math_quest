"""Inspect what a child can point to, without supplying a teacher hint.
Run python3 checks/kis01/clarity.py docs/next/index.html. Synthetic launch,
real touch inputs and offline responses. No pupil evidence is inferred.
"""
import os, sys, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

html = Path(sys.argv[1] if len(sys.argv)>1 else 'docs/next/index.html').read_text()
screens = os.getenv('KIS_SCREENS')
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'))
    for width,height in [(820,600),(390,760),(1180,745),(768,1024)]:
        c=b.new_context(viewport={'width':width,'height':height},has_touch=True,service_workers='block')
        p=c.new_page()
        errors=[]
        p.set_default_timeout(5000)
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.resource_type=='document' else r.abort())
        p.add_init_script('window.GMQ_NO_CARDPOP=true;window.GMQ_NO_PV=true;')
        p.goto('http://localhost/next/',wait_until='domcontentloaded')
        ev=p.evaluate
        def tap(selector):
            p.locator(selector).first.tap()
        def shot(scene):
            if screens:
                p.screenshot(path=str(Path(screens)/f'grade3-{width}-{scene}.png'))
        def visible(selector):
            bounds=ev("""sel=>{const x=document.querySelector(sel),r=x.getBoundingClientRect();
                const pt=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
                return [r.width,r.height,r.top,r.bottom,x.contains(pt)]}""",selector)
            assert bounds[0]>5 and bounds[1]>5 and bounds[2]>=0 and bounds[3]<=height+1 and bounds[4],(width,selector,bounds)
        def answer(n):
            p.fill('#ans',str(n))
            tap('#try')
            return ev("""()=>document.getElementById('msg')?.textContent || ''""")
        ev("""()=>{closeToy(); S.mode='station'; S.storyTold=true; S.cadetAsked=true;
            S.room='nav'; S.seen=['dock','nav']; S.seed=1337;S.tut=3; S.sm=null;
            P.x=S.x=30;P.y=S.y=10; readOk(true);save();say(DO.scale.use())}""")
        p.wait_for_timeout(360)
        shot('cargo')
        assert ev("()=>[...document.querySelectorAll('.tower button')].map(e=>e.innerText).every(t=>t.includes('★'))")
        assert ev("()=>document.querySelectorAll('.tower button').length===2 && document.querySelectorAll('.crateShelf:not(.tower) button').length===9")
        for selector in ('[data-c="5"]','[data-c="7"]','[data-c="10"]','#cargoNext','#ans','#try'):
            visible(selector)
        for i in [1,3,2,4,0,9,6]:
            tap(f'[data-c="{i}"]')
        assert 'Make room for energy cells and spare parts' in p.inner_text('#cargoNext')
        assert 'asks for energy cells and spare parts' in answer(30)
        tap('[data-h="4"]')
        tap('[data-c="7"]')
        assert 'spare parts' in p.inner_text('#cargoNext') and 'energy cells' not in p.inner_text('#cargoNext')
        for i in [0,9]:
            tap(f'[data-h="{i}"]')
        tap('[data-c="5"]')
        assert 'Choose 1 more' in p.inner_text('#cargoNext')
        tap('[data-c="8"]')
        assert ev("()=>document.querySelectorAll('.shipHold button').length===7")
        assert 'does not agree' in answer(29)
        shot('cargo-check')
        answer(30)
        assert ev("()=>!!S.done.cargo")
        p.wait_for_timeout(1450)
        ev("""()=>{closeToy();readOk(true);S.room='engine';S.tut=3;
            say(slipFor('starmap'))}""")
        p.wait_for_timeout(320)
        shot('paint')
        assert 'practice sky' in p.inner_text('#toy') and 'heat test' in p.inner_text('#toy')
        visible('#olpots button')
        visible('#try')
        assert ev("()=>document.querySelectorAll('#olpots b[data-painted]').length===4")
        ev("""()=>{S.sm.k=Array.from({length:24},(_,i)=>i%4);$('try').click()}""")
        p.wait_for_timeout(320)
        shot('route')
        for selector in ('.skyGoal','.skyKey div:first-child','.skyKey div:last-child','#skyRead','#ans','#try'):
            visible(selector)
        assert ev("()=>[...document.querySelectorAll('.skyKey div')].every((e,i)=>e.querySelector('svg') && e.querySelector('b').textContent==='= '+OLKIND[i][3])")
        def mark(i):
            x,y=ev("""i=>{const g=olGeo(340,220),r=cv.getBoundingClientRect(),[x,y]=widget.sky[i];
                     return [r.left+g.ox+x*g.s,r.top+g.oy+y*g.s]}""",i)
            p.touchscreen.tap(x,y)
            p.wait_for_timeout(70)
        outside,inside,total,n=ev("""()=>{const {path,k}=S.sm;
            return [k.findIndex((_,i)=>!path.includes(i)),path[0],
            path.reduce((s,i)=>s+[1,5,10,25][k[i]],0),path.length]}""")
        mark(outside)
        assert 'no orange ring' in p.inner_text('#skyRead')
        assert ev("()=>S.sm.marked.length===0")
        mark(inside)
        assert ev("()=>S.sm.marked.length===1 && !$('ans').value")
        assert str(total) not in p.inner_text('#toy')
        shot('tick')
        tap('#leave')
        # Re-enter immediately. Coordinates must match the canvas before its next animation frame.
        assert ev("""()=>{readOk(true);olStart('starmap');const g=olGeo(340,220);
            return Math.abs(g.ox*2+340*g.s-cv.clientWidth)<.01 &&
                   Math.abs(g.oy*2+220*g.s-46-cv.clientHeight)<.01}""")
        assert ev("()=>S.sm.marked")[0]==inside
        mark(inside)
        assert ev("()=>S.sm.marked.length===0")
        assert 'engine cooling' in p.inner_text('#toy') and 'test flight' in p.inner_text('#toy')
        assert 'number of rings' in answer(n)
        answer(total)
        assert ev("()=>!!S.done.starmap")
        assert not errors,errors
        c.close()
        print('PASS',width,height,'tower choice, missing crates, swap, addition, map symbols, mark, undo, correct cooling',flush=True)
    b.close()
