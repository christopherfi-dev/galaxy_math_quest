"""Check a named cadet's ship and Jo on a landscape phone after a reload."""
from pathlib import Path
import shutil, json
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport=dict(width=844,height=390),has_touch=True,is_mobile=True,offline=True)
 p.route('**/*',lambda r:r.fulfill(path=here/'KIS-Cadet.html',content_type='text/html'))
 p.goto('http://localhost:8912/',timeout=90000)
 def tap(s):
    p.get_by_role('button',name=s,exact=True).tap()
    p.wait_for_timeout(350)
 def at(x,y):
    r=p.locator('.rm-stage').bounding_box()
    p.touchscreen.tap(r['x']+r['width']*x/2000,r['y']+r['height']*y/1125)
    p.locator('#cardrow [data-tb]:enabled').first.wait_for()
 def photo(name):
    p.screenshot(path=here/f'844-{name}.jpg',quality=88)
    print(name,p.locator('#cardtext').inner_text())
    assert p.locator('#cardrow [data-tb]').evaluate_all('''els=>els.every(b=>{
        const r=b.getBoundingClientRect();
        return r.left>=0 && r.right<=innerWidth && r.top>=0 && r.bottom<=innerHeight;
    })''')
 tap('Cadet 1');tap('Skip')
 first=p.locator('[data-ship]').first
 name=first.inner_text()
 first.tap()
 p.locator('#cardok').tap()
 p.wait_for_timeout(800)
 for x,y,tag in [(1380,684,'mine'),(1390,800,'wing')]:
    at(x,y)
    photo(tag)
    assert p.locator('#cardtext').inner_text().startswith('This is your ship, '+name+'.')
    assert not p.get_by_role('button',name='Help the Firefly',exact=True).count()
    tap('Leave')
 def note():
    r=p.locator('.rm-stage').bounding_box()
    p.touchscreen.tap(r['x']+r['width']*1474/2000,r['y']+r['height']*197/1125)
    p.locator('.dock-paper').wait_for(timeout=12000)
    tap('Back to the room')
    print('PASS paper above the monitor')
 note()
 at(1260,370);photo('jo')
 tap('How can I help?')
 p.locator('#cardrow [data-tb]:enabled').first.wait_for()
 photo('training')
 tap('Help the Firefly')
 p.locator('#cardrow [data-tb]:enabled').first.wait_for()
 photo('directions')
 tap('Got it')
 p.screenshot(path=here/'844-glow.jpg')
 at(1468,350)
 p.locator('#cardrow [data-tb]:enabled').first.wait_for()
 photo('radio')
 tap('Repair shield')
 p.locator('.sr-dial').wait_for()
 tap('Help');tap('Back to repair');tap('Back to dock')
 p.reload(timeout=90000)
 p.wait_for_timeout(1200)
 at(1468,350);photo('return')
 assert 'Repair shield' in p.locator('#cardrow').inner_text()
 assert p.evaluate('!S.done.calib && S.ship=== '+json.dumps(name)+' && !S.cards.length')
 print('PASS named hull and wing, positions, help, reload, no early credit')
 b.close()
