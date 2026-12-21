"""Visible surfaces at phone width. Serve only the single offline guest."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil,sys
out=Path(__file__).resolve().parent
guest=out/'KIS-Cadet.html'
if '--before' in sys.argv: guest=out.parent/'2026-12-21-first-paint/KIS-Cadet.html'
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=b.new_page(viewport=dict(width=844,height=390),has_touch=True,is_mobile=True,offline=True,reduced_motion='reduce')
    p.set_default_timeout(22000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',lambda r:r.fulfill(path=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8315/kis-dev/',timeout=115000)
    def tap(label):
        p.get_by_role('button',name=label,exact=True).tap()
        p.wait_for_timeout(360)
    def shot(k):
        p.wait_for_timeout(280)
        print(k,' | '.join(p.locator('body').inner_text().splitlines())[:370])
        p.screenshot(path=out/('wide-'+k+'.jpg'),quality=86)
    def dismiss():
        for _ in range(6):
            if not p.evaluate('READ.open'):return
            p.tap('#cardok');p.wait_for_timeout(360)
    def walk(key):
        dismiss()
        p.evaluate("id=>rehearsal.engine.tapSpot(id)",key)
        p.wait_for_timeout(320)
        for _ in range(200):
            if p.evaluate("!rehearsal.engine.walking&&!rehearsal.engine.busy"):break
            p.wait_for_timeout(90)
        p.wait_for_timeout(390)
        assert not errors,errors
    def fits():
        size=p.locator('#closeLook[open]').evaluate('d=>[d.scrollWidth-d.clientWidth,d.scrollHeight-d.clientHeight]')
        print('overflow',size)
        assert max(size)<2
    tap('Cadet 4');tap('Skip');tap('Later')
    for k in ['first','return']:
        if k=='return':p.reload(timeout=115000);p.wait_for_timeout(860)
        dismiss()
        p.tap('#moreBtn');p.tap('#m_mission');p.wait_for_timeout(380)
        name=p.locator('#mission').get_attribute('aria-label')
        m=p.locator('#mission').is_visible()
        teacher=p.locator('#m_teacher').is_visible()
        print(k,'Mission',name,m,'Teacher',teacher)
        if '--before' not in sys.argv:
            shot(k)
            assert not teacher
            if '--verify' in sys.argv:assert m and name=='Your KIS mission'
    if '--before' in sys.argv:sys.exit()
    p.tap('#moreBtn');p.tap('#acts');p.tap('#writeBtn')
    cmd=p.locator('#cmd')
    print('Example',cmd.get_attribute('placeholder'))
    assert cmd.get_attribute('placeholder')=='Try typing map'
    cmd.fill('map');cmd.press('Enter');p.wait_for_timeout(640)
    shot('typed')
    p.get_by_role('button',name='Close map',exact=True).tap(timeout=4000)
    p.wait_for_timeout(450)
    walk('note');shot('note');fits();tap('Back to the room')
    walk('locker');shot('locker');fits()
    tap('Open');tap('Try again')
    field=p.locator('.moon-code')
    field.fill('05');field.press('Enter');p.wait_for_timeout(400)
    tap('Try again')
    code=str(p.evaluate('rehearsal.story.stackAcross*rehearsal.story.stackRows'))
    field.fill(code.zfill(2));tap('Open');tap('Leave')
    assert p.evaluate('rehearsal.story.open&&!rehearsal.story.taken.magnet')
    shot('opened')
    assert 'The door stays shut' not in p.locator('body').inner_text()
    walk('dock_nav');walk('nav_launch');walk('drones')
    shot('test');fits()
    assert p.locator('.patrol .pause').inner_text()=='Move targets'
    tap('Help');shot('help');fits();tap('Back to the test')
    for el in p.locator('.patrol .space button').all():
        if int(el.inner_text())%2==0:el.tap();break
    shot('hold');fits()
    print('PASS mission, command, clue, typed code, reduced motion, test, help, hold')
    b.close()
