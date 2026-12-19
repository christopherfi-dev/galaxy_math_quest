"""Capture Tally's optional find. Skip the introduction and place a local guest in Entry."""
import argparse
from pathlib import Path
import shutil
import sys
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

sys.path.insert(0,str(Path(__file__).resolve().parents[3]/'mechanics'))
from preview import source

def compare(client,images,out):
    html=source(client).replace('netWhenIn(caseInit);',"""
    S.caseStart=true; S.ended=true; S.mode='tally'; S.cadetAsked=true; S.cadet=1;
    Object.assign(TS(),{room:'entry',x:1000,y:760,face:'back',cadet:1,told:1});
    caseInit();""")
    def serve(route):
        path=urlparse(route.request.url).path
        if path=='/tally-demo/':
            return route.fulfill(body=html,content_type='text/html')
        item=images/Path(path).name
        if path.startswith('/rooms/img/') and item.is_file():
            return route.fulfill(path=item)
        route.abort()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
        p=browser.new_page(viewport={'width':1024,'height':768},has_touch=True,offline=True)
        p.route('**/*',serve)
        p.on('pageerror',lambda e:print(str(e)[:100]))
        p.goto('http://localhost:8964/tally-demo/',timeout=45000)
        p.wait_for_timeout(900)
        assert p.evaluate('READ.on && TS().room==="entry"')
        if p.locator("#cardok").is_visible():p.locator("#cardok").tap(timeout=18000)
        p.wait_for_timeout(460)
        p.evaluate("TALLY.api.tapSpot('suit')")
        p.locator("#cardok").tap(timeout=18000)
        def choose(label):
            p.get_by_role('button',name=label,exact=True).tap(timeout=15000)
        choose('Look in the pockets')
        p.wait_for_timeout(480)
        if p.locator('#cardok').is_visible():p.locator('#cardok').tap(timeout=18000)
        p.get_by_role("button",name="Take the key card",exact=True).wait_for(state="visible",timeout=8000)
        p.screenshot(path=out,quality=88)
        choose('Leave it here')
        assert p.evaluate("!tHas('keycard') && !TS().found.keycard")
        print('PASS Tally pocket, Take and Leave, no item on decline')
        browser.close()

if __name__=='__main__':
    args=argparse.ArgumentParser()
    for name in ('client','images','out'):
        args.add_argument(name,type=Path)
    compare(**vars(args.parse_args()))
