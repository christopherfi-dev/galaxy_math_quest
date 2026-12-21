"""Offline phone and tablet checks. Run against both assembled guest files and an old guest."""
import argparse, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

def visit(browser,opts,width):
    height={390:844,768:1024,1024:768}[width]
    p=browser.new_page(viewport=dict(width=width,height=height),has_touch=True,is_mobile=width==390,offline=True)
    p.set_default_timeout(22000)
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    def serve(route):
        if route.request.resource_type!='document':return route.abort()
        html=opts.arrival if '/arrival/' in route.request.url else station
        route.fulfill(path=html.resolve(),content_type='text/html')
    station=opts.station
    p.route('**/*',serve)
    e=p.evaluate
    def open_page(path):
        p.goto('http://localhost:8946/'+path+'/',timeout=90000)
        p.wait_for_timeout(500)
        assert not errors,errors
    def photo(key):
        p.screenshot(path=opts.out/f'{width}-{key}.jpg',quality=88,timeout=40000)
    def tap(sel):
        p.locator(sel).tap()
        p.wait_for_timeout(220)
        assert not errors,errors
    def fits(label):
        p.wait_for_timeout(240)
        photo(label)
        assert e('kisArrival.open && kisArrival.scrollHeight<=kisArrival.clientHeight+2 && kisArrival.scrollWidth<=kisArrival.clientWidth+2'),label
        assert e('Array.from(kisArrival.querySelectorAll("button")).every(b=>b.offsetHeight>=44 && b.getBoundingClientRect().bottom<=innerHeight+1)'),label
    def my_ship():
        tap('#moreBtn');tap('#m_ship')
        p.locator('[data-shipname]').wait_for(state='visible')
        p.wait_for_timeout(450)
        assert 'Tally' not in p.locator('body').inner_text()
        assert e('Array.from(document.querySelectorAll(".kis-id button")).every(b=>b.getBoundingClientRect().bottom<=innerHeight+1)')
    def dismiss():
        if e('READ.open'):tap('#cardok')
    try:
        if width==768:
            # An actual save from the last archived build, well past Arrival Dock.
            station=opts.previous
            open_page('station')
            p.touchscreen.tap(384,150)
            for _ in range(100):
                if e('TS().room==="ks_mess" && !rehearsal.engine.busy && !rehearsal.engine.walking'):break
                p.wait_for_timeout(100)
            else:raise AssertionError('Did not enter the Dining Hall')
            p.wait_for_timeout(600)
            saved=e('[TS().room,TS().x,TS().y,rehearsal.story.stackRows,rehearsal.story.stackAcross]')
            print('Before upgrade', saved, flush=True)
            photo('old')
            station=opts.station
            open_page('station')
            assert e('!kisArrival.open && S.kisOpening==="done" && myCadet()===1')
            current=e('[TS().room,TS().x,TS().y,rehearsal.story.stackRows,rehearsal.story.stackAcross]')
            print('After upgrade',current,flush=True)
            assert current==saved
            photo('resumed')
        open_page('arrival')
        fits('choose')
        assert e('document.querySelectorAll("#cadpick img").length===8 && Array.from(document.querySelectorAll("#cadpick img")).every(i=>i.complete&&i.naturalWidth)')
        tap('[data-cad="2"]')
        fits('earth')
        assert e('myCadet()===2 && TS().cadet===2 && S.kisOpening===0')
        tap('#next')
        if width==390:
            open_page('arrival')
            assert e('S.kisOpening===1 && !document.querySelector("#cadpick")')
            fits('resume-story')
            tap('#next');fits('ask')
            tap('[data-ask=water]');fits('water')
            assert 'Find my jar' in p.locator('.kis-reply').inner_text()
            tap('#skipintro')
        elif width==768:tap('#skipintro')
        else:
            for i in range(1,7):
                fits('story-'+str(i+1));tap('[data-ask=hill]' if i==2 else '#next')
            p.locator('#shipmore').wait_for(state='visible',timeout=36000)
        fits('naming')
        assert p.locator('#kisArrival [data-ship]').count()==3
        before=p.locator('[data-ship]').all_text_contents()
        tap('#shipmore')
        after=p.locator('[data-ship]').all_text_contents()
        assert len(set(after))==3 and before!=after and not e('S.ship')
        fits('more')
        if width==390:
            tap('#leave')
            assert e('!kisArrival.open && !S.ship && !READ.open')
            open_page('arrival')
            assert e('!kisArrival.open && !S.ship && myCadet()===2')
            my_ship();photo('my-ship')
            tap('[data-shipname]');fits('name-later')
        name=p.locator('[data-ship="1"]').inner_text()
        tap('[data-ship="1"]')
        assert e('S.ship')==name
        if width!=390:
            assert 'You choose where to start' in p.locator('body').inner_text()
        photo('painted');dismiss()
        assert e('!kisArrival.open && TS().room==="ks_dock" && rehearsal.engine.matesAt()[0].look!==2')
        photo('dock')
        tap('#deckMap')
        assert 'Walk through a door' in p.locator('#stationMap .dm-where').inner_text()
        assert e('document.querySelectorAll("[data-deck-room]").length===9')
        assert e('document.querySelector("#stationMap").scrollHeight<=document.querySelector("#stationMap").clientHeight+1')
        photo('map')
        p.locator('[data-deck-room=ks_shield]').tap()
        assert e('TS().room==="ks_dock"')
        tap('#stationMap button')
        if width==390:
            my_ship();tap('[data-shipname]');tap('#leave')
            assert e('S.ship')==name
            my_ship();tap('[data-cadetpick]');fits('change')
            tap('#tpkeep');dismiss()
            assert e('S.cadet===2 && !kisArrival.open')
            my_ship();tap('[data-cadetpick]');tap('[data-cad="6"]')
        open_page('arrival')
        assert e('!kisArrival.open && S.ship')==name and e('myCadet()')==(6 if width==390 else 2)
        photo('back')
        if width==768:
            open_page('station')
            assert e('!kisArrival.open && !S.ship && myCadet()===1 && TS().room==="ks_mess"')
        assert not errors,errors
        print('PASS',width,flush=True)
    except Exception:
        print('FAILED',width,errors,e('document.body.innerText.slice(-520)'),flush=True)
        photo('failed')
        raise
    finally:p.close()

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    for name in ('station','arrival','out'):parser.add_argument(name,type=Path)
    parser.add_argument('--previous',type=Path,default=Path(__file__).resolve().parents[1]/'archive/2026-12-20-tray/KIS-Pips-Tray.html')
    parser.add_argument('--width',type=int,choices=(390,768,1024))
    args=parser.parse_args()
    args.out.mkdir(exist_ok=True,parents=True)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
        for width in ([args.width] if args.width else [390,768,1024]):visit(browser,args,width)
        browser.close()
