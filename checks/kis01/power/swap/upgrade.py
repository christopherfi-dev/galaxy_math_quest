"""Finish the archived intro, then continue into the current mission on the same origin."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil,sys
old=Path(__file__).resolve().parents[2]/'archive/2026-12-20-swap/Battery-Swap.html'
new=Path(sys.argv[1])/'Swap.html'
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=b.new_page(viewport={'width':390,'height':614},has_touch=True,is_mobile=True,offline=True)
    page=old
    p.route('**/*',lambda r:r.fulfill(path=page,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8561/power/')
    def hit(key):p.locator(f'[data-swap="{key}"]').tap()
    for i,n in enumerate(['13','12','21']):
        if i:hit('next')
        hit('open')
        for k in n:hit(k)
        hit('send')
    previous=p.evaluate('model')
    assert previous['done']
    page=new
    p.reload()
    assert previous==p.evaluate('model')
    hit('mission')
    assert p.evaluate('radio.started&&!GMQRadio.count(radio)&&GMQRadio.left(radio)===406')
    p.reload()
    assert p.evaluate('radio.started&&radio.active===-1')
    assert previous==p.evaluate('model')
    b.close()
    print('PASS original completed practice retained, new mission available, no answers inferred, reload at robot map')
