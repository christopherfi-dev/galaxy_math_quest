"""Offline touch regression for example.json. Requires Python Playwright and Chromium."""
import argparse
import json
import shutil
import time
from pathlib import Path
from playwright.sync_api import sync_playwright
from preview import CSP, HERE, IMAGES, asset, build


def exercise(browser, html, images, width, height):
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=True)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)[:180]))

    def route(r):
        if r.request.resource_type == 'document':
            r.fulfill(body=html, content_type='text/html', headers={'Content-Security-Policy': CSP})
        elif p := asset(r.request.url, images):
            r.fulfill(path=p)
        else:
            r.abort()

    page.route('**/*', route)
    e = page.evaluate
    page.clock.install()
    page.goto('http://localhost:8492/demo/')
    page.wait_for_timeout(400)
    page.clock.pause_at(e('Date.now()+500') / 1000)
    def wait(ms):
        for _ in range(ms // 50):
            page.clock.fast_forward(50)

    def verify(check):
        assert not errors, errors
        assert e(check), (check, e('[S.tally.room,S.tally.x,S.tally.y,document.body.innerText.slice(-310)]'))

    def tap(selector, x=.5, y=.5):
        box = e('s=>document.querySelector(s)?.getBoundingClientRect().toJSON()', selector)
        assert box and box['width'], (selector, e('document.body.innerText.slice(-300)'))
        page.touchscreen.tap(box['x'] + x * box['width'], box['y'] + y * box['height'])
        wait(65)

    def room(x, y, ms=1800):
        tap('.rm-stage', x/2000, y/1125)
        wait(ms)

    def read(words):
        if not e("READ.open"):  # Tally skips a previously read card
            verify('document.body.innerText.includes(' + json.dumps(words) + ')')
            return
        verify('READ.open && $("cardtext").innerText.includes(' + json.dumps(words) + ')')
        page.clock.fast_forward(6000)
        time.sleep(.42)  # CSS card entrance runs on the compositor clock
        tap('#cardok')
        wait(480)
        verify('!READ.open')

    def check_map(current, lock):
        verify('deckDialog.open')
        verify('deckDialog.querySelector("[aria-current=location]").dataset.deckRoom===' + json.dumps(current))
        verify('''(()=>{
          const face=id=>deckDialog.querySelector('[data-deck-room='+id+'] .dm-face').getBoundingClientRect();
          const dock=face('labdock'), hall=face('labhall');
          const link=deckDialog.querySelector('.dm-link.dm-south').getBoundingClientRect();
          return dock.width>0 && hall.bottom<dock.top && Math.abs(hall.left-dock.left)<1
            && Math.abs(link.top-hall.bottom)<1 && Math.abs(link.bottom-dock.top)<1;
        })()''')
        verify('!!deckDialog.querySelector(".dm-link.dm-'+('locked' if lock else 'door')+'")')

    print(width, height, 'starting', errors)
    read('Training Dock')
    verify("rehearsal.engine.WORLD==='station' && rehearsal.engine.ALIVE.mode==='drawn'")
    verify("['packBtn','calls','clueBtn','acts','moreBtn','deckMap'].every(id=>$(id).offsetWidth)")
    zoom = '.deck-zoom:not(#deckMap)'
    tap(zoom)
    verify('document.querySelector(".deck-zoom:not(#deckMap)").getAttribute("aria-pressed")==="true"')
    tap(zoom)
    tap('#deckMap')
    check_map('labdock',True)
    verify("deckDialog.innerText.includes('1 of 2 rooms visited')")
    tap('#stationMap button')
    tap('#acts')
    verify('document.body.dataset.tray==="actions"')
    tap('#acts')
    tap('#moreBtn')
    verify('document.body.dataset.tray==="more"')
    tap('#moreBtn')
    tap('#calls')
    read('practise')
    tap('#toy button')
    read('Control out')
    tap('#clueBtn')
    read('pilots')
    print('menu and map passed')
    e("""window.steps=new Set(); window.track=setInterval(()=>{
        let d=rehearsal.engine.cadetEl().right;
        if(d && d._wf && d.style.display!=='none') steps.add(d._wfOn);
    },25)""")
    room(1480,760)
    verify('S.tally.x>1450 && steps.size===4')
    verify('rehearsal.engine.cadetEl().right._wf.every(im=>im.naturalWidth>0)')
    verify('rehearsal.engine.depthH(rehearsal.world.rooms.labdock,760)>rehearsal.engine.depthH(rehearsal.world.rooms.labdock,470)')
    e('clearInterval(track)')
    # Interrupt an approach. An interaction must wait until the Bag is closed.
    room(760,355,150)
    tap('#packBtn')
    verify('widget?.kind==="inv" && rehearsal.engine.walking')
    paused=e('[S.tally.x,S.tally.y]')
    wait(3200)
    verify('widget?.kind==="inv" && !READ.open && !S.tally.taken.pass')
    assert e('[S.tally.x,S.tally.y]')==paused
    tap('#leave')
    # Redirect the walk to the locked door. The pending book choice must be gone.
    room(1000,300,2700)
    read('stays shut')
    verify("S.tally.room==='labdock' && S.tally.x===1020 && S.tally.y===470")
    tap('#acts')
    tap('[data-v="look under"]')
    room(760,355)
    read('wooden stand')
    verify('!widget && invAll().length===0 && S.tally.x===760 && S.tally.y===494')
    verify('document.querySelector("[data-room=labdock] .front").style.zIndex==="676"')
    room(760,355)
    read('tucked')
    tap('#toy button:last-child')
    read('come back')
    verify('invAll().length===0')
    room(760,355)
    read('tucked')
    tap('#toy button')
    read('in your bag')
    tap('#packBtn')
    verify('widget.kind==="inv" && invAll().length===1 && invAll()[0].name==="flight pass"')
    tap('#leave')
    print('walk, lock, leave, take and bag passed')
    e("act('look at the back door')")
    wait(1600)
    read('Practice Hall')
    verify("S.tally.room==='labdock'")
    # Try another tap and open the map during the outbound door animation.
    room(1000,300,150)
    verify('rehearsal.engine.busy')
    room(1000,300,50)
    tap('#deckMap')
    check_map('labdock',False)
    wait(1700)
    check_map('labhall',False)
    verify("deckDialog.innerText.includes('2 of 2 rooms visited')")
    tap('#stationMap button')
    wait(1100)
    read('Practice Hall')
    verify("S.tally.room==='labhall' && S.tally.x===1000 && S.tally.y===865")
    room(680,320,2400)
    read('practice flight')
    tap('#toy button')
    read('out of fuel')
    verify('S.tally.recovery==="training"')
    room(1000,952,1800)
    verify('S.tally.recovery==="training" && S.tally.room==="labhall" && !rehearsal.engine.walking')
    page.reload()
    wait(600)
    read('out of fuel')
    tap('#toy button')
    read('practice flight')
    tap('#toy button')
    read('out of fuel')
    tap('#toy button:last-child')
    read('step back')
    verify('!S.tally.recovery && invAll().length===1')
    if width > height:
        room(1000,952,3400)
    else:
        e("act('go south')")
        wait(3400)
    read('Training Dock')
    verify("S.tally.room==='labdock' && S.tally.x===1020 && S.tally.y===600 && invAll().length===1")
    verify("!localStorage.getItem('trail-demo-gmq-station-sketch-v6')")
    print('transition, recovery, reload, retry, leave and return passed')
    page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--client', type=Path)
    parser.add_argument('--images', type=Path, default=IMAGES)
    args = parser.parse_args()
    html = build(json.loads((HERE/'example.json').read_text()), args.client)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=shutil.which('chromium'))
        for w, h in [(1024, 768), (768, 1024)]:
            exercise(browser, html, args.images, w, h)
        browser.close()
