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

def fuel(b):
    p=b.new_page(viewport={'width':1024,'height':768},has_touch=True,offline=True)
    p.set_default_timeout(6500)
    p.route('**/*',lambda r:r.fulfill(body=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8492/kis-demo/',timeout=45000)
    p.evaluate(setup)
    p.locator('#cadpick button').first.tap()
    p.tap('#skipintro');p.locator('#toy button').first.tap();p.wait_for_timeout(500)
    p.evaluate("startFuel()")
    shot(p,'kis-open')
    routes=p.evaluate('S.fuelFlight.routes')
    def element(selector):return p.locator('#fuelTrial '+selector)
    def decide(yes):element('#yes' if yes else '#no').tap()
    def number(n):
        element('#answer').fill(str(n));element('#answer').press('Enter')
    def select(i):element(f'[data-choice="{i}"]').tap()
    good=next(i for i,r in enumerate(routes) if sum(r['cost'][:2])<=100 and sum(r['cost'])<=100+r['add'])
    blocked=next(i for i,r in enumerate(routes) if sum(r['cost'][:2])>100)
    print('Routes',routes)
    select(good);shot(p,'kis-ask')
    r=routes[good];tank=100
    for leg,cost in enumerate(r['cost']):
        decide(True);element('#answer').wait_for()
        if leg==0:
            element('#answer').fill('23')
            shot(p,'kis-draft')
            element('#leave').tap();p.wait_for_timeout(500);p.evaluate('startFuel()')
            print('Restored',p.evaluate('S.fuelFlight.stage'),repr(element('#answer').input_value()))
            shot(p,'kis-resume')
        tank-=cost;number(tank)
        if leg==1:
            shot(p,'kis-pump')
            tank+=r['add'];number(tank)
    shot(p,'kis-land')
    print('After landing',element('#panel').inner_text().replace('\n',' '))
    decide(True);select(blocked);decide(True)
    tank=100-routes[blocked]['cost'][0]
    number(tank);shot(p,'kis-unreachable')
    decide(False);number(routes[blocked]['cost'][1]-tank)
    shot(p,'kis-short')
    print('After stopping',element('#panel').inner_text().replace('\n',' '))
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
    p.evaluate("TJ().asked12=true;tjGauges()")
    shot(p,'tally-open')
    reading=p.evaluate('STK[0][1]-tjWarm().tanks[0].need')
    p.evaluate("n=>{$('tjn').value=String(n);$('tjok').click()}",reading)
    shot(p,'tally-fill')
    assert p.evaluate('TJ().j12.readings[0]')==reading
    print('Tally checked the reading before the refill question',reading)
    p.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        tally(b);fuel(b);b.close()
        print('PASS')
