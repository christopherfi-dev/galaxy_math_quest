"""Shared station touch controls. Run python3 checks/kis01/walk.py docs/next/index.html
Offline synthetic states and generated inventory, with optional KIS_SCREENS directory.
"""
from pathlib import Path
import os,shutil,sys
from playwright.sync_api import sync_playwright

doc=Path(sys.argv[1] if len(sys.argv)>1 else 'docs/next/index.html').read_text()
shots=os.getenv('KIS_SCREENS')
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'))
    ctx=browser.new_context(viewport={'width':1180,'height':745},has_touch=True,service_workers='block')
    p=ctx.new_page()
    p.set_default_timeout(6000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',lambda r:r.fulfill(body=doc,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost/next/',wait_until='domcontentloaded')
    ev=p.evaluate
    tap=lambda selector:p.locator(selector).first.tap()
    def shot(name):
        if shots: p.screenshot(path=str(Path(shots)/('walk-'+name+'.png')))
    def wait():
        p.wait_for_function('!P.route.length')
        p.wait_for_timeout(130)
    def command(cmd):
        ev('(t)=>act(t)',cmd); wait()
    def tile(x,y):
        p.wait_for_timeout(340)
        xy=ev("([x,y])=>{const rect=cv.getBoundingClientRect();return [rect.left+sx(x),rect.top+sy(y)]}",[x,y])
        assert ev("([x,y])=>document.elementFromPoint(x,y)===cv",xy),(x,y,xy)
        p.touchscreen.tap(*xy)
        wait()
    def put():
        tap('#packBtn');tap('[data-inv="i:wrench"]');tap('[data-iv="put"]')
        assert ev("sToolKey==='wrench'")
    def reload():
        p.reload(wait_until='domcontentloaded')
        p.wait_for_function("S.mode==='station'&&vw>0&&vh>0")
        p.wait_for_timeout(650)
        ev("()=>{readOk(true);READ.on=false;snap=true}")
    def setup():
        ev("""()=>{ const s=Object.assign(fresh(),{mode:'station',storyTold:true,cadet:1,ship:'Test',tut:3,inv:['wrench','magnet']});
            localStorage.setItem(KEY,JSON.stringify(s));sessionStorage.setItem(KEY,JSON.stringify(s)) }""")
        reload()
    def dock():
        assert p.locator('#flightDock button').all_text_contents()==['Bag','Call Control','Hint','Actions ▾','☰']
        assert ev("""()=>[...document.querySelectorAll('#flightDock button')].every(b=>{
            const r=b.getBoundingClientRect();
            return r.left>=0&&r.right<=innerWidth&&r.height>=44&&r.width>=40&&r.bottom<=innerHeight;
        })"""),ev("[...document.querySelectorAll('#flightDock button')].map(b=>[b.id,b.getBoundingClientRect().toJSON()])")
        for node in ['#cmd','#menu','#verbs','#dirs','#bag']:
            assert not p.locator(node).is_visible(),node
    try:
        setup()
        for width,height in [(1180,745),(820,600),(390,760),(768,1024)]:
            p.set_viewport_size({'width':width,'height':height})
            p.wait_for_timeout(550)
            shot('start-'+str(width))
            tap('#kisMap')
            shot('map-'+str(width))
            assert ev("deckDialog.open && deckDialog.querySelectorAll('[data-deck-room]').length===7 && !deckDialog.querySelector('path[d=undefined]')")
            assert 'The Old Store' not in p.inner_text('#stationMap')
            assert 'Arrival Dock' in p.inner_text('#stationMap .dm-where')
            tap('#stationMap button')
            dock()
            tap('#calls');shot('call-'+str(width))
            tap('#sbtns [data-sb="0"]')
            assert ev("lines.at(-1).text.includes('Voltara')")
            tap('#sbtns [data-sb="3"]')
            tap('#clueBtn')
            assert ev("lines.at(-1).text.includes(kisGoal().text)")
            tap('#moreBtn');tap('#m_ship');tap('[data-kis-task="target"]')
            assert ev("S.kisFocus==='target' && !document.body.dataset.tray")
            tap('#kisStep');tap('[data-kis-task="cargo"]')
            assert ev("S.kisFocus==='cargo' && kisGoal().direction==='east'")
            tap('#acts')
            assert p.locator('#dirs [data-d]').all_text_contents()==['east','west']
            shot('actions-'+str(width))
            tap('#writeBtn')
            assert p.locator('#cmd').is_visible()
            tap('#writeBtn');tap('#acts')
            print('PASS station controls and route choices',width,height)
        p.set_viewport_size({'width':1180,'height':745})
        p.wait_for_timeout(700)
        tap('#acts');tap('[data-station-id="ship"]');wait()
        assert ev("FOCUS.id==='ship'")
        tap('#acts');tap('[data-d="east"]');wait()
        assert ev("S.room==='nav'")
        tap('#packBtn');tap('[data-inv="i:wrench"]');tap('[data-iv="put"]')
        assert ev("sToolKey==='wrench'")
        tap('#sbtns [data-sb="0"]')
        assert ev("has('wrench')&&!sToolDraft")
        command("put wrench under table")
        assert ev("has('wrench')&&!S.floorIt?.length")
        command("put wrench on gauge")
        assert ev("has('wrench')&&!S.done.fuel")
        put();tile(30.5,9.5)
        assert ev("!has('wrench')&&S.floorIt[0][4]==='table'")
        command('put magnet on table')
        assert ev("has('magnet')&&S.floorIt.length===1")
        reload();shot('placed')
        tile(30.5,9.24)
        tap('#sbtns [data-sb="0"]');wait()
        assert ev("has('wrench')&&!S.floorIt.length")
        put();tile(28.5,7.5)
        assert ev("!has('wrench')&&S.floorIt.length===1&& !S.floorIt[0][4] && S.floorIt[0][2]===28 && S.floorIt[0][3]===7")
        tap('#acts');tap('#tLeftTray button');wait()
        assert ev("has('wrench')&&!S.floorIt.length")
        command('put magnet on cabinet')
        assert ev("!has('magnet')&&!S.drawer")
        tap('#acts');tap('#tLeftTray button');wait()
        assert ev("has('magnet')&&!S.drawer&&!S.floorIt.length")
        print('PASS exact object, walking, inventory placement, occupied surface, refusal, cancellation, recovery after reload')
        ev("()=>{TS().told=true;TJ().askedJ2=true;goStardust();readOk(true);READ.on=false}")
        p.wait_for_selector('body.onCase #flightDock')
        p.wait_for_timeout(650);shot('tally')
        tap('#deckMap')
        assert ev("deckDialog.open && !deckDialog.classList.contains('isKis') && deckDialog.querySelectorAll('[data-deck-room]').length===16")
        tap('#stationMap button')
        dock()
        tap('#acts');assert p.locator('#dirs').is_visible()
        tap('#acts');tap('#calls')
        assert ev("lines.at(-1).text.includes('Mission Control')")
        ev("()=>{if(widget)closeToy();goStation();readOk(true)}")
        p.wait_for_timeout(700);dock()
        assert not errors,errors
        print('PASS shared controls across stations and Tally call, no page errors')
    except Exception:
        shot('failed')
        print('Page errors',errors[:4]);print(p.locator('body').inner_text()[:660])
        print(ev("[S.mode,S.room,S.x,S.y,S.inv,S.floorIt,lines.slice(-2)]"))
        raise
    finally:
        browser.close()
