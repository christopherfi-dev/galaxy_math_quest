"""Touch and maths regression for KIS Target Practice. Run from repository root.
Use local HTML and temporary browser contexts. No login, network or classroom data.
"""
import os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright

src = Path(sys.argv[1] if len(sys.argv)>1 else 'docs/next/index.html').read_text()
screens = os.environ.get('KIS_SCREENS')
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
    for w,h in [(1180,745),(820,600),(390,760),(768,1024)]:
        c=b.new_context(viewport={'width':w,'height':h}, has_touch=True,service_workers='block')
        p=c.new_page()
        errors=[]
        p.on('pageerror', lambda e:errors.append(str(e)))
        p.route('**/*',lambda r:r.fulfill(body=src,content_type='text/html') if r.request.resource_type=='document' else r.abort())
        p.add_init_script('window.GMQ_NO_CARDPOP=true;window.GMQ_NO_PV=true')
        p.goto('http://localhost/next/',wait_until='domcontentloaded')
        ev=p.evaluate
        ev("""()=>{closeToy();S.mode='station';S.storyTold=true;S.cadetAsked=true;S.room='weapons';S.seen=['dock','weapons'];S.seed=5;P.x=S.x=10;P.y=S.y=9;save();}""")
        def shot(name):
            if screens:
                p.wait_for_timeout(460)
                p.screenshot(path=str(Path(screens)/(name+str(w)+'.png')))
        def start():
            ev("()=>{readOk(true);say(slipFor('target'))}")
            p.wait_for_function("()=>!!widget.geo")
            p.wait_for_timeout(250)
        def hit(n):
            x,y=ev("""n=>{const r=cv.getBoundingClientRect(),g=widget.geo;return [r.left+g.ox+((n-1)%3+.5)*g.c,r.top+g.oy+(2.5-Math.floor((n-1)/3))*g.c]}""",n)
            p.touchscreen.tap(x,y)
        def check(n):
            p.fill('#ans',str(n))
            p.tap('#try')
            p.wait_for_timeout(220)
            return ev("()=>S.done.target || $('msg').textContent")
        start()
        cell=ev("()=>widget.geo.c")
        assert cell >= 44, (w,cell)
        assert ev("()=>!$('kisDock').offsetHeight && $('hitGame').getBoundingClientRect().top>=0")
        shot('wall')
        assert 'first' in check(32)
        ev('()=>{window.rnd=Math.random;Math.random=()=>.1}')
        for n in (9,8,7):hit(n)
        assert ev('()=>widget.hits')==[9,8,7], ev('()=>widget.hits')
        assert '24' not in p.locator('#toy').inner_text()
        shot('hits')
        if w==1180:
            p.tap('#leave')
            p.reload(wait_until='domcontentloaded')
            p.wait_for_function("()=>S.mode==='station'")
            start()
            assert ev('()=>widget.hits')==[9,8,7], ev('()=>widget.hits')
            assert 'again' in check(23)
            assert 'right' in check(24)
            hit(9)
            assert 'odd' in check(33)
            hit(9)
            assert 'past 40' in check(42)
            p.tap('#olnew')
            p.tap('#hitOptions summary')
            p.locator('#hitBounce').check()
            ev('()=>{window.rnd=Math.random;Math.random=()=>.1}')
            p.tap('#ol9 button[data-n="5"]')
            assert ev('()=>[2,4,6,8].includes(widget.hits[0])')
            p.tap('#olnew')
            p.locator('#hitBounce').uncheck()
            p.tap('#hitOptions summary')
            for n in [9,8,7]:hit(n)
        ev('()=>{if(window.rnd)Math.random=window.rnd}')
        if w==820:hit(8);hit(8);total=40
        else:hit(8);total=32
        assert 'digits' in check('-'+str(total))
        assert ev('()=>!S.done.target')
        assert check(total)==True
        assert ev("()=>!S.kisTarget && S.cards.filter(c=>c.task==='target').length===1")
        if w==1180:
            ev("()=>{readOk(true); REALON.on=true; delete S.done.target; slipFor('target')}")
            assert 'nine numbered circles' in p.locator('#toy').inner_text() and ev("()=>widget.kind==='slip'")
        assert not errors,errors
        print('PASS',w,h,round(cell),'px grid cells, total',total,flush=True)
        c.close()
    b.close()
