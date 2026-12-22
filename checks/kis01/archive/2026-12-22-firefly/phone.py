"""Verify the five-part lesson, Jo's handoff and the screen position on touch layouts."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport=dict(width=390,height=660),has_touch=True,is_mobile=True,offline=True)
 p.route('**/*',lambda r:r.fulfill(path=here/'KIS-Cadet.html',content_type='text/html'))
 p.goto('http://localhost:8912/',timeout=90000)
 def tap(s):
    p.get_by_role('button',name=s,exact=True).tap()
    p.wait_for_timeout(300)
 def spot(x,y):
    r=p.locator('.rm-stage').bounding_box()
    p.touchscreen.tap(r['x']+r['width']*x/2000,r['y']+r['height']*y/1125)
    p.locator('#cardrow [data-tb]:enabled').first.wait_for()
 def photo(label):
    p.screenshot(path=here/f'{label}.jpg',quality=90)
 tap('Cadet 1');tap('Skip')
 assert 'five parts' in p.locator('#kisArrival').inner_text()
 assert 'Today' not in p.locator('#kisArrival').inner_text()
 photo('naming')
 tap('Later');spot(1240,330)
 tap('Other questions');tap('How can I fly my ship?')
 assert 'five parts' in p.locator('#cardtext').inner_text()
 assert 'three tasks' in p.locator('#cardtext').inner_text()
 assert 'Today' not in p.locator('#cardtext').inner_text()
 p.locator('#cardrow [data-tb]:enabled').first.wait_for()
 for width,height in [(390,660),(320,568),(375,620),(844,390),(390,844)]:
    p.set_viewport_size(dict(width=width,height=height))
    p.wait_for_timeout(500)
    photo('lesson-'+str(width)+'x'+str(height))
    boxes=p.locator('#cardrow [data-tb]').evaluate_all("""buttons=>buttons.map(b=>{
        const r=b.getBoundingClientRect(),card=document.getElementById('cardbox').getBoundingClientRect();
        return [b.innerText,r.top>=card.top&&r.bottom<=card.bottom&&r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight];
    })""")
    print('Lesson',width,height,boxes)
    assert len(boxes)==5 and all(row[1] for row in boxes)
 tap('Leave')
 spot(1240,330);tap('How can I help?');tap('Help the Firefly')
 p.locator('#cardrow [data-tb]:enabled').first.wait_for()
 screen=p.locator('[data-prop="rescue_monitor"]')
 def coords():return screen.bounding_box()
 before=coords()
 assert p.locator('.rescue-pulse').evaluate('e=>e.getAnimations().length')==1
 tap('Got it')
 print('monitor before and after Got it',before,coords())
 assert before==coords()
 p.emulate_media(reduced_motion='reduce')
 p.set_viewport_size(dict(width=320,height=568));p.wait_for_timeout(700)
 assert p.locator('.rescue-pulse').evaluate('e=>e.getAnimations().length')==0
 photo('320-steady')
 spot(1468,350)
 assert 'Firefly' in p.locator('#cardtext').inner_text()
 photo('320-pilot')
 print('PASS small screen with reduced motion, monitor and pilot')
 b.close()
