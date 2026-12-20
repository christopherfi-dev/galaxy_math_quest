"""Verify upgrades from the archived practice and both in-progress and completed radio saves."""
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
    print('PASS original completed practice retained, new mission available, no answers inferred, reload at robot map')

    page=old.parents[1]/'2026-12-20-radio/Call-Earth.html'
    p.goto('http://localhost:8561/power/?crew=1')
    def send(n):
        for k in str(n):hit(k)
        hit('send')
    for i,n in [(4,30),(1,11),(3,23),(0,14)]:
        hit('bot'+str(i))
        send(n)
    hit('bot2');hit('open');hit('2')
    draft=p.evaluate('radio')
    assert draft['v']==1
    hit('2');hit('send');hit('voice')
    finished=p.evaluate('radio')
    page=new
    p.reload()
    assert p.evaluate("radio.v===2 && radio.carried===5 && radio.reply==='voice' && GMQRadio.live(radio)")
    assert p.evaluate('radio.bots')==finished['bots']
    p.evaluate('(r)=>localStorage.setItem(linkKey,JSON.stringify(r))',draft)
    p.reload()
    assert p.evaluate('radio.v===2 && radio.carried===4 && radio.active===2 && GMQRadio.left(radio)===22')
    assert p.evaluate('radio.bots')==draft['bots']
    hit('2');hit('send')
    assert p.evaluate('radio.bots[2].split.light===7 && !radio.bots[2].split.viewed')
    send(22)
    assert p.evaluate('!GMQRadio.live(radio) && GMQRadio.left(radio)===22')
    hit('open');send(15);hit('taps');p.reload()
    assert p.evaluate("radio.reply==='taps' && GMQRadio.live(radio)")
    b.close()
    print('PASS earlier full call, four lit radios, draft, fifth split, retry, completed call and reload')
