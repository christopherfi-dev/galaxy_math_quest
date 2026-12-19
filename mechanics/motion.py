"""Compare actual touch journeys with the pinned, unmodified Tally guest in Chromium."""
import argparse
import json
from pathlib import Path
import shutil
import subprocess
import time
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
from preview import CSP, HERE, IMAGES, PIN, ROOT, asset, build, source


def reference_art(directory):
    # The review branch predates these three props. Use the same commit as the guest.
    art = {}
    for name in ('station-handbook.png','welcome-crate.png','crew-photo.webp'):
        path = directory / name
        if path.is_file():
            data = path.read_bytes()
        else:
            try:
                data = subprocess.check_output(['git','show',PIN+':docs/tally-demo/art/'+name],cwd=ROOT)
            except subprocess.CalledProcessError as exc:
                raise SystemExit('Supply the pinned docs/tally-demo/art directory with --art') from exc
        art['/demo/art/'+name] = data
    return art


def journey(browser, args, reference):
    label = 'tally' if reference else 'starter'
    html = source(args.client) if reference else build(json.loads((HERE/'example.json').read_text()),args.client)
    page = browser.new_page(viewport={'width':1024,'height':768},has_touch=True)
    errors = []
    page.on('pageerror',lambda err: errors.append(str(err)[:180]))

    def offline(r):
        path = urlsplit(r.request.url).path
        if r.request.resource_type=='document':
            r.fulfill(body=html,content_type='text/html',headers={'Content-Security-Policy':CSP})
        elif img := asset(r.request.url,args.images):
            r.fulfill(path=img)
        elif path in args.reference_art:
            r.fulfill(body=args.reference_art[path],content_type='image/'+path.split('.')[-1])
        else:
            r.abort()

    page.route('**/*',offline)
    e = page.evaluate
    page.clock.install()
    page.goto('http://localhost:8492/demo/')
    page.wait_for_timeout(500)
    page.clock.pause_at(e('Date.now()+400')/1000)

    def advance(n):
        for _ in range(n//50):
            page.clock.fast_forward(50)

    def tap(selector,x=.5,y=.5):
        rect = e("s=>document.querySelector(s).getBoundingClientRect().toJSON()",selector)
        page.touchscreen.tap(rect['x']+x*rect['width'],rect['y']+y*rect['height'])

    def capture(name):
        if args.captures:
            # Let the compositor finish CSS transitions independently of the game clock.
            time.sleep(.65)
            page.screenshot(path=args.captures/f'{label}-{name}.jpg',quality=88)

    # Match light, initial location and access. Isolate movement from reading time.
    # smoke.py exercises getting the pass, reading and declining without these fixtures.
    e('READ.on=false;window.GMQ_NO_CARDPOP=true')
    if reference:
        tap('#cadpick button')
        advance(750)
        e('Object.assign(TS(),{power:true,off:{}}); tLight(); TALLY.api.refresh()')
    else:
        page.clock.fast_forward(4500)
        time.sleep(.45)
        tap('#cardok')
        advance(600)
        e("rehearsal.world.take('logbook');TS().pocket=['pass'];drawBag()")
    advance(500)
    assert not errors, errors
    assert e('!READ.open && TS().x===1000 && TS().y===760 && TS().lit')
    frames = []
    for name,x,y,duration in [('across',1480,760,2000),('back',1000,760,2000),
                              ('north',1000,300,3400),('south',1000,952,2800)]:
        tap('.rm-stage',x/2000,y/1125)
        for ms in range(50,duration+1,50):
            advance(50)
            row = e("""()=>{
              const s=TS(), a=TALLY.api, d=a.cadetEl()[s.face];
              const box=d.getBoundingClientRect();
              return [s.room, Math.round(s.x*100),Math.round(s.y*100),s.face,
                      a.walking,a.busy, a.walking?d._wfOn:null,Math.round(box.height)];
            }""")
            row[0] = {'docking':'dock','entry':'hall','labdock':'dock','labhall':'hall'}[row[0]]
            frames.append([name,ms,*row])
            if not reference and row[4] and ms==200:
                assert e('''(()=>{
                    const target=document.querySelector('.deck-destination');
                    const cadet=TALLY.api.cadetEl()[TS().face];
                    return !target.hidden && target.parentNode===cadet.parentNode &&
                      +getComputedStyle(target).zIndex<+getComputedStyle(cadet).zIndex;
                })()'''), row
            if name=='north' and ms==650:
                capture('approach')
            if name=='north' and ms==1450:
                capture('door')
        expected = {'across':['dock',148000,76000],'back':['dock',100000,76000],
                    'north':['hall',100000,86500],'south':['dock',102000,60000]}
        print(label,name,row)
        room,px,py = expected[name]
        # Floor taps are rounded to screen pixels. Door endpoints are authored points.
        tolerance = 150 if name in ("across","back") else 0
        assert row[0]==room and not row[4] and not row[5], row
        assert max(abs(row[1]-px),abs(row[2]-py))<=tolerance, row
        if name=='north':
            capture('arrival')
            tap('#deckMap')
            advance(200)
            capture('map')
            tap('#stationMap button')
            advance(300)
        assert not errors, errors
    page.close()
    return frames


if __name__=='__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--client',type=Path)
    parser.add_argument('--images',type=Path,default=IMAGES)
    parser.add_argument('--art',type=Path,default=ROOT/'docs/tally-demo/art')
    parser.add_argument('--captures',type=Path)
    args = parser.parse_args()
    args.reference_art = reference_art(args.art)
    if args.captures:
        args.captures.mkdir(exist_ok=True,parents=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=shutil.which('chromium'))
        tally = journey(browser,args,True)
        starter = journey(browser,args,False)
        browser.close()
    diff = [(a,b) for a,b in zip(tally,starter,strict=True) if a!=b]
    assert not diff, (len(diff),diff[:4])
    print(len(tally),'matching samples at 50 ms intervals')
