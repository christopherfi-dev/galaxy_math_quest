"""Replay the independent visitor's route by screen position. Verify follow-up fixes."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil
here=Path(__file__).resolve().parent
out=here/'return'
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=browser.new_page(viewport={'width':1024,'height':768},has_touch=True,offline=True)
    p.set_default_timeout(18000)
    errors=[]
    p.on('pageerror',lambda exc:errors.append(str(exc)))
    p.route('**/*',lambda r:r.fulfill(path=here/'KIS-Cadet.html',content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8466/kis-dev/',timeout=90000)
    def shot(k):
        p.screenshot(path=out/(k+'.jpg'),quality=90)
    def tap(name):
        p.get_by_role('button',name=name,exact=True).tap()
        p.wait_for_timeout(430)
        assert not errors,errors
    def hereNow(room):
        assert p.evaluate('TS().room')=='ks_'+room
    def walk(x,y):
        p.touchscreen.tap(x,y)
        p.wait_for_timeout(340)
        for _ in range(210):
            if p.evaluate('!rehearsal.engine.walking&&!rehearsal.engine.busy'): break
            p.wait_for_timeout(80)
        p.wait_for_timeout(500)
        assert not errors,errors
    try:
        tap('Cadet 8')
        tap('Next')
        tap('Next')
        shot('island')
        tap('The water')
        tap('Skip')
        tap('Later')
        for i in range(5):
            if not p.evaluate('READ.open'):break
            p.tap('#cardok')
            p.wait_for_timeout(340)
        hereNow('dock')
        walk(506,203)
        hereNow('mess')
        shot('welcome')
        walk(470,189)
        shot('bea')
        tap('Fish')
        tap('Back to the room')
        walk(720,179)
        shot('rotate')
        tap('Rotate the photo')
        tap('Back to the room')
        walk(755,427)
        tap('Look under the table')
        p.tap('#cardok')
        p.wait_for_timeout(340)
        assert 'crumbs' in p.locator('#log').inner_text()
        print('PASS gift, rotate, table clue')
        walk(890,301)
        hereNow('survey')
        shot('fresh')
        assert 'crumbs' not in p.locator('#log').inner_text()
        walk(407,190)
        assert 'Kit' in p.locator('#cardtext').inner_text()
        tap('What’s inside?')
        assert 'Kit says' in p.locator('#cardtext').inner_text()
        shot('lunch')
        tap('Can I see your drawing?')
        tap('A seat for your lunch!')
        shot('drawing')
        tap('Leave')
        assert p.evaluate("rehearsal.story.snackSeat && rehearsal.story.mug==='Fish'")
        walk(530,186)
        assert 'water' in p.locator('#cardtext').inner_text()
        shot('water')
        print('PASS caption clears, Kit owns the bag and replies, sandwich sketch, Sal remembers')
        assert not errors,errors
    except Exception:
        shot('failure')
        print(errors,p.evaluate('document.body.innerText.slice(-500)'))
        raise
    finally:browser.close()
