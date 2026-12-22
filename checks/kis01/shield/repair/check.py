"""Touch the same visible numbers that a player sees, without setting game state."""
import argparse,math,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

def check(browser,opts,w,h):
    p=browser.new_page(viewport=dict(width=w,height=h),has_touch=True,is_mobile=True,offline=True)
    p.set_default_timeout(9000)
    p.route('**/*',lambda r:r.fulfill(path=opts.html.resolve(),content_type='text/html') if r.request.resource_type=='document' else r.abort())
    errors=[]
    p.on('pageerror',lambda ex:errors.append(str(ex)))
    def snap(stage):
        assert not errors,errors
        size=p.evaluate("""()=>{
          const root=document.querySelector('#closeLook'),b=root.getBoundingClientRect();
          const controls=[...root.querySelectorAll('button')].filter(el=>el.offsetWidth);
          return [root.scrollWidth-root.clientWidth,root.scrollHeight-root.clientHeight,
            b.right-innerWidth,b.bottom-innerHeight,Math.min(...controls.map(el=>el.offsetWidth)),
            Math.min(...controls.map(el=>el.offsetHeight))];
        }""")
        if w in (390,1024) or stage in ('start','order','extra','tested','choice','tapping','uneven','three'):
            p.screenshot(path=opts.out/f'{w}-{stage}.jpg',quality=90)
        if max(size[:4])>1 or min(size[4:])<44:
            print('BAD FIT',w,stage,size)
            fits.append((w,stage))
    def levels():return [int(x) for x in p.locator('.sr-level').all_text_contents()]
    def press(i):
        b=p.locator('.sr-dial').bounding_box()
        a=(i+.5)*math.tau/5
        r=min(b['width']/420,b['height']/400)*132
        p.touchscreen.tap(round(b['x']+b['width']/2+r*math.sin(a)),round(b['y']+b['height']/2-r*math.cos(a)))
    def number(n):
        for k in str(n):p.locator(f'[data-unit="{k}"]').tap()
    def action():p.locator('.sr-main').tap()
    def phase():return p.locator('.sr').get_attribute('data-step')
    def hint():p.locator('.sr-help').tap()
    def button(label):p.get_by_role('button',name=label,exact=True).tap()
    def groups():return [int(x) for x in p.locator('.sr-plus').all_text_contents()]
    def left(n):
        assert not p.locator('.sr-gauge').is_visible()
        assert p.locator('.sr-stock strong').inner_text()==str(n)+' left'
        assert p.locator('.sr-dot').count()==35-n
        assert levels()==[12]*5 and sum(groups())==35-n
    def manual():
        snap('choice');button('Tap to share');left(35);snap('tapping')
        first=p.locator('.sr-dial').bounding_box()
        press(0);press(1);press(0);left(32);snap('three')
        assert groups()==[2,1,0,0,0]
        action();left(32);snap('unfinished')
        assert '32 left' in p.locator('.sr-feedback').inner_text()
        if w in (390,1024):
            hint();snap('dots-help');action();left(32)
            p.reload();assert groups()==[2,1,0,0,0]
            button('Enter a number');number(6);action()
            assert 'still have 5' in p.locator('.sr-feedback').inner_text()
            button('Tap to share');left(32);button('Enter a number')
            assert p.locator('output').inner_text()=='6'
            button('Tap to share');assert groups()==[2,1,0,0,0]
        button('Take 1 back');press(4);left(32);snap('empty')
        press(1);left(33)
        if w in (390,1024):
            for i,n in enumerate([6,6,7,7,7]):
                for _ in range(n):press(i)
            assert groups()==[8,6,7,7,7]
            left(0);action();snap('uneven')
            assert phase()=='share'
            button('Take 1 back');press(0);left(1);press(1)
            assert groups()==[7]*5
            left(0);snap('matched')
            assert p.locator('.sr-dial').bounding_box()==first
            action();assert phase()=='fixed' and levels()==[19]*5
            action();p.locator('.sr[data-step=tested]').wait_for(timeout=15000);action()
            assert phase()=='share'
        else:
            button('Enter a number');number(7);action()
            assert phase()=='fixed' and levels()==[19]*5
        print('PASS sharing choices and correction',w,h)
    p.goto('http://localhost:8937/shield/#share')
    p.wait_for_function("document.querySelector('.sr')?.dataset.step==='share'")
    manual()
    p.goto('http://localhost:8937/shield/?full')
    p.wait_for_function("document.querySelector('.sr')?.dataset.step==='find'")
    snap('start')
    assert phase()=='find' and levels()==[14,12,8,14,12]
    if w in (390,1024):
        press(1);assert phase()=='find';snap('wrong')
        hint();snap('find-help');action()
    press(levels().index(min(levels())))
    assert phase()=='balance'
    snap('balance')
    press(0);snap('selected')
    if w in (390,1024):
        p.reload()
        assert p.locator('.chosen').count()==1
        action();press(2);press(3)
        assert levels()==[14,12,7,15,12]
        action();assert levels()==[14,12,8,14,12]
        hint();snap('move-help');action()
        press(0)
    press(2);snap('moved')
    assert p.locator('.sr-changes span').all_text_contents()==['14 − 1 = 13','8 + 1 = 9']
    for _ in range(3):
        a=levels()
        assert sum(a)==60
        press(a.index(max(a)));press(a.index(min(a)))
    assert phase()=='report'
    snap('report');button('Call the pilot')
    assert phase()=='radio'
    snap('radio');button('Check power')
    assert phase()=='order' and levels()==[12]*5
    snap('order')
    if w in (390,1024):
        number(30);action();assert phase()=='order';snap('low')
        hint();snap('order-help');action()
        number(3);p.reload();assert p.locator('output').inner_text()=='3';number(5)
    else:number(35)
    action();assert phase()=='share' and levels()==[12]*5
    snap('after-35');button('Enter a number');snap('share');number(19);action();snap('extra')
    assert phase()=='share' and '19 is full' in p.locator('.sr-feedback').inner_text()
    if w in (390,1024):
        hint();snap('share-help');action();number(6);action()
        assert 'still have 5' in p.locator('.sr-feedback').inner_text()
    number(7);action();p.wait_for_timeout(690)
    assert phase()=='fixed' and levels()==[19]*5 and p.locator('.sr-gauge b').inner_text()=='95'
    assert '5 × 7 = 35' in p.locator('.sr-result').inner_text()
    snap('fixed');action();p.locator('.sr[data-step=tested]').wait_for(timeout=15000);snap('tested')
    p.reload();assert phase()=='tested' and levels()==[19]*5
    action();assert phase()=='find' and sum(levels())==60
    print('PASS repair, test, reload and replay',w,h)
    p.close()

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('html',type=Path)
    parser.add_argument('out',type=Path)
    opts=parser.parse_args()
    opts.out.mkdir(exist_ok=True,parents=True)
    fits=[]
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        for w,h in [(844,390),(390,844),(1024,768),(768,1024),(375,667),(320,568)]:
            check(b,opts,w,h)
        b.close()
    assert not fits,fits
    print('PASS visible controls at least 44 px, no scrolling or overflow')
