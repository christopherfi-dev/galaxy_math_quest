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
    p.set_default_timeout(18000)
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
        s=p.evaluate('[model,radio]');p.reload();assert s==p.evaluate('[model,radio]')
    snap('first')
    assert p.locator('.sxName').inner_text() == 'Lamp Bot'
    send(4);snap('counted')
    assert 'two sizes' in p.locator('.sxMiss').inner_text()
    assert p.locator('[data-swap=open]').inner_text()=='Break apart'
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
    assert p.locator('.sxMini').count()==20
    send(21);snap('done');reload()
    assert 'Five more robots can help you call Earth.' in p.locator('.sxFinish').inner_text()
    assert p.locator('[data-swap=next]').count()==0
    hit('mission');snap('map')
    assert p.evaluate('GMQRadio.left(radio)===406')
    hit('bot1');snap('lux');send(110);snap('value')
    hit('open');snap('help');hit('1');hit('crew')
    assert p.evaluate('GMQRadio.left(radio)===406 && radio.bots[1].input==="1"')
    hit('bot4');hit('open');snap('three')
    assert p.locator('.sxGroup').count()==3
    assert p.locator('.sxMini').count()==30
    send(30);snap('first-on')
    hit('bot1');reload();snap('resume')
    assert p.evaluate('radio.bots[1].input==="1" && radio.bots[1].opened')
    hit('1');hit('send')
    hit('bot3');send(23)
    hit('bot0');send(14);snap('light')
    assert p.locator('.sxReserved').count()==5
    send(14);snap('whole');hit('9');reload();hit('send');snap('four')
    assert p.evaluate('GMQRadio.left(radio)===22')
    hit('bot2');send(22);snap('last')
    assert not p.locator('.sxMini').count()
    send(22);snap('copied');hit('open');snap('seven')
    assert p.locator('.sxReserved').count()==7
    hit('1');hit('crew');reload();hit('bot2');hit('5');hit('send');snap('connected')
    assert p.evaluate('GMQRadio.left(radio)===0 && !radio.reply')
    hit('taps' if w==390 else 'voice');snap('reply')
    assert 'Radio test complete' in p.locator('.sxPick').inner_text()
    hit('bot0');snap('review')
    assert 'Light and radio ready' in p.locator('.sxFinish').inner_text()
    hit('crew');reload()
    assert p.evaluate('radio.reply && GMQRadio.live(radio)')
    p.tap('#again')
    assert p.evaluate('!model.done && model.stage===0 && !radio.started')
    p.goto('http://localhost:8561/power/?crew=1');snap('direct')
    assert p.evaluate('radio.started&&!model.done&&GMQRadio.left(radio)===406')
    p.goto('http://localhost:8561/power/?crew=pair');snap('pair')
    assert p.evaluate('GMQRadio.count(radio)===3&&GMQRadio.left(radio)===260')
    hit('bot3');hit('open');snap('break-sol');send(23);snap('sol');send(18)
    hit('bot4');send(30);snap('echo');hit('open');snap('break-echo');send(23)
    hit('voice');snap('heard')
    p.goto('http://localhost:8561/power/?crew=1')
    assert p.evaluate('GMQRadio.count(radio)===0')
    print('PASS',w,h,'breaking packs, light, radio, copied balance, drafts, review, isolated pair preview and both calls')
    p.close()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for w,h in [(390,614),(1024,768),(768,1024),(390,844)]:play(b,w,h)
    b.close()
