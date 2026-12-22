"""A Shield graduate visits Pip. Only the disposable fixture has a preinstalled part."""
from fixture import here,fixture,previous
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys

def visit(browser,game,out,check_fit):
    out.mkdir(exist_ok=True,parents=True)
    body=fixture(game)
    errors=[]
    p=browser.new_page(viewport=dict(width=390,height=640),is_mobile=True,has_touch=True,offline=True)
    p.route('**/*',lambda r:r.fulfill(body=body,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.on('pageerror',lambda error:errors.append(str(error)))
    p.goto('http://localhost:8919/',timeout=90000)
    p.set_default_timeout(18000)
    e=p.evaluate
    def snap(label):p.screenshot(path=out/(label+'.jpg'),quality=90)
    def btn(name):
        p.get_by_role('button',name=name,exact=True).tap()
        p.wait_for_timeout(270)
    def touch(key):
        x,y=e("""key=>{
          const b=document.querySelector('.rm-stage').getBoundingClientRect();
          let u,v;
          if(key==='pip'){
            const m=rehearsal.engine.matesAt().find(m=>m.id==='worker')
            u=m.x;v=m.y-m.h/2;
          }else{
            const [x,y,r,s]=rehearsal.world.here(key).box;u=(x+r)/2;v=(y+s)/2;
          }
          return [Math.round(b.left+u*b.width/2000),Math.round(b.top+v*b.height/1125)]
        }""",key)
        p.touchscreen.tap(x,y)
        p.wait_for_timeout(350)
        for _ in range(240):
            if e('!rehearsal.engine.walking&&!rehearsal.engine.busy'):break
            p.wait_for_timeout(70)
        else:raise AssertionError('walk stalled')
        p.wait_for_timeout(350)
        assert not errors,errors
    def size(w,h):
        p.set_viewport_size(dict(width=w,height=h))
        p.wait_for_timeout(320)
    def fit(label):
        snap(label)
        box=e("""()=>{
          const d=document.getElementById('closeLook'), r=d.getBoundingClientRect()
          return [d.scrollWidth-d.clientWidth,d.scrollHeight-d.clientHeight,
            Math.ceil(r.bottom-innerHeight),Math.ceil(r.right-innerWidth)]
        }""")
        print(label,'overflow',box)
        if check_fit:
            assert max(box)<=1,(label,box)
            assert e("""Array.from(document.querySelectorAll('.extras svg,.extras span')).every(el=>{
              const b=el.getBoundingClientRect(),r=el.closest('button').getBoundingClientRect()
              return b.top>=r.top && b.bottom<=r.bottom+1 && b.left>=r.left && b.right<=r.right+1
            })"""),label
    p.wait_for_timeout(650)
    assert e('S.cards.length===3&&S.pv.Shield.i===3')
    before=e('[S.pv,S.cards,S.log]')
    touch('dock_shield');touch('shield_engine');snap('bay')
    assert 'Meet Pip' in p.locator('#mission').inner_text()
    touch('pip');snap('pip')
    assert 'panel with shapes' in p.locator('#mission').inner_text()
    btn('What can I try?')
    print('Pip',p.locator('#cardtext').inner_text())
    snap('clue')
    if e('READ.open'):p.locator('#cardok').tap()
    p.wait_for_timeout(400)
    touch('core');snap('inspect')
    btn('Look inside')
    desk=p.locator('#engineDesk')
    names=['Diamond','Circle','Triangle','Square']
    counts=[desk.get_by_role('button',name=name+' socket',exact=True).count() for name in names]
    assert len(set(counts))==4 and min(counts)>=2
    fit('open')
    desk.locator('.engineSocket').first.tap()
    def order(values):
        for i,n in enumerate(values):
            desk.locator('.plugChoice').nth(i).tap()
            desk.locator('.plugDigits').get_by_role('button',name=str(n),exact=True).tap()
        btn('Test plugs')
    for n in (0,9):
        order([n]*4)
        assert e('!S.done.core && S.cards.length===3 && !rehearsal.story.plugs.lit')
        fit('guess-'+str(n))
    btn('Help')
    for w,h in [(320,568),(375,620),(390,640),(430,690),(768,1024),(1024,768),(844,390),(667,375),(568,320)]:
        size(w,h);fit(f'help-{w}')
    size(390,640)
    btn('Hide help')
    order(counts);fit('success')
    assert e('S.done.core && rehearsal.story.plugs.lit && S.log.at(-1).misses===2 && S.log.at(-1).help')
    btn('Back to the room')
    p.locator('#cardtext').wait_for()
    assert '1 of 3 tasks complete' in p.locator('#cardtext').inner_text()
    if check_fit:assert 'battle card' in p.locator('#cardtext').inner_text()
    snap('count')
    p.locator('#cardok').tap()
    p.locator('#gmqc-add').wait_for(timeout=32000)
    p.locator('#gmqc-add:enabled').wait_for(timeout=30000)
    snap('battle-card')
    p.locator('#gmqc-add').tap()
    p.wait_for_timeout(800)
    snap('light-on')
    p.reload(timeout=90000)
    p.wait_for_timeout(750)
    touch('core');btn('Look back')
    assert e('[S.pv,S.cards.slice(0,3),S.log.slice(0,3)]')==before
    assert e('S.cards.length===4 && S.cards.at(-1).task==="core" && S.log.length===4')
    assert p.locator('.engineLamp').inner_text()=='Light on'
    assert not errors,errors
    print('PASS zero and nine guesses, help, 1 of 3, one new battle card, reloaded lit panel, same Shield and three earlier cards.')
    p.close()

if __name__=='__main__':
    with sync_playwright() as w:
        browser=w.chromium.launch(executable_path='/usr/bin/chromium')
        visit(browser,previous if len(sys.argv)>1 else here/'KIS-Cadet.html',
              Path(sys.argv[1]) if len(sys.argv)>1 else here,len(sys.argv)==1)
        browser.close()
