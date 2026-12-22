"""Check the public KIS development route with an isolated phone-sized guest."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import hashlib,time,subprocess,math,sys
url='https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/'
here=Path(__file__).resolve().parent
wanted=(here/'KIS-Cadet.html').read_bytes()
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium')
 upgrade=sys.argv[1:]==['--upgrade']
 local=len(sys.argv)==1 or upgrade
 prefix='offline' if local else 'live'
 if upgrade:
    prefix='upgrade'
    current=(here.parent/'2026-12-22-shield-test'/'KIS-Cadet.html').read_bytes()
 else:current=wanted
 for i in range(26):
    p=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
    if local:
        u='http://localhost:8964/flight/'
        p.route('**/*',lambda route:route.fulfill(body=current,content_type='text/html'))
        p.goto(u,wait_until='domcontentloaded',timeout=90000)
        break
    u=url+'?v='+sys.argv[1]
    body=subprocess.check_output(['curl','-fsSL','--retry','2',u])
    if body==wanted:
        p.goto(u,wait_until='domcontentloaded',timeout=90000)
        break
    print('pending',i,len(body),flush=True)
    p.close()
    time.sleep(10)
 else:raise AssertionError('Pages still pending')
 print('MATCH',u,len(current),hashlib.sha256(current).hexdigest(),flush=True)
 def tap(s):
    p.get_by_role('button',name=s,exact=True).tap(timeout=25000)
    p.wait_for_timeout(250)
 def photo(name):p.screenshot(path=here/f'{prefix}-{name}.jpg')
 def at(x,y):
    r=p.locator('.rm-stage').bounding_box()
    p.touchscreen.tap(r['x']+r['width']*x/2000,r['y']+r['height']*y/1125)
    p.locator('#cardrow [data-tb]').first.wait_for()
    p.wait_for_timeout(220)
 def words():return p.locator('#cardtext').inner_text()
 def jo():at(1240,292)
 def monitor():
    at(1468,350)
    assert p.evaluate("TS().x===1464 && TS().y===589"),p.evaluate("[TS().x,TS().y]")
    assert 'radio' in words() or 'safe' in words()
    print('PASS walked to monitor',words())
 def identity():
    at(1388,700)
    assert 'This is your ship.' in words(),words()
    assert 'Firefly' not in words()
    assert p.get_by_role('button',name='Help the Firefly',exact=True).count()==0
    photo('mine')
    tap('Leave')

 tap('Cadet 1');tap('Skip');tap('Later')
 p.wait_for_timeout(900)
 photo('dock')
 if upgrade:
    at(1388,700);tap('Help Shuttle 3')
 else:
    assert 'Tap Jo' in p.locator('#nextLead').inner_text()
    identity()
    at(1468,350)
    assert 'off' in words() and not p.locator('.rescue-pulse').count()
    tap('Leave')
    jo()
    assert 'out in space' in words(),words()
    photo('request')
    assert p.get_by_role('button',name='How can I help?',exact=True).is_disabled()
    tap('How can I help?')
    assert 'my computer' in words() and 'pilot training' in words()
    photo('training')
    if local:
        tap('Maybe later')
        assert 'Tap Jo' in p.locator('#nextLead').inner_text()
        identity();jo();tap('How can I help?')
    tap('Help the Firefly')
    assert 'monitor behind me' in words()
    photo('jo')
    tap('Got it')
    assert p.locator('.rescue-pulse').count()==1
    photo('glow')
    monitor()
    photo('pilot')
    if local:
        tap('Leave');p.reload(timeout=90000);p.wait_for_timeout(1400);monitor()
        assert 'radio' in words()
        print('PASS decline, return, accept, reload without starting over')
    print('PASS separate ship, Jo, computer and radio')
 tap('Repair shield')
 p.locator('.sr-dial').wait_for()
 print('PASS 390 x 844, Repair shield',p.locator('.sr').inner_text()[:220])
 p.screenshot(path=here/f'{prefix}-shuttle.jpg')
 def sector(i):
    rect=p.locator('.sr-dial').bounding_box()
    radius=min(rect['width']/420,rect['height']/400)*132
    angle=(i+.5)*math.tau/5
    p.touchscreen.tap(rect['x']+rect['width']/2+radius*math.sin(angle),
                      rect['y']+rect['height']/2-radius*math.cos(angle))
 def levels():return list(map(int,p.locator('.sr-level').all_text_contents()))
 start=levels()
 sector(start.index(min(start)))
 assert str(sum(start))+' units in all' in p.locator('.sr-context').inner_text()
 p.screenshot(path=here/f'{prefix}-total.jpg')
 for i in range(4):
    a=levels()
    sector(a.index(max(a)));sector(a.index(min(a)))
 tap('Call the pilot')
 assert 'We need full power' in p.locator('.sr-context').inner_text()
 p.screenshot(path=here/f'{prefix}-radio.jpg')
 tap('Check power')
 print('PASS correct total and pilot reply',sum(start),p.locator('.sr-context').inner_text())
 def digits(n):
    for k in str(n):p.locator(f'.sr [data-unit="{k}"]').tap()
 needed=int(p.locator('.sr-gauge strong').inner_text())-sum(start)
 digits(needed);tap('Get energy');tap('Enter a number');digits(needed//5);tap('Send energy')
 if upgrade:
    tap('Test shield')
    p.locator('.sr[data-step=tested]').wait_for()
    tap('Back to dock')
    p.wait_for_timeout(500)
    for _ in range(5):
        if not p.evaluate('READ.open'):break
        p.locator('#cardok').tap(timeout=12000)
        p.wait_for_timeout(310)
    p.locator('#gmqc-add').tap(timeout=25000)
    p.wait_for_timeout(1800)
    original=p.evaluate('S.cards')
    assert len(original)==1
    current=wanted
    p.reload(timeout=90000)
    p.wait_for_timeout(1500)
    identity();monitor()
    tap('Check shield')
    assert p.evaluate('S.cards')==original
    print('PASS previous guest to monitor and Check shield, same card')
 for label in (['Test again'] if upgrade else ['Test shield','Test again']):
    tap(label)
    p.locator('.sr-flight').first.wait_for(timeout=8000)
    assert p.locator('.sr-main').is_disabled()
    p.wait_for_timeout(1800)
    if label=='Test shield':p.screenshot(path=here/f'{prefix}-flight.jpg')
    p.locator('.sr[data-step=tested] .sr-main:enabled').wait_for(timeout=25000)
    assert p.locator('.sr-pass').count()==5
    assert 'The Firefly is safe' in p.locator('.sr-context').inner_text()
    print('PASS',label,'five marks, safe result',levels())
 assert not p.locator('.rescue-pulse').count()
 if upgrade:assert p.evaluate('S.cards')==original
 p.screenshot(path=here/f'{prefix}-held.jpg')
 b.close()
