"""Repeatable simulated touch tour of the web edition, without external requests."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,shutil

root=Path(sys.argv[1])
def trial(browser,w,h):
    p=browser.new_page(viewport={'width':w,'height':h},is_mobile=True,has_touch=True,offline=True,
                       reduced_motion='no-preference' if w==1024 else 'reduce')
    p.set_default_timeout(9000)
    p.route('**/*',lambda r:r.fulfill(path=(root/'Star-Map.html').resolve(),content_type='text/html') if r.request.resource_type=='document' else r.abort())
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto('http://localhost:8962/starmap/')
    def shot(label):
        assert not errors,errors
        p.screenshot(path=root/f'{w}-{label}.jpg',quality=93,full_page=True)
        assert p.evaluate('document.documentElement.scrollWidth<=window.innerWidth'),label
        assert p.evaluate('document.documentElement.scrollHeight<=window.innerHeight+1'),(label,p.evaluate('document.documentElement.scrollHeight'))
    def hit(k):
        p.locator(f'button:not(.laneHit)[data-flight="{k}"]').tap()
    def type_amount(n):
        for x in str(n):hit('digit'+x)
    def clear():
        for _ in p.locator('output').inner_text():hit('erase')
    def fly():
        hit('fly')
        p.locator('[data-flying]').wait_for(state='detached')
    def resume():
        old=p.evaluate('model');p.reload()
        assert p.evaluate('model')==old
    shot('start')
    hit('guide');shot('guide');hit('guide')
    type_amount(12);hit('fly')
    assert 'Too low' in p.locator('.pilotInfo').inner_text()
    shot('short');resume()
    assert p.evaluate("model.phase==='plan' && model.answers[0][0]==='12'")
    hit('erase');hit('digit5');hit('fly')
    if w==1024:
        p.wait_for_function("document.querySelector('.heatBand b').textContent==='5'")
        p.get_by_text('Pause',exact=True).tap()
        shot('pause')
        p.get_by_text('Resume',exact=True).tap()
    p.locator('[data-flying]').wait_for(state='detached')
    shot('land')
    hit('next');shot('fork')
    p.locator('.laneHit.low').tap()
    type_amount(31);hit('choose0');type_amount(16);resume()
    assert p.evaluate("model.answers[1].join()==='16,31'")
    shot('second');fly();hit('next')
    shot('homeward')
    hit('choose0');type_amount(42);fly();shot('over')
    assert p.evaluate("model.tries.at(-1).result==='over'")
    assert "42 is right!" in p.locator('.pilotInfo').inner_text()
    hit('choose1');type_amount(40);shot('ready')
    fly();shot('safe')
    hit('next');shot('log');type_amount(70);fly()
    assert not p.evaluate('model.filled')
    hit('erase');hit('digit1');fly();shot('full');resume()
    assert p.evaluate('model.filled')
    p.get_by_text('New trip',exact=True).tap()
    assert p.evaluate("model.leg===0 && !model.tries.length")
    print('PASS',w,h,'12 vs 15, saved two routes, 42 vs 40, log total 71')
    p.close()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for w,h in [(390,844),(768,1024),(1024,768)]:trial(b,w,h)
    b.close()
