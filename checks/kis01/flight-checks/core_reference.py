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

def core(b):
    p=b.new_page(viewport={'width':1024,'height':768},has_touch=True,offline=True)
    p.set_default_timeout(6500)
    p.route('**/*',lambda r:r.fulfill(body=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8492/kis-demo/',timeout=45000)
    p.evaluate(setup)
    p.locator('#cadpick button').first.tap()
    p.tap('#skipintro');p.locator('#toy button').first.tap();p.wait_for_timeout(500)
    p.evaluate('startCore()')
    shot(p,'kis-open')
    print('KIS',p.evaluate("S.gemCount"),p.locator('[data-socket]').first.bounding_box())
    p.locator('[data-socket]').first.tap()
    assert p.evaluate('S.gemMarks.length===1 && !S.gemTry?.some(Boolean)')
    p.evaluate("fill('#g0','3')")
    shot(p,'kis-mark')
    capture='[S.gems,S.gemMarks,S.gemTry]'
    before=p.evaluate(capture)
    p.tap('#leave');p.evaluate('startCore()')
    assert before==p.evaluate(capture)
    p.wait_for_timeout(450);p.reload(timeout=45000);p.evaluate(setup);p.wait_for_timeout(450)
    p.evaluate('startCore()')
    assert before==p.evaluate(capture)
    shot(p,'kis-return')
    p.evaluate("S.gemCount.forEach((n,i)=>fill('#g'+i,String(n-(i===0?1:0))))")
    p.tap('#try');shot(p,'kis-short')
    print('Restored positions, one mark and 3. Under-order',p.locator('#msg').inner_text())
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
    p.evaluate('tjJ2Start()')
    p.tap('[data-t=read1]',timeout=7000)
    assert p.evaluate('TJ().j2.read[1] && TJ().j2.tally.every(n=>n===0)')
    shot(p,'tally-mark')
    pilot=p.evaluate('tjPilots().entries[0]')
    p.tap('[data-t=ta'+str(pilot)+']')
    shot(p,'tally-add')
    p.tap('[data-t=tm'+str(pilot)+']')
    assert p.evaluate('TJ().j2.read[1] && TJ().j2.tally.every(n=>n===0)')
    print('Tally, marking a landing, adding and removing a tally are independent.')
    p.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        tally(b);core(b);b.close()
        print('PASS')
