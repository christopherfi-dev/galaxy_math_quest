"""Test the first exchange, visible groups, repairs, transfer and a completed save."""
from pathlib import Path
import shutil,sys
from playwright.sync_api import sync_playwright
out=Path(sys.argv[1])
def play(b,w,h):
    p=b.new_page(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,offline=True,
                 reduced_motion='no-preference' if w==1024 else 'reduce')
    errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',lambda r:r.fulfill(path=out/'Swap.html',content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.set_default_timeout(4200)
    p.goto('http://localhost:8561/power/')
    def snap(label):
        assert not errors,errors
        if w==1024:p.wait_for_timeout(740)
        p.screenshot(path=out/f'{h}-{label}.jpg',full_page=True,quality=90)
        dims=p.evaluate('[document.documentElement.scrollWidth,document.documentElement.scrollHeight]')
        assert dims[0]<=w+1 and dims[1]<=h+1,(label,w,h,dims)
    def hit(key):p.locator(f'[data-swap="{key}"]').tap()
    def send(n):
        for i in str(n):hit(i)
        hit('send')
    def reload():
        s=p.evaluate('model');p.reload();assert s==p.evaluate('model')
    snap('first')
    send(4);snap('counted')
    assert 'counted batteries' in p.locator('.sxMiss').inner_text()
    hit('open');snap('inside')
    assert p.locator('.sxMini').count()==10
    hit('1');reload();hit('manual');snap('hands');hit('back')
    hit('3');hit('send');snap('lamp');reload()
    hit('next');snap('fan');send(120);snap('units')
    assert 'power' in p.locator('.sxMiss').inner_text()
    hit('open');snap('tens');send(12);snap('fan-on')
    hit('next');snap('radio');send(11);snap('forgot')
    assert 'both' in p.locator('.sxMiss').inner_text()
    hit('open');snap('both');assert p.locator('.sxGroup').count()==2
    send(21);snap('done');reload()
    assert 'All three robots are ready!' in p.locator('.sxFinish').inner_text()
    assert p.locator('[data-swap=next]').count()==0
    p.tap('#again')
    assert p.evaluate('!model.done && model.stage===0')
    print('PASS',w,h,'counted pieces, opened, real option, reload, value vs count, two hundreds, finish and replay')
    p.close()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for w,h in [(390,614),(1024,768),(768,1024),(390,844)]:play(b,w,h)
    b.close()
