"""Run the five-path web example in local Chromium with simulated touch."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,shutil

root=Path(sys.argv[1])
def run(b,w,h):
    p=b.new_page(viewport={'width':w,'height':h},is_mobile=True,offline=True,has_touch=True,
                 reduced_motion='no-preference' if w==1024 else 'reduce')
    p.route('**/*',lambda r:r.fulfill(path=(root/'Fuel.html').resolve(),content_type='text/html') if r.request.resource_type=='document' else r.abort())
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    p.set_default_timeout(5000)
    p.goto('http://localhost:8921/fuel/')
    def shot(label):
        p.screenshot(path=root/f'{w}-{label}.jpg',quality=91,full_page=True)
        assert not errors,errors
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),label
        assert p.evaluate('document.documentElement.scrollHeight<=innerHeight+1'),(label,p.evaluate('document.documentElement.scrollHeight'))
    def tap(k):
        p.locator(f'[data-fuel="{k}"]').tap()
    def see(s):
        assert p.evaluate('GMQFuel.stage(model)')==s,(s,p.evaluate('model'))
    def num(n):
        for v in str(n):tap('digit'+v)
        tap('check')
    def yes():
        tap('decidetrue')
        p.locator('output').wait_for()
    def resume():
        d=p.evaluate('model')
        p.reload()
        assert d==p.evaluate('model')
    shot('map')
    tap('route0');shot('ask')
    tap('decidefalse');see('ask');shot('retry')
    yes();tap('digit2');tap('digit3');shot('draft');resume()
    tap('map');tap('route1');yes();num(57)
    shot('unreachable')
    tap('decidefalse');see('short');num(3);see('mark');shot('short')
    tap('decidetrue');see('mark');tap('decidefalse')
    tap('route0');assert p.locator('output').inner_text()=='23'
    shot('resume');tap('check');see('left');tap('help');shot('hint')
    tap('erase');tap('erase');num(62);yes();num(11);see('fill')
    shot('pump')
    assert 'Add the fuel' not in p.locator('.fuelBody').inner_text()
    num(47);yes();num(10);see('mark');shot('land')
    assert 'run out' not in p.locator('.fuelBody').inner_text()
    tap('decidetrue');resume()
    tap('route2');yes();num(52)
    shot('equal');tap('decidefalse');see('ask')
    yes();num(0);see('fill');shot('zero')
    num(43);yes();num(14);tap('decidetrue')
    for i,moon,pump,fill,gap in [(3,47,10,45,1),(4,50,9,48,4)]:
        tap('route'+str(i));yes();num(moon);yes();num(pump);num(fill)
        tap('decidefalse');num(gap);tap('decidefalse')
    see('best');shot('best');resume()
    tap('route0');see('best');shot('smaller')
    tap('route2');see('done');shot('done');resume()
    assert p.evaluate("model.winner===2 && model.choices.join()==='0,2'")
    p.locator('#again').tap();see('choose')
    print('PASS',w,h,'23 held, pump missed, zero, 10 vs 14, new map')
    p.close()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for w,h in [(390,844),(768,1024),(1024,768)]:run(b,w,h)
    b.close()
