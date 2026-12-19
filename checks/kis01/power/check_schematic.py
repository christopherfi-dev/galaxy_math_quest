"""Run the shared schematic in a local guest. No network requests."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import shutil,sys
root=Path(sys.argv[1])
def run(browser,width,height):
    p=browser.new_page(viewport={'width':width,'height':height},has_touch=True,is_mobile=True,offline=True)
    p.route('**/*',lambda r:r.fulfill(path=(root/'Circuit-Bench.html').resolve(),content_type='text/html') if r.request.resource_type=='document' else r.abort())
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    p.set_default_timeout(3200)
    p.goto('http://localhost:8954/print/')
    def snap(label):
        assert not errors,errors
        p.screenshot(path=root/f'{width}-{label}.jpg',quality=92,full_page=True)
    def terminal(k):
        return p.locator('[data-end="'+str(k)+'"]')
    def tap(k):
        terminal(k).tap()
    def drag(a,z):
        def at(k):
            b=terminal(k).bounding_box()
            return (b['x']+b['width']/2,b['y']+b['height']/2)
        p.mouse.move(*at(a));p.mouse.down();p.mouse.move(*at(z),steps=12);p.mouse.up()
    def state():
        return p.evaluate('boards[active]')
    def test():
        p.get_by_role('button',name='Switch on').tap()
    snap('blank')
    tap(-1);tap(30);tap(600);tap(-2);tap(-3);tap(4)
    test();snap('swapped')
    assert state()['links']==[30,600,4] and not state()['powered']
    assert p.locator('.signal').inner_text().startswith('1 of 3')
    tap(-1);assert state()['links']==[None,600,4]
    tap(600);tap(-2);snap('pending')
    before=state()
    p.reload();assert state()==before
    tap(30);drag(600,-1)
    assert state()['links']==[600,30,4]
    snap('ready');test();assert state()['powered'];snap('on')
    p.get_by_role('button',name='1,432',exact=True).tap()
    snap('four')
    for i,v in enumerate([1000,400,30,2]):
        tap(-i-1);tap(v)
    assert state()['links']==[1000,400,30,2]
    snap('four-ready');test();snap('four-on');assert state()['powered']
    p.reload();assert state()['powered']
    p.get_by_role('button',name='634',exact=True).tap()
    assert state()['powered']
    assert p.evaluate('document.documentElement.scrollWidth<=window.innerWidth')
    print('PASS',width,height,'wrong endpoints, undo, save, tap, drag, 634 and 1432')
    p.close()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for w,h in [(1024,768),(390,844),(768,1024)]:run(b,w,h)
    b.close()
