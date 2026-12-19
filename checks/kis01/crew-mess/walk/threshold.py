"""Replay two unprompted passage taps and a jar tap. Compare a larger exit in isolation."""
import argparse,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
from trial import page, asset, IMAGES, CSP

def replay(b,options,extended):
    html=page(options.client,threshold=extended)
    p=b.new_page(viewport=dict(width=1024,height=768),has_touch=True)
    def route(r):
        if r.request.resource_type=='document':
            r.fulfill(body=html,content_type='text/html',headers={'Content-Security-Policy':CSP})
        elif path:=asset(r.request.url,options.images):r.fulfill(path=path)
        else:r.abort()
    p.route('**/*',route)
    p.goto('http://localhost:8942/demo/')
    p.wait_for_timeout(650)
    p.locator('#cardok').tap(timeout=12000)
    p.wait_for_timeout(500)
    e=p.evaluate
    e('READ.on=false')
    if options.out:
        options.out.mkdir(exist_ok=True,parents=True)
        p.screenshot(path=options.out/('extended.jpg' if extended else 'original.jpg'))
    def tap(x,y):
        p.touchscreen.tap(x,y)
        p.wait_for_timeout(300)
        for _ in range(180):
            if e("!rehearsal.engine.busy&&!rehearsal.engine.walking"):break
            p.wait_for_timeout(55)
        else:raise AssertionError("walk stalled")
        p.wait_for_timeout(220)
        result=e('[TS().room,TS().x,TS().y,!!TS().cool]')
        print(extended,x,y,result)
        return result
    assert tap(366,166)==['breakfast',702,518,True]
    assert tap(366,166)==['breakfast',702,518,False]
    lower=tap(510,567)
    # The guest discards taps at logical y >= 1000 before looking up exits.
    assert lower[:3]==['breakfast',702,518]
    assert tap(520,529)[:3]==['arrival',1020,605]
    if extended:
        assert tap(520,171)[:3]==['breakfast',1000,857]
        assert tap(512,511)[:3]==['arrival',1020,605]
    p.close()

if __name__=='__main__':
    arg=argparse.ArgumentParser()
    arg.add_argument('--client',type=Path)
    arg.add_argument('--images',type=Path,default=IMAGES)
    arg.add_argument('--out',type=Path)
    options=arg.parse_args()
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        for extended in (False,True):replay(b,options,extended)
        b.close()
