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

def stars(b):
    p=b.new_page(viewport={'width':1024,'height':768},has_touch=True,offline=True)
    p.set_default_timeout(6500)
    p.route('**/*',lambda r:r.fulfill(body=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8492/kis-demo/',timeout=45000)
    p.evaluate(setup)
    p.locator('#cadpick button').first.tap()
    p.tap('#skipintro');p.locator('#toy button').first.tap();p.wait_for_timeout(500)
    p.evaluate("olStart('starmap')")
    shot(p,'kis-paint')
    for i in range(4):
        p.locator(f'#olpots button[data-k="{i}"]').tap()
        p.evaluate('i=>{for(let n=i;n<24;n+=4)widget.paint(n)}',i)
    shot(p,'kis-full')
    p.tap('#try');shot(p,'kis-math')
    path=p.evaluate("S.sm.path")
    print('Original star route',path)
    p.evaluate("widget.markStar(S.sm.path[0]);fill('#ans',String(S.sm.path.length))")
    p.tap('#try')
    print('Count as total',p.locator('#msg').inner_text())
    shot(p,'kis-count')
    p.tap('#leave');p.evaluate("olStart('starmap')")
    shot(p,'kis-return')
    assert p.evaluate("S.sm.path")==path
    print('Restored marks',p.evaluate("S.sm.marked"),'draft',repr(p.locator('#ans').input_value()))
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
    p.evaluate("TS().power=true;TJ().asked56=true;tjJ6Start()")
    shot(p,'tally-open')
    p.tap('#tjplay');shot(p,'tally-lamp')
    p.tap('#tjplay')
    k=p.evaluate("tjNums2().order[0]")
    p.tap('[data-t=ta'+str(k)+']')
    shot(p,'tally-tap')
    print('Tally pause, manual tally',p.evaluate('[TJ().j6.pos,TJ().j6.tally]'))
    assert p.evaluate('TJ().j6.tally.reduce((a,b)=>a+b)===1')
    p.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        tally(b);stars(b);b.close()
        print('PASS')
