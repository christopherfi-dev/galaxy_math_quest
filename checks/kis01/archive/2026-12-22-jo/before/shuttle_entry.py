"""Fresh guest, phone layout. Follow the opening and compare the two routes to Shuttle 3."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys, shutil
guest=Path(sys.argv[1]).resolve()
out=Path(sys.argv[2]); out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which("chromium"))
 for route in ("jo","ship"):
    p=b.new_page(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True,offline=True)
    p.set_default_timeout(18000)
    p.route('**/*',lambda r:r.fulfill(path=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8964/flight/',timeout=90000)
    def tap(name):
        p.get_by_role("button",name=name,exact=True).tap()
        p.wait_for_timeout(250)
    def see(title,selector='#msg'):
        print(route,title,p.locator(selector).inner_text().strip().replace('\n',' | '))
        p.screenshot(path=out/f'{route}-{title}.jpg',quality=88)
    def spot(key):
        x,y=p.evaluate("""key=>{
          const [x,y,u,v]=rehearsal.world.here(key).box,b=document.querySelector('.rm-stage').getBoundingClientRect();
          return [b.left+(x+u)/4000*b.width,b.top+(y+v)/2250*b.height];
        }""",key)
        p.touchscreen.tap(x,y)
        p.locator('#cardrow [data-tb]:enabled').first.wait_for()
    tap('Cadet 1')
    if route=='jo':
        for i in range(7):
            print('intro',i+1,p.locator('dialog[open] section').first.inner_text().replace('\n',' | '))
            p.locator('#next').tap()
        p.locator('[data-ship]').first.tap()
        if p.locator('#cardok').is_visible():p.locator('#cardok').tap()
    else:tap('Skip');tap('Later')
    p.wait_for_timeout(950)
    see('welcome')
    print('mission',p.locator('#nextLead').inner_text())
    if route=='jo':
        spot('jo');see('greeting')
        tap('How can I fly my ship?');see('parts')
        tap('What about my shield?');see('shield')
        tap('Back');tap('Leave')
        p.wait_for_timeout(600)
    spot('calib');see('call')
    tap('Help Shuttle 3');see('explanation')
    tap('Repair shield');see('task','.sr')
    p.close()
 b.close()
