"""Offline touch regression for example.json. Requires Python Playwright and Chromium."""
import argparse
import json
import shutil
import time
from pathlib import Path
from playwright.sync_api import sync_playwright
from preview import CSP, HERE, IMAGES, asset, build


def item_journey(page, tap, room, read, verify, wait, captures):
    e = page.evaluate
    width = page.viewport_size['width']

    def capture(name):
        if captures:
            captures.mkdir(parents=True, exist_ok=True)
            time.sleep(.4)
            page.screenshot(path=captures/f'{width}-{name}.jpg', quality=88)

    def location(expected):
        actual = e("""[...invAll().filter(x=>x.id==='tp:lantern').map(()=>'bag'),
                    ...TS().placed.map(p=>p.at||p.how),...TS().handed.map(p=>p.at)]""")
        assert actual == [expected], (expected,actual,e('document.body.innerText.slice(-300)'))
        verify('TS().pocket.includes("pass") && TS().taken.lantern')

    def bag(verb):
        tap('#packBtn')
        tap('[data-inv="tp:lantern"]')
        wait(200)
        verify('document.querySelector(".invbig").naturalWidth>0')
        if e('TS().room==="labhall"'):
            verify('!document.querySelector("[data-iv=give]")')
        if verb=='put':
            capture('bag')
        tap('[data-iv='+verb+']')

    def reload(title):
        page.reload()
        wait(750)
        read(title)

    verify('''Array.from(document.querySelectorAll('[data-room=labdock] img')).some(
        i=>i.src.includes('cadet_2_front') && i.naturalWidth && i.getBoundingClientRect().width>0)''')
    capture('start')
    room(760,355,2800)
    read('tucked')
    tap('#toy button')
    read('in your bag')
    room(555,307)
    read('top crate')
    tap('#toy button:last-child')
    read('come back')
    verify('!TS().taken.lantern && !!document.querySelector("[data-loose=lantern]")')
    room(555,307)
    read('top crate')
    tap('#toy button')
    read('in your bag')
    location('bag')
    verify('!document.querySelector("[data-loose=lantern]")')
    bag('put')
    verify('!$("aim").hidden')
    tap('#aim')
    verify('!targetItem')
    location('bag')
    bag('put')
    room(650,650,500)
    read('cockpit is shut')
    location('bag')
    print('take, leave, cancel and unsupported target passed')
    room(1000,300,3700)
    read('Practice Hall')
    e("act('put the lantern under the left bench')")
    read('instead')
    location('bag')
    e("act('put lantern on bench')")
    read('Which one')
    tap('#toy button:last-child')
    location('bag')
    bag('put')
    room(480,482,2800)
    read('on the left bench')
    location('bench')
    verify('!document.querySelector("[data-room=labdock] [data-loose]")')
    room(1000,952,3800)
    read('Training Dock')
    reload('Training Dock')
    location('bench')
    room(1000,300,3600)
    read('Practice Hall')
    verify('document.querySelector("[data-room=labhall] [data-loose] img").naturalWidth>0')
    capture('left')
    tap('[data-room=labhall] [data-loose]')
    read('You left')
    tap('#toy button')
    wait(2800)
    read('back in your bag')
    location('bag')
    bag('put')
    room(1340,415,3700)
    read('on the right bench')
    location('bench2')
    reload('Practice Hall')
    location('bench2')
    verify('''(()=>{
        const lamp=document.querySelector('[data-room=labhall] [data-loose]').getBoundingClientRect();
        const player=rehearsal.engine.cadetEl()[TS().face].getBoundingClientRect();
        return lamp.left>player.right || lamp.right<player.left;
    })()''')
    capture('right')
    tap('#acts')
    verify('document.querySelector("#side").innerText.includes("Pick up a gold lantern")')
    # Tally puts the recovery shortcut immediately before the command toggle.
    tap('#flightDock + div button')
    wait(1500)
    read('back in your bag')
    location('bag')
    print('wrong relation, ambiguity, both benches, cross-room reload and retrieval passed')
    room(1000,952,3900)
    read('Training Dock')
    room(1280,750,1900)
    bag('drop')
    read('down')
    reload('Training Dock')
    location('floor')
    room(1000,700,1800)
    tap('[data-room=labdock] [data-loose]')
    read('You left')
    tap('#toy button')
    wait(2000)
    read('back in your bag')
    location('bag')
    bag('use')
    room(1450,445,500)
    read('Choose Put or Give')
    location('bag')
    for decision in ('cancel','reload','accept'):
        bag('give')
        room(1450,445,2800)
        read('Give the gold lantern')
        location('bag')
        if decision=='cancel':
            tap('#toy button:last-child')
            location('bag')
        elif decision=='reload':
            reload('Training Dock')
            verify('!widget && !targetItem')
            location('bag')
        else:
            capture('give')
            tap('#toy button')
            read('keeps the gold lantern')
    location('helper')
    reload('Training Dock')
    location('helper')
    verify('document.querySelectorAll("[data-loose=lantern]").length===1 && document.querySelector("[data-carried] img").naturalWidth>0')
    capture('held')
    room(1450,445)
    read('holding your gold lantern')
    tap('#toy button')
    wait(1800)
    read('back in your bag')
    location('bag')
    verify('!document.querySelector("[data-loose=lantern]")')
    print('drop, recovery, use, cancelled and interrupted handoff, give, return passed')


