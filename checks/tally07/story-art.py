"""Exercise the Tally art in Chromium using local files and a disposable post-rescue save."""
import json, os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

here = Path(__file__).resolve().parent
root = Path(sys.argv[1]).resolve()
after = json.loads((here/'table-tests/after.json').read_text())
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'), args=['--no-sandbox'])
    for width, height in [(1024, 768), (820, 1180)]:
        page = browser.new_page(viewport=dict(width=width,height=height),has_touch=True)
        page.set_default_timeout(5500)
        errors, seen = [], set()
        page.on('pageerror', lambda e: errors.append(str(e)))
        def local(route):
            url=route.request.url.split('?')[0]
            if not url.startswith('http://localhost:8456/'):
                return route.abort()
            path=root/url.split('/',3)[-1]
            if path.is_dir(): path=path/'index.html'
            if path.is_file():
                if path.parent.name=='tally': seen.add(path.name)
                return route.fulfill(path=path)
            if '/img/tally/' in url: errors.append(url)
            route.abort()
        page.route('**/*', local)
        page.add_init_script("window.GMQ_NO_CARDPOP=true;Object.assign(localStorage,"+json.dumps(after)+")")
        page.goto('http://localhost:8456/tally-demo/')
        ev=page.evaluate
        page.wait_for_function("!!TALLY.api && TJ().done.launch")
        page.wait_for_timeout(450)
        ok=page.get_by_role('button',name='OK',exact=True)
        if ok.count(): ok.first.tap()
        def shot(name):
            if os.getenv('GMQ_SHOTS'):
                page.wait_for_timeout(160)
                page.screenshot(path=f'{width}-{name}.png')
        def tap(q):
            page.locator(q).first.tap()
        def place(name):
            ev("""room=>{tjClose();closeToy();TALLY.api.place(room,970,836,'left');tLight();TALLY.api.refresh();READ.on=false;tFaces()}""",name)
            page.wait_for_timeout(360)
        def picture(name):
            page.wait_for_function("""name=>{const i=document.querySelector('#tjob .photo08 img');return i && i.src.includes(name) && i.naturalWidth===1600 && i.getBoundingClientRect().height>90}""", arg=name)
        place('hangar')
        original = ev('JSON.stringify([TJ().flight,S.cards,S.log])')
        ev('tjLaunchStep(0,true)')
        for n in range(1,8):
            picture('rescue-0'+str(n)+'-')
            shot('flight'+str(n))
            tap('#tjgo')
        assert ev('JSON.stringify([TJ().flight,S.cards,S.log])')==original
        place('common')
        ev('TS().films=0;tFilm()')
        for n in range(1,6):
            picture('memory-0'+str(n)+'-')
            assert ev('TS().films')==n
            if n==1: assert not page.locator('#filmNext, #filmPrev').count()
            shot('memory'+str(n))
            if n<5: tap('#pedalAgain')
        tap('#filmPrev')
        picture('memory-04')
        tap('#filmNext')
        picture('memory-05')
        assert ev('TS().films')==5
        tap('#tjleave')
        ev('TJ().done.launch=false;TJ().table=true;TS().chief="free";TS().power=true;tFaces();tjJ15Start()')
        page.locator('img[src$="nok-on-call.jpg"]').first.evaluate('img=>img.decode()')
        shot('call')
        for chief, label in [('free','LIVE'),('hurt','REPLAY')]:
            assert ev("""c=>{TS().chief=c;tFaces();return TALLY.api.roomEls.common.querySelector('.t-tface svg').textContent}""",chief).find(label)>=0
        place('hangar')
        ev("tjJ3()")
        page.locator('img[src$="crew-shuttle.png"]').first.evaluate('img=>img.decode()')
        shot('shuttle')
        place('docking')
        ev("TS().pocket=TS().pocket.filter(k=>k!=='handbook');tFaces()")
        assert ev("""TALLY.api.roomEls.docking.querySelector('.t-tface svg').innerHTML.includes('station-handbook.png')""")
        shot('crate')
        ev("TS().pocket.push('handbook');tFaces()")
        assert ev("""!TALLY.api.roomEls.docking.querySelector('.t-tface svg').innerHTML.includes('station-handbook.png') && invPic({id:'tp:handbook',w:'tally'},400).endsWith('station-handbook.png')""")
        place('food')
        ev('TJ().done.j7=false;tFaces()')
        shot('packs')
        assert ev("""TALLY.api.roomEls.food.querySelector('.t-theap svg').innerHTML.includes('food-packs.png')""")
        ev('TJ().done.j7=true;tFaces()')
        assert ev("""!TALLY.api.roomEls.food.querySelector('.t-theap svg').innerHTML""")
        files={p.name for p in (root/'rooms/img/tally').iterdir() if p.suffix in ['.jpg','.png']}
        assert not files-seen, files-seen
        assert not errors, errors
        print(width,height,len(files),'new files loaded, 7 rescue stills, 5 memories, call, props and reward replay OK')
        page.close()
    browser.close()
