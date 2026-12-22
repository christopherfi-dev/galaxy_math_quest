"""Simulate a returning Nova Shield in an offline disposable browser only."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from fixture import fixture

here=Path(__file__).resolve().parent
with sync_playwright() as w:
    browser=w.chromium.launch(executable_path='/usr/bin/chromium')
    p=browser.new_page(viewport={'width':390,'height':640},is_mobile=True,has_touch=True,offline=True)
    # Force only this synthetic previous guest's first draw. No saved user data.
    old=fixture((here.parent/'2026-12-22-firefly'/'KIS-Cadet.html').read_text())
    body=old.replace('shieldAward(S,pvBag,storeShip,Math.random,trainingPack)','shieldAward(S,pvBag,storeShip,()=>0,trainingPack)')
    assert body!=old
    p.route('**/*',lambda r:r.fulfill(body=body,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8919/')
    def tap(x,y):
        r=p.locator('.rm-stage').bounding_box()
        p.touchscreen.tap(r['x']+r['width']*x/2000,r['y']+r['height']*y/1125)
        p.wait_for_timeout(500)
        for _ in range(200):
            if p.evaluate('!rehearsal.engine.busy&&!rehearsal.engine.walking'):break
            p.wait_for_timeout(100)
        p.wait_for_timeout(500)
    def rae():
        m=p.evaluate('rehearsal.engine.matesAt().find(m=>m.id==="worker")')
        tap(m['x'],m['y']-m['h']/2)
    def button(name):p.get_by_role('button',name=name,exact=True).tap(timeout=12000)
    def state():return p.evaluate('[S.kisShield.choice,S.ship,S.done,S.parts,S.cards,S.log,S.pv,rehearsal.story.shieldPractice.battle]')
    p.wait_for_timeout(800)
    tap(225,475)
    rae()
    button('Lucky Draw')
    button('Back to the bay')
    p.wait_for_timeout(500)
    before=state()
    assert before[0]==dict(i=3,how='draw') and len(before[4])==3
    body=(here/'KIS-Cadet.html').read_text()
    p.reload(timeout=90000)
    p.wait_for_timeout(900)
    assert state()==before and p.evaluate('rehearsal.story.room')=='shield'
    rae()
    button('Watch again')
    p.wait_for_timeout(650)
    assert p.locator('#pvcard').is_hidden() and p.locator('.pvc').count()==4
    p.locator('#pvcard').wait_for(timeout=12000)
    assert 'Nova Shield' in p.locator('#pvcard').inner_text() and state()==before
    p.screenshot(path=here/'nova.jpg',quality=88)
    print('PASS previous guest to unmodified development export. Same Nova Shield, ship, 3 cards, marks, log, installation state and waves after replay.')
    browser.close()
