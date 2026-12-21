"""Render candidate plates behind the existing guest game offline. Do not write game files."""
import base64, shutil, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parent
guest=root.parent/'2026-12-21-flight/KIS-Station.html'
def trial(browser, number):
    p=browser.new_page(viewport={'width':1024,'height':768},has_touch=True,offline=True)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',lambda r:r.fulfill(path=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.set_default_timeout(16000)
    p.goto('http://localhost:8732/guest/',timeout=90000)
    e=p.evaluate
    def photo(name):
        p.screenshot(path=root/f'{number}-{name}.jpg',quality=91)
    def btn(label):
        p.get_by_role('button',name=label,exact=True).tap()
        p.wait_for_timeout(310)
    def until(expression):
        for _ in range(150):
            if e(expression):return
            p.wait_for_timeout(80)
        photo('timeout')
        raise AssertionError(expression)
    def settle():
        p.wait_for_timeout(285)
        until('!rehearsal.engine.walking && !rehearsal.engine.busy')
        p.wait_for_timeout(305)
        assert not errors,errors
        print('At',e('[TS().room, Math.round(TS().x), Math.round(TS().y),READ.open]'))
    def tap(x,y):
        a,b=e('''([x,y])=>{const b=document.querySelector('.rm-stage').getBoundingClientRect();
            return [b.x+x*b.width/2000,b.y+y*b.height/1125]}''',[x,y])
        p.touchscreen.tap(a,b)
        settle()
    def via(key):
        assert e('key=>!!rehearsal.world.here(key)',key)
        e('key=>rehearsal.engine.tapSpot(key)',key)
        settle()
    btn('Cadet 1')
    btn('Skip')
    btn('Later')
    uri='data:image/jpeg;base64,'+base64.b64encode((root/f'dining-{number}.jpeg').read_bytes()).decode()
    e("""uri=>{window.stationRooms.mess=uri;
        for(const img of document.querySelectorAll('.room[data-room="ks_mess"] img.bg'))img.src=uri;
    }""",uri)
    via('dock_mess')
    until("""[...document.querySelectorAll('.room[data-room="ks_mess"] img.bg')].filter(i=>i.naturalWidth===2720).length>=2""")
    if '--edges' in sys.argv:
        for name, x, y in [('rear',1560,470), ('sill',226,750),('gap',750,1040)]:
            print('Tap', name, x, y)
            tap(x,y)
            photo(name)
            if e('TS().room!=="ks_mess"'):via(e('TS().room.slice(3)+"_mess"'))
        p.close()
        return
    photo('entry')
    p.tap('.deck-zoom:not(#deckMap)')
    p.wait_for_timeout(680)
    photo('zoom')
    p.tap('.deck-zoom:not(#deckMap)')
    p.wait_for_timeout(680)
    tap(261,555)
    photo('west')
    if e('TS().room==="ks_engine"'):via('engine_mess')
    tap(1740,550)
    photo('east')
    if e('TS().room==="ks_survey"'):via('survey_mess')
    photo('return')
    tap(1000,1040)
    photo('south')
    if e('TS().room==="ks_dock"'):via('dock_mess')
    tap(480,302)
    photo('fridge')
    print('Fridge reply',e("document.querySelector('#cardtext').innerText.slice(-140)"))
    p.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        for number in [arg for arg in sys.argv[1:] if arg.isnumeric()] or ['1','2']:
            print('Plate',number)
            trial(b,number)
        b.close()