def storage_journey(page, tap, room, read, verify, wait, captures):
    e = page.evaluate

    def capture(name):
        if captures:
            captures.mkdir(parents=True, exist_ok=True)
            time.sleep(.4)
            page.screenshot(path=captures/f'{page.viewport_size["width"]}-{name}.jpg', quality=88)

    def places(gold='bag', crystal='bag'):
        for k, expected in [('lantern',gold),('crystal',crystal)]:
            actual=e("""k=>[...invAll().filter(i=>i.id==='tp:'+k).map(()=>'bag'),
                ...[...TS().placed,...TS().handed].filter(p=>p.thing===k).map(p=>p.at||p.how)]""", k)
            assert actual==[expected], (k,expected,actual)
        verify('TS().pocket.includes("pass")')

    def put_gold():
        tap('#packBtn')
        tap('[data-inv="tp:lantern"]')
        tap('[data-iv=put]')
        room(1280,405,100)
        verify('rehearsal.engine.walking')

    def reload():
        page.reload()
        wait(750)
        read('Training Dock')

    verify('document.querySelector("[data-holder=woodbox]").naturalWidth>0')
    capture('dock')
    tap('#acts')
    verify('!$("side").innerText.toLowerCase().includes("crystal")')
    tap('#acts')
    room(760,355,2800)
    read('tucked')
    tap('#toy button')
    read('in your bag')
    room(555,307)
    read('top crate')
    tap('#toy button')
    read('in your bag')
    e("act('put lamp in box')")
    read('is full')
    verify('!TS().taken.crystal && TS().pocket.includes("lantern")')
    room(1280,405,3100)
    read('crystal lantern is inside')
    tap('#toy button:last-child')
    read('come back')
    verify('!TS().taken.crystal')
    e("act('look in the box')")
    wait(1400)
    read('crystal lantern is inside')
    tap('#toy button')
    read('in your bag')
    places()
    tap('#packBtn')
    wait(400)
    verify('''["tp:lantern","tp:crystal"].every(k=>document.querySelector(`[data-inv="${k}"] img`)?.naturalWidth>0)''')
    capture('pair')
    tap('#leave')
    e("act('put lantern in box')")
    read('Which one')
    verify('["Gold lantern","Crystal lantern","Cancel"].every(t=>$("toy").innerText.includes(t))')
    verify('''[...$("toy").querySelectorAll("button img")].map(img=>img.naturalWidth && img.src.split("/").pop())
        .join(",")==="tamber_lantern_full_160.webp,travel_lantern_160.webp"''')
    capture('choose')
    tap('#toy button:last-child')
    places()
    print('hidden find, full box, leave, take and cancel passed')
    for action in ('redirect','reload','bag'):
        room(1010,885,2300)
        put_gold()
        if action=='redirect':
            room(930,805,2800)
        elif action=='reload':
            reload()
        else:
            tap('#packBtn')
            verify('widget.kind==="inv"')
            tap('#leave')
            wait(3200)
        places()
        verify('!READ.open && !TS().placed.length')
    print('redirect, reload and reopening Bag during placement passed')
    e("act('put lantern in box')")
    read('Which one')
    tap('#toy button')
    wait(2300)
    read('gold lantern in the wooden box')
    places('woodbox')
    verify('!document.querySelector("[data-loose=lantern]")')
    e("act('put crystal lantern in box')")
    read('is full')
    places('woodbox')
    room(1000,300,3800)
    read('Practice Hall')
    tap('#acts')
    verify('!$("side").innerText.includes("gold lantern")')
    tap('#acts')
    room(1000,952,4000)
    read('Training Dock')
    reload()
    places('woodbox')
    room(1280,405,2400)
    read('You left the gold lantern')
    capture('return')
    tap('#toy button:last-child')
    places('woodbox')
    tap('#acts')
    verify('$("side").innerText.includes("Pick up a gold lantern from the wooden box")')
    tap('#flightDock + div button')
    wait(2000)
    read('back in your bag')
    places()
    print('exact item, room change, reload and Actions recovery passed')
    room(1000,790,2200)
    e("act('drop gold lantern')")
    read('down')
    e("act('drop crystal lantern')")
    read('Walk a few steps')
    places('floor')
    room(1320,780,2200)
    e("act('drop crystal lantern')")
    read('down')
    places('floor','floor')
    e("act('take lamp')")
    read('Which one')
    tap('#toy button:nth-of-type(2)')
    wait(2000)
    read('crystal lantern back')
    places('floor')
    tap('[data-loose=lantern]')
    read('You left')
    tap('#toy button')
    wait(2300)
    read('back in your bag')
    places()
    print('floor overlap refused, two exact pickups passed')

    # Recreate the earlier layout with the cadet and a dropped item on the
    # patch now occupied by the box. Only the test guest's local save changes.
    e('''()=>{
        const t=TS();
        delete t.layout;
        t.x=1280; t.y=445;
        t.placed=[{room:'labdock',thing:'lantern',at:null,how:'floor',x:t.x,y:t.y}];
        t.pocket=['pass','crystal'];
        save();
    }''')
    reload()
    places('floor')
    verify('TS().layout===2 && TS().x===1160 && TS().y===513 && TS().placed[0].y===595')
    capture('restored')
    tap('[data-loose=lantern]')
    read('You left')
    tap('#toy button')
    wait(2200)
    read('back in your bag')
    places()
    print('old floor save restored, visible and recoverable')


def exercise(browser, html, images, width, height, items=False, captures=None, storage=False):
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
    if items or storage:
        journey = storage_journey if storage else item_journey
        journey(page, tap, room, read, verify, wait, captures)
        page.close()
        return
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
    verify('widget.kind==="inv" && invAll().length===1 && invAll()[0].name==="Flight pass"')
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
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--storage', action='store_true', help='Run the two-lantern journey instead')
    mode.add_argument('--items', action='store_true', help='Run the item journey instead')
    parser.add_argument('--captures', type=Path)
    args = parser.parse_args()
    html = build(json.loads((HERE/'example.json').read_text()), args.client)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=shutil.which('chromium'))
        for w, h in [(1024, 768), (768, 1024)]:
            exercise(browser, html, args.images, w, h, args.items, args.captures, args.storage)
        browser.close()
