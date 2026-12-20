"""Two pinned guest comparisons. Start the activity directly. No class accounts."""
from pathlib import Path
from urllib.parse import urlparse
import sys
args=sys.argv[:];sys.argv=sys.argv[:2]
from revisit import guest,setup,shutil,sync_playwright
sys.argv=args
sys.path.insert(0,str(Path(__file__).resolve().parents[3]/'mechanics'))
from preview import source

def shot(p,label):
    p.wait_for_timeout(400)
    p.screenshot(path=label+'.jpg',quality=88)

def kis(b):
    p=b.new_page(viewport={'width':1024,'height':768},has_touch=True,offline=True)
    p.set_default_timeout(6500)
    p.route('**/*',lambda r:r.fulfill(body=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8492/kis-demo/',timeout=45000)
    p.evaluate(setup)
    p.locator('#cadpick button').first.tap()
    p.tap('#skipintro');p.locator('#toy button').first.tap();p.wait_for_timeout(500)
    p.evaluate("olStart('alloc')")
    shot(p,'kis-start')
    p.evaluate('''{const g=olGeoB(),b=g.bins[0];olBenchTap(b.x+8,b.y+4);olBenchTap(g.tcols[0].x+3,g.tab.y+5)}''')
    shot(p,'kis-placed')
    p.tap('#try');shot(p,'kis-check')
    p.tap('#leave');p.wait_for_timeout(500)
    p.evaluate("olStart('alloc')")
    shot(p,'kis-return')
    assert p.evaluate("S.olBins[0][0]===1")
    print('KIS holds the first thousand on return')
    p.close()

def tally(b):
    html=source(Path(sys.argv[2])).replace('netWhenIn(caseInit);',"""
      S.caseStart=true; S.ended=true; S.mode='tally'; S.cadetAsked=true; S.cadet=1;
      Object.assign(TS(),{room:'entry',x:1000,y:760,face:'back',cadet:1,told:1});
      caseInit();""")
    def serve(r):
        path=urlparse(r.request.url).path
        if path=='/tally-demo/':return r.fulfill(body=html,content_type='text/html')
        asset=Path(sys.argv[3])/Path(path).name
        if path.startswith('/rooms/img/') and asset.is_file():return r.fulfill(path=asset)
        r.abort()
    p=b.new_page(viewport={'width':1024,'height':768},has_touch=True,offline=True)
    p.route('**/*',serve)
    p.goto('http://localhost:8964/tally-demo/',timeout=45000)
    p.wait_for_timeout(900)
    if p.locator('#cardok').is_visible():p.locator('#cardok').tap(timeout=18000)
    p.wait_for_timeout(500)
    p.evaluate("TJ().j5={bars:tjNums2().power.slice(),step:'set',tries:0};tjJ5()")
    shot(p,'tally-start')
    p.tap('#tjdone');shot(p,'tally-check')
    bars=p.evaluate('tjNums2().power')
    p.locator('#tjob svg [data-t]').nth(bars.index(max(bars))).tap()
    assert p.evaluate('TJ().j5.bars')!=bars
    shot(p,'tally-touch')
    print('Tally before and after',p.evaluate('[tjNums2().power,TJ().j5.bars]'))
    p.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        kis(b);tally(b);b.close()
        print('PASS')
