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
    p.evaluate("startHop()")
    shot(p,'kis-start')
    p.locator('.hopdays input').first.fill('3')
    p.locator('[data-t="c:3,4"]').tap()
    shot(p,'kis-mark')
    p.tap('#leave')
    p.wait_for_timeout(500)
    p.evaluate("startHop()")
    shot(p,'kis-return')
    assert p.evaluate("widget.r.b[0][0]==='3' && String(widget.trail[0])==='3,4'")
    print('KIS retained first entry and mark',p.evaluate('widget.r.days'))
    p.tap('#hopundo')
    assert p.evaluate('!widget.trail.length')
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
    p.evaluate("TJ().j13={got:0,bad:null,tries:0};tjJ13()")
    shot(p,'tally-start')
    def tap(x,y):
        pos=p.locator('#tjob .tjwide svg').evaluate(
          '(s,pt)=>{let q=new DOMPoint(...pt).matrixTransform(s.getScreenCTM());return [q.x,q.y]}',
          [50+44*x,470-44*y])
        p.touchscreen.tap(*pos)
        p.wait_for_timeout(350)
    tap(0,0)
    shot(p,'tally-retry')
    assert p.evaluate('TJ().j13.tries===1')
    tap(*p.evaluate('tjNums5().dots.at(-2)'))
    shot(p,'tally-next')
    assert p.evaluate('TJ().j13.got===1')
    print('Tally kept the miss on the grid and then accepted one position')
    p.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        tally(b);kis(b);b.close()
        print('PASS')
