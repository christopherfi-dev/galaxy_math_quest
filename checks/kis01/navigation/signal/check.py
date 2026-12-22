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
    def resume():
        state=p.evaluate('model')
        p.reload()
        assert state==p.evaluate('model')
    shot('start')
    assert 'Every month' in p.locator('.signalDesk').inner_text()
    assert 'alien ship' in p.locator('.signalDesk').inner_text()
    tap('open');shot('map')
    tap('log');shot('log');tap('brief');tap('open')
    assert p.locator('[data-point]').count()==121
    assert not p.locator('[data-sig="check"],[data-sig="field-0"]').count()
    plot(8,3);shot('miss')
    assert 'Look for 3 across' in p.locator('.sigTip').inner_text()
    tap('undo');plot(3,0);shot('column')
    plot(3,3);shot('high');resume();shot('resume')
    assert 'bottom of the blue line' in p.locator('.sigTip').inner_text()
    plot(3,2);shot('found');resume()
    tap('next');shot('second')
    plot(8,3);shot('line')
    tap('next');shot('third')
    plot(6,4);shot('swap')
    assert 'Start with 4 across' in p.locator('.sigTip').inner_text()
    tap('help');plot(4,0);p.wait_for_timeout(2420);shot('hint')
    plot(4,6);tap('next');plot(7,9)
    def completed():
        assert 'You finished the map!' in p.locator('.sigTitle').inner_text()
        assert 'ship at (7, 9)' in p.locator('.sigResult').inner_text().replace('\xa0',' ')
        assert p.locator('.sigEnding img').is_visible() and p.locator('.sigGrid').is_visible()
        assert not p.locator('[data-sig=next],[data-sig=brief],[data-sig=open],[data-point]').count()
    completed();shot('star');resume();completed()
    assert p.evaluate('model.story==="missing" && model.stops.length===4 && model.helps.length===1')
    assert 'Scout is still missing' in p.locator('.signalDesk').inner_text()
    assert not p.locator('[data-sig="aim"],[data-sig="window"]').count()
    tap('log');shot('entries')
    assert not p.locator('[data-sig=brief]').count()
    tap('log');shot('trail');completed();resume()
    assert 'Scout is still missing' in p.locator('.signalDesk').inner_text()
    p.tap('#again');shot('fresh')
    assert p.evaluate('!model.opened && !model.stops.length && model.story==="missing"')
    print('PASS',w,h,'wrong column, high, reload, direct plot, reversed pair, help, trail, explicit finish with photo and no replay loop, Scout missing, new map')
    p.close()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for w,h in [(390,844),(768,1024),(1024,768)]:run(b,w,h)
    b.close()
