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

def heat(b):
    p=b.new_page(viewport={'width':1024,'height':768},has_touch=True,offline=True)
    p.set_default_timeout(6500)
    p.route('**/*',lambda r:r.fulfill(body=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8492/kis-demo/',timeout=45000)
    p.evaluate(setup)
    p.locator('#cadpick button').first.tap()
    p.tap('#skipintro');p.locator('#toy button').first.tap();p.wait_for_timeout(500)
    p.evaluate('startSpecies()')
    shot(p,'kis-open')
    cnt=p.evaluate('S.spec.cnt')
    print('KIS',cnt,'target size',p.locator('#pic [data-t]').first.bounding_box())
    def bar(i,n):
        p.locator(f'#pic [data-t="b:{i},{n}"]').tap()
    for i,n in enumerate(cnt):bar(i,n-int(i==0))
    p.tap('#try');shot(p,'kis-short')
    print('Check',p.locator('#msg').inner_text())
    bar(0,cnt[0]);p.tap('#try');shot(p,'kis-most')
    p.tap('[data-q1="'+str(cnt.index(max(cnt)))+'"]')
    p.evaluate("fill('#ans','8')")
    shot(p,'kis-draft')
    before=p.evaluate('[S.spec,document.getElementById("ans").value]')
    p.tap('#leave');p.evaluate('startSpecies()')
    after=p.evaluate('[S.spec,document.getElementById("ans").value]')
    print('Leave and return',before,after)
    assert before[0]==after[0]
    shot(p,'kis-resume')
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
    p.evaluate("TS().power=true;TJ().asked56=true;tjJ5Start()")
    shot(p,'tally-open')
    old=p.evaluate("TJ().j5.bars")
    k=old.index(max(old))
    area=p.locator(f'[data-t="p{k}"]')
    r=area.bounding_box()
    area.tap(position={'x':r['width']/2,'y':r['height']*.6})
    shot(p,'tally-turn')
    now=p.evaluate("TJ().j5.bars")
    assert now[k]<old[k]
    p.tap('#tjleave');p.evaluate('tjJ5Start()')
    assert p.evaluate("TJ().j5.bars")==now
    print('Tally power board held a changed bar',old,now)
    p.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        tally(b);heat(b);b.close()
        print('PASS')
