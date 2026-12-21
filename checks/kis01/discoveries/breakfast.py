"""Exercise discovery order and remembered choices through touch controls."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright
from pack import pack

here=Path(__file__).resolve().parent
html=pack()
def journey(b,width,height,choice,early):
    p=b.new_page(viewport=dict(width=width,height=height),has_touch=True)
    errors=[]
    p.on('pageerror',lambda ex:errors.append(str(ex)))
    p.set_default_timeout(3700)
    p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8492/trial/')
    e=p.evaluate
    def spot(id):p.tap('#spot-'+id)
    def go(id):p.tap('[data-go="'+id+'"]')
    def press(text):p.get_by_role('button',name=text,exact=True).tap()
    def snap(name):
        assert not errors,errors
        assert e("document.documentElement.scrollWidth<=innerWidth")
        assert e("document.querySelector('nav').getBoundingClientRect().bottom<=innerHeight"),name
        if width==390:
            p.screenshot(path=here/(name+'.png'),clip=e("""()=>({x:0,y:0,width:innerWidth,height:Math.ceil(document.querySelector('main').getBoundingClientRect().height)})"""))
    def push():
        spot('loose');press('Push')
    def lamp():
        go('shield');spot('poster');press('Look behind it');press('Press');p.reload();go('dock')
    if early:
        go('mess');spot('bea');press('The parcel');press('Not now');p.reload()
        assert e('!s.mug&&!s.seenPhoto')
        spot('mine');press(choice);go('dock')
        push();press('Go down');assert e('s.room==="dock"&&!s.light')
        lamp();spot('loose')
    else:
        lamp();push()
    press('Go down');spot('trail');press('Follow the tracks')
    assert e("s.room==='store'&&!s.taken.badge")
    spot('curtain');press('Pull it back');spot('print');snap('chairs')
    press('Leave' if early else 'Take a copy')
    spot('chest');press('Leave');p.reload()
    assert e("s.seenPhoto&&!s.taken.badge&&!s.newPhoto")
    go('tunnel');go('dock')
    if early:
        spot('jo');press('The old photo');press('Who took the picture?')
    go('mess')
    if not early:
        spot('mine');press(choice)
    spot('mine');snap('mug');press('Yes, please');p.reload()
    assert e('s.full') and p.locator('#spot-mine ellipse').count()==1
    spot('mine');press('Drink the water')
    assert not e('s.full') and p.locator('#spot-mine ellipse').count()==0
    if early:spot('bea');press('The old photo')
    else:
        press('Bag');press('Photo copy');press('Use');spot('bea')
    press('Can I take your picture?');press('Maybe later');p.reload()
    assert e("s.mug") == choice and not e("s.newPhoto")
    spot('bea');press('The old photo');press('Can I take your picture?');press('Set the timer');snap('together')
    press('Old photo');press('New photo');go('dock');go('tunnel');go('store')
    p.reload();spot('print');press('New photo');spot('chest');press('Take')
    assert e('held("badge")&&s.newPhoto&&s.moved&&s.light')
    assert e('held("copy")')!=early
    go('tunnel');go('dock');go('mess')
    if early:spot('photo');press('Rotate the photo')
    go('survey');spot('sample');press('Tilt the jar');press('Back')
    press('Ask Sal');press('See the shore');press('Back');press('Leave a note')
    press('Are there trees?');go('mess');spot('photo');p.reload();go('survey');spot('sample')
    assert e('s.report==="Are there trees?"&&s.aerial')
    press('Change my note');press('Can we test another spot?');p.reload()
    assert e('s.report==="Can we test another spot?"&&s.newPhoto')
    assert not errors,errors
    p.close()
    print(width,choice,'early breakfast' if early else 'late breakfast','OK')
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for args in [(390,760,'Fish',True),(1024,768,'Sun',False),(768,1024,'Rocket',True)]:
        journey(b,*args)
    b.close()
