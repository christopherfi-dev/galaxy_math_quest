"""Simulated touch on the shared scan component, no network or class."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil,sys

root=Path(sys.argv[1])
def run(browser,w,h):
    p=browser.new_page(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,offline=True)
    p.set_default_timeout(4000)
    p.route('**/*',lambda r:r.fulfill(path=(root/'Heat-Scan.html').resolve(),content_type='text/html') if r.request.resource_type=='document' else r.abort())
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    p.goto('http://localhost:8933/heat/')
    def tap(x):
        p.locator(f'[data-action="{x}"]').tap()
    def shot(label):
        assert not errors,errors
        p.screenshot(path=root/f'{w}-{label}.jpg',quality=93,full_page=True)
        assert p.evaluate('document.documentElement.scrollWidth<=window.innerWidth')
        assert p.evaluate('document.documentElement.scrollHeight<=window.innerHeight+1'),(w,label,p.evaluate('document.documentElement.scrollHeight'))
    def check(stage):
        assert p.evaluate('d.stage')==stage
    def resume():
        saved=p.evaluate('d')
        p.reload()
        assert saved==p.evaluate('d')
    shot('start')
    print(w,'target',p.locator('.level').first.bounding_box())
    tap('bar6');tap('bar6')
    assert p.evaluate("d.bars[0]===6")
    for x in [11,17,31]:tap('bar'+str(x))
    tap('check');check('bars');shot('short');resume()
    tap('bar6');tap('check')
    check('first');shot('choose')
    tap('first0');check('first');tap('first3')
    tap('digit8');shot('draft');resume()
    tap('send');check('gap');shot('wrong')
    tap('help');shot('line')
    tap('erase');tap('digit6');tap('send')
    check('cool');shot('cool');resume()
    tap('extra');check('double');shot('extra')
    tap('digit6');tap('send');check('double')
    tap('erase');tap('digit1');resume()
    tap('digit2');tap('send');check('tested');shot('tested');resume()
    assert p.evaluate('d.tries.filter(t=>t.helped).length===1')
    p.get_by_text('New scan',exact=True).tap()
    check('bars')
    assert p.evaluate("d.tries.length===0&&!d.bars.some(Boolean)")
    print('PASS',w,h,'return, errors, optional guide, 6 vs 12, new scan')
    p.close()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for w,h in [(1024,768),(768,1024),(390,844)]:run(b,w,h)
    b.close()
