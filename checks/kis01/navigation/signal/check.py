"""Play the first chart using touch and reload between plot, log and photo."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,shutil
root=Path(sys.argv[1])
def run(b,w,h):
    p=b.new_page(viewport={'width':w,'height':h},is_mobile=True,offline=True,has_touch=True,
                 reduced_motion='no-preference' if w==1024 else 'reduce')
    p.route('**/*',lambda r:r.fulfill(path=(root/'Signal.html').resolve(),content_type='text/html') if r.request.resource_type=='document' else r.abort())
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    p.set_default_timeout(4500)
    p.goto('http://localhost:8921/signal/')
    def shot(label):
        if p.locator('.sigScene').count():
            p.locator('.sigScene').evaluate('async img=>{await img.decode()}')
            p.wait_for_timeout(450 if w==1024 else 40)
        p.screenshot(path=root/f'{w}-{label}.jpg',quality=91,full_page=True)
        assert not errors,errors
        dims=p.evaluate('[document.documentElement.scrollWidth,document.documentElement.scrollHeight]')
        assert dims[0]<=w and dims[1]<=h+1,(w,label,dims)
    def tap(k):
        p.locator(f'[data-sig="{k}"]').tap()
    def plot(x,y):
        p.locator(f'[data-point="{x},{y}"]').tap()
    def pair(x,y):
        tap('field-0');tap('value-'+str(x));tap('value-'+str(y))
    def resume():
        state=p.evaluate('model')
        p.reload()
        assert state==p.evaluate('model')
    shot('start')
    assert 'every month' in p.locator('.signalDesk').inner_text()
    assert 'alien ship' in p.locator('.signalDesk').inner_text()
    tap('open');shot('map')
    tap('log');shot('log');tap('brief');tap('open')
    plot(7,6);pair(7,6);tap('check');shot('forward')
    assert 'other way' in p.locator('.sigNotice').inner_text()
    plot(3,4);tap('undo')
    assert p.evaluate('model.marks.at(-1).join()==="7,6"')
    plot(3,4);pair(4,3);tap('check');shot('swapped')
    assert 'across first' in p.locator('.sigNotice').inner_text()
    tap('help');shot('hint')
    tap('field-0');tap('value-3');tap('clear');resume();shot('resume')
    assert p.evaluate('model.entry[0]===3 && model.entry[1]===null')
    tap('value-4');tap('check');shot('next')
    for x,y in [(6,2),(8,5),(5,8)]:
        plot(x,y);pair(x,y);tap('check')
    shot('star');resume()
    assert p.evaluate('model.story==="missing" && model.stops.length===4 && model.tries.length===6')
    assert 'Scout is still missing' in p.locator('.signalDesk').inner_text()
    assert not p.locator('[data-sig="aim"],[data-sig="window"]').count()
    tap('log');shot('entries');tap('log');tap('brief');shot('photo')
    tap('open');shot('trail');resume()
    assert 'Scout is still missing' in p.locator('.signalDesk').inner_text()
    p.tap('#again');shot('fresh')
    assert p.evaluate('!model.opened && !model.stops.length && model.story==="missing"')
    print('PASS',w,h,'forward, swapped, help, partial pair, last photo located, Scout missing, new plan')
    p.close()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for w,h in [(390,844),(768,1024),(1024,768)]:run(b,w,h)
    b.close()
