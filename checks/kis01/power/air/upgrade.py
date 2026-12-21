"""Reproduce the reported 10 selection in the archived build, then replace the game on the same origin."""
from pathlib import Path
import shutil,sys
from playwright.sync_api import sync_playwright
out=Path(sys.argv[1])
old=Path(__file__).resolve().parents[2]/'archive/2026-12-20-air/Emergency-Power.html'
new=out/'Air.html'
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=b.new_page(viewport={'width':390,'height':614},has_touch=True,is_mobile=True,offline=True,reduced_motion='reduce')
    page=old
    p.route('**/*',lambda r:r.fulfill(path=page,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8523/air/')
    def hit(*keys):
        for k in keys:p.locator(f'[data-air="{k}"]').tap()
    def save():return p.evaluate('drill')
    def replace(data):
        p.evaluate('(d)=>localStorage.setItem(key,JSON.stringify(d))',data)
        p.reload()
    hit(2,3,2,'send')
    p.screenshot(path=out/'previous-choice.jpg',quality=91)
    hit('break100','break10',10,'send')
    prior=save()
    assert prior['v']==1 and prior['checked'] and prior['input']=='10'
    p.screenshot(path=out/'previous-ten.jpg',quality=91)
    hit(3,'send',1,1,7,'send','break100',5)
    half=save()
    hit('send')
    done=save()
    page=new
    replace(prior)
    assert save()['history']==prior['history']
    assert 'Lamp Bot’s tray' in p.locator('.apTitle').inner_text()
    hit(1,1,2,'send')
    assert p.locator('.apAmount').inner_text()=='10'
    assert 'Too many' in p.locator('.apMiss').inner_text()
    p.screenshot(path=out/'restored-ten.jpg',quality=91)
    hit(3,'send')
    assert save()['sent']==half['sent']
    replace(half)
    assert save()['sent']==half['sent'] and save()['carried']==1
    hit(1,4,'send')
    assert p.locator('.apAmount').inner_text()=='5'
    hit('send')
    p.reload()
    assert save()['sent']==done['sent'] and save()['stage']==6
    replace(done)
    assert save()['sent']==done['sent'] and save()['carried']==2 and save()['stage']==6
    assert 'The air is moving' in p.locator('.apTitle').inner_text()
    b.close()
    print('PASS archived 10 and its feedback retained after counting Lamp Bot’s tray, prior first system and second selection restored, finished test stays finished')
