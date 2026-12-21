"""Touch both rounds and the replay, including incorrect choices and a partial save."""
from pathlib import Path
import shutil,sys
from playwright.sync_api import sync_playwright
out=Path(sys.argv[1])
def run(b,w,h):
    p=b.new_page(viewport={'width':w,'height':h},has_touch=True,is_mobile=w<800,offline=True,
                 reduced_motion='no-preference' if w==1024 else 'reduce')
    errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',lambda r:r.fulfill(path=out/'Air.html',content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8523/air/')
    def hit(key):p.locator(f'[data-air="{key}"]').tap()
    def shot(label):
        if w==1024:p.wait_for_timeout(390)
        p.screenshot(path=out/f'{h}-{label}.jpg',full_page=True,quality=92)
        dims=p.evaluate('[document.documentElement.scrollWidth,document.documentElement.scrollHeight]')
        assert dims[0]<=w+1 and dims[1]<=h+1,(label,w,h,dims)
        assert p.evaluate('Array.from(document.querySelectorAll("button")).every(a=>a.offsetWidth>=44&&a.offsetHeight>=44)')
        assert not errors,errors
    def reload():
        saved=p.evaluate('drill')
        p.reload()
        assert p.evaluate('drill')==saved
    shot('start')
    hit('7');hit('send');shot('count')
    assert 'how many batteries' in p.locator('.apMiss').inner_text()
    hit('2');hit('1');hit('erase');hit('3');reload();hit('2');hit('send');shot('choose')
    assert 'exactly 10 ones' in p.locator('.apTitle').inner_text()
    hit('break100');shot('wrong')
    assert '100 ones' in p.locator('.apMiss').inner_text()
    hit('break10');shot('tray')
    assert 'Lamp Bot’s tray' in p.locator('.apTitle').inner_text()
    assert '112' not in p.locator('body').inner_text()
    hit('4');hit('send');shot('four')
    hit('1');hit('1');reload();hit('2');hit('send');shot('ones')
    assert p.locator('.apTen .apCell').count()==0
    assert '112 units' in p.locator('.apTargets').inner_text()
    assert '115 units' in p.locator('.apTargets').inner_text()
    hit('10');hit('send');shot('ten');reload()
    assert p.locator('.apTen .apCell').count()==10 and 'Too many' in p.locator('.apMiss').inner_text()
    hit('5');hit('send');shot('extra')
    hit('3');shot('pick');reload();hit('send');shot('left')
    assert p.evaluate('GMQAir.task(drill).store.join()==="1,1,7"')
    assert '117' not in p.locator('body').inner_text()
    hit('help');shot('help');hit('help');hit('1');hit('1');hit('7');hit('send');shot('pump')
    assert 'exactly 10 tens' in p.locator('.apTitle').inner_text()
    hit('break10');shot('retry');hit('break100');shot('pump-tray')
    hit('1');hit('4');hit('send');shot('tens')
    assert '14 units' in p.locator('.apTargets').inner_text()
    hit('6');hit('send');shot('over');hit('5');shot('five');reload()
    hit('send');shot('done');reload()
    assert p.evaluate('drill.stage===6&&GMQAir.task(drill).store.join()==="0,5,3"')
    assert p.locator('.airFan').count()==1 and p.locator('.apStatus .lit').count()==2
    hit('again');shot('new')
    assert p.evaluate('drill.run===1&&drill.stage===0&&!drill.sent.length')
    p.goto('http://localhost:8523/air/?try=tray')
    assert p.evaluate('drill.stage===1 && drill.run===0')
    p.goto('http://localhost:8523/air/')
    assert p.evaluate('drill.stage===0 && drill.run===1')
    p.close()
    print('PASS',w,h,'two real exchanges, no free total, wrong choices, help, resume, running pump and replay')
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for w,h in [(390,614),(1024,768),(768,1024),(390,844)]:run(b,w,h)
    b.close()
