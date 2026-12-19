"""Touch the picture story, including refusals and interruptions. No class APIs."""
from itertools import combinations
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright
from pack import pack

here=Path(__file__).resolve().parent
html=pack()

def run(browser,width,height):
    p=browser.new_page(viewport={'width':width,'height':height},has_touch=True)
    p.set_default_timeout(5000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8492/story/')
    e=p.evaluate
    tap=p.tap
    def press(label):
        p.get_by_role('button',name=label,exact=True).tap()
    def spot(k):tap('#spot-'+k)
    def go(k):
        tap('[data-go="'+k+'"]')
        assert e('s.room')==k
    def use(k,t):
        tap('#bag');press(k);press('Use');spot(t)
    def snap(k):
        assert not errors,errors
        assert e("document.documentElement.scrollWidth<=innerWidth"),k
        assert e("document.querySelector('nav').getBoundingClientRect().bottom<=innerHeight"),k
        if width in (390,1024):
            p.screenshot(path=here/(k+'-'+str(width)+'.png'),clip=e("""()=>{
               const r=document.querySelector('main').getBoundingClientRect();
               return {x:r.x,y:0,width:r.width,height:Math.ceil(r.height)}
            }"""))
    assert e('Object.keys(jobs).length===15 && Object.keys(names).length===12')
    assert e('Object.entries(jobs).every(([id,[part]])=>Object.values(views).flat().filter(x=>x[0]===id).length===1&&Object.values(jobs).filter(j=>j[0]===part).length===3)')
    tap('#map');snap('map')
    assert e("document.querySelectorAll('#deck div').length===9&&!document.body.innerText.includes('Trophy Room')")
    assert e("world.deck().find(c=>c.id==='nav').width===2")
    go('nav');tap('[data-go="power"]');assert e("s.room==='nav'")
    go('launch');spot('door');assert e("!s.unlocked")
    spot('drones')
    numbers=e('s.cannon.nums')
    assert len(numbers)==len(set(numbers))==36 and all(1<=n<=999 for n in numbers)
    odds=[i for i,n in enumerate(numbers) if n%2]
    assert len(odds)==16
    def switch(i):p.locator('#numbers button').nth(i).tap()
    switch(odds[0])
    extra=next(i for i,n in enumerate(numbers) if not n%2)
    switch(extra)
    press('Try the lock')
    assert '1 even number is on' in p.inner_text('#msg') and '15 odd' in p.inner_text('#msg')
    press('Back to Launch Bay');p.reload();spot('drones')
    assert e('s.cannon.nums')==numbers and e('s.cannon.lit')==[odds[0],extra]
    switch(extra)
    for i in odds[1:]:switch(i)
    press('Try the lock')
    assert e("s.cannon.open&&!s.unlocked") and p.locator('#numbers [aria-pressed=true]').count()==12
    assert e("document.documentElement.scrollWidth<=innerWidth")
    assert e("document.querySelector('nav').getBoundingClientRect().bottom<=innerHeight")
    p.reload();spot('drones')
    assert p.locator('#numbers button:disabled').count()==36
    press('Back to Launch Bay')
    go('survey');spot('kit');press('Can I see?')
    assert p.locator('#actions svg').count()==1
    spot('kit');press('What’s for lunch?');snap('lunch')
    go('mess');spot('fridge');snap('mustard');press('No, leave it');p.reload()
    assert e('s.cold&&!held("mustard")')
    spot('fridge');press('Yes, take it')
    p.reload()
    spot('fridge')
    assert e("s.pocket.filter(k=>k==='mustard').length===1")
    assert p.get_by_role('button',name='Yes, take it',exact=True).count()==0
    go('survey');use('Mustard','kit');press('Not now');assert e("held('mustard')")
    use('Mustard','kit');press('Share');press('Leave');p.reload()
    assert e("!held('mustard')&&s.shared&&!held('string')")
    spot('parcel');press('Take')
    go('mess');go('dock');spot('locker');p.fill('input','8');press('Open')
    assert e('!s.open')
    spot('note');spot('locker');p.fill('input','9');press('Open');press('Leave')
    p.reload();spot('locker');press('Take')
    go('shield');use('Magnet','well');snap('short')
    assert e("!s.raised&&!held('key')")
    use('String','well');use('Magnet','grate');press('Leave')
    p.reload();spot('grate');press('Take')
    go('dock');go('nav');use('Key card','drawer');press('Take')
    go('launch');use('Star chart','console')
    assert e("s.scanned&&!s.tied&&!s.unlocked&&held('chart')")
    use('Key card','door');assert e('!s.unlocked')
    tap('#bag');press('String');press('Join with…');press('Key card')
    assert e("!s.tied&&held('string')&&held('card')")
    tap('#bag');press('String');press('Join with…');press('Magnet')
    p.reload();tap('#bag');press('Magnet on string');press('Untie')
    tap('#bag');press('Magnet');press('Join with…');press('String')
    go('survey');go('mess');go('engine');go('shield')
    use('Magnet on string','well');press('Leave');p.reload()
    spot('well');press('Take');assert e("s.raised&&held('key')")
    go('dock');go('nav');go('launch');use('Steel key','door');press('Leave')
    p.reload();go('club');snap('club')
    spot('frame');press('Turn it over');spot('shore');press('Turn it over')
    spot('lost');press('Leave');p.reload()
    spot('lost');press('Turn it over');press('Take')
    assert e("held('keepsake')&&!s.gift&&!document.getElementById('spot-lost')")
    go('launch');go('survey');use('Moon card','kit')
    assert e("held('keepsake')&&!s.gift")
    go('mess');go('dock');use('Moon card','jo');p.reload()
    assert e("held('keepsake')&&!s.gift")
    use('Moon card','jo');press('Give it back');press('Tell me about it');snap('offer')
    press('Keep it, Jo');p.reload()
    assert e("world.at('jo').thing==='keepsake'&&!held('keepsake')&&!s.gift")
    spot('jo');press('Tell me about it');press('Yes, please');p.reload()
    use('Moon card','jo');assert e("s.gift&&!world.at('jo')&&s.pocket.filter(k=>k==='keepsake').length===1")
    tap('#map');assert e("document.querySelectorAll('#deck div').length===10")
    assert e("document.documentElement.scrollWidth<=innerWidth")
    tap('#reset');press('Start fresh');p.wait_for_function("s.room==='dock'&&!s.shared")
    # A child can leave for Power without finding any item or speaking to anyone.
    go('nav');spot('cargo')
    for i in [5,7,0,1,2,6,8]:p.locator('#load button').nth(i).tap()
    p.fill('input','27');press('Weigh');assert e('!s.loaded')
    press('Leave');p.reload();spot('cargo')
    assert e("s.total==='27'&&s.load.length===7")
    for i in [1,2,3,4,5,6,7,8,9,10,0]:
        if e('i=>s.load.includes(i)',i):p.locator('#load button').nth(i).tap()
    valid=[c for c in combinations(range(11),7) if 5 in c and 7 in c and sum([3,7,5,6,4,4,2,4,2,3,3][i] for i in c)==30]
    assert len(valid)==11
    for i in valid[0]:p.locator('#load button').nth(i).tap()
    p.fill('input','30');press('Weigh');go('power');p.reload()
    assert e("s.loaded&&s.pocket.length===0&&!s.shared&&!s.gift")
    go('nav');go('dock');go('shield');go('weapons');go('shield')
    # Try the optional mystery in the opposite order without the food exchange.
    go('dock');spot('locker');p.fill('input','9');press('Open');press('Take')
    go('shield');use('Magnet','well');press('Leave')
    go('dock');go('mess');go('survey');spot('parcel');press('Ask about the knot')
    press('Can I have the string?');press('Leave');p.reload();spot('parcel');press('Take')
    assert e("held('string')&&!s.shared&&!s.taken.mustard")
    tap('#bag');press('Magnet');press('Join with…');press('String')
    go('mess');go('dock');go('shield');use('Magnet on string','well');press('Look at the key');press('Take')
    go('dock');go('nav');go('launch');use('Steel key','door');press('Go in')
    assert e("s.room==='club'&&!s.shared&&!s.scanned&&!s.taken.card")
    go('launch');go('survey');go('mess');spot('fridge');press('Yes, take it')
    def first_item():
        tap('#bag')
        label=p.locator('#actions button').first.inner_text()
        press('Close')
        return label
    assert first_item()=='Magnet on string'
    go('survey');spot('kit')
    assert first_item()=='Magnet on string'
    spot('kit');press('What’s for lunch?');p.reload()
    assert first_item()=='Mustard'
    use('Mustard','kit');press('Share')
    assert e("s.shared&&s.pocket.filter(k=>k==='string').length===1")
    assert not errors,errors
    p.close()
    print(width,height,'OK')
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for size in [(390,760),(1024,768),(768,1024)]:
        run(b,*size)
    b.close()
