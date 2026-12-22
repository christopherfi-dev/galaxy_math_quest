"""Keep an unfinished order from the previous guest in a disposable browser."""
from playwright.sync_api import sync_playwright
from fixture import here,fixture,previous

with sync_playwright() as w:
    b=w.chromium.launch(executable_path='/usr/bin/chromium')
    p=b.new_page(viewport={'width':390,'height':640},is_mobile=True,has_touch=True,offline=True)
    page=fixture(previous)
    p.route('**/*',lambda r:r.fulfill(body=page,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8919/')
    def touch(key):
        point=p.evaluate("""key=>{
            const [x,y,u,v]=rehearsal.world.here(key).box,b=document.querySelector('.rm-stage').getBoundingClientRect();
            return [b.left+b.width*(x+u)/4000,b.top+b.height*(y+v)/2250];
        }""",key)
        p.touchscreen.tap(*point)
        p.wait_for_timeout(400)
        for _ in range(200):
            if p.evaluate('!rehearsal.engine.busy&&!rehearsal.engine.walking'):break
            p.wait_for_timeout(100)
        p.wait_for_timeout(400)
    def tap(name):p.get_by_role('button',name=name,exact=True).tap()
    p.wait_for_timeout(700)
    touch('dock_shield');touch('shield_engine');touch('core');tap('Look inside')
    p.locator('.engineSocket').first.tap()
    p.locator('.plugChoice').nth(2).tap()
    p.locator('.plugDigits').get_by_role('button',name='4',exact=True).tap()
    value='[rehearsal.story.plugs,S.pv,S.log,S.done,S.cards,S.ship]'
    old=p.evaluate(value)
    assert old[0]['order']==[None,None,4,None] and len(old[0]['marks'])==1
    page=(here/'KIS-Cadet.html').read_text()
    p.reload(timeout=80000)
    p.wait_for_timeout(800)
    assert p.evaluate(value)==old
    assert 'panel with shapes' in p.locator('#mission').inner_text()
    touch('core');tap('Keep counting')
    assert p.evaluate(value)==old
    assert p.locator('.engineSocket').first.get_attribute('aria-pressed')=='true'
    assert p.locator('.plugChoice').nth(2).get_attribute('aria-pressed')=='true'
    p.screenshot(path=here/'upgrade.jpg',quality=90)
    print('PASS unfinished order, mark, active shape, fitted shield, earlier log, cards and ship across the release change.')
    b.close()
