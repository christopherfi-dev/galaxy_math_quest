"""Touch the isolated reward guest using its own save. No account or network."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import argparse, shutil

def play(p,opts,w,h):
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    p.route('**/*',lambda route:route.fulfill(path=opts.html.resolve()) if route.request.resource_type=='document' else route.abort())
    p.set_default_timeout(5000)
    p.goto('http://localhost:8964/shield-draw/')
    panel=p.locator('#coach')
    def stage(value):
        if value=='reveal':
            panel.locator('#pvcard').wait_for(timeout=8000)
            assert panel.locator('.pvc').count()==4
            assert panel.locator('#pvbig').evaluate('b=>Number(b.style.opacity)>0')==p.evaluate('S.kisShield.choice.i===3')
        assert not errors,errors
        assert panel.get_attribute('data-stage')==value,panel.inner_text()
        assert panel.evaluate('(d)=>d.scrollWidth<=d.clientWidth+1 && d.scrollHeight<=d.clientHeight+1'),(value,w,h)
        if opts.out:
            opts.out.mkdir(exist_ok=True,parents=True)
            p.screenshot(path=opts.out/f'{w}-{value}.jpg',quality=88)
    def hit(kind,key):
        panel.locator(f'[data-{kind}="{key}"]').tap()
        assert not errors,errors
    def act(key):hit('coach',key)
    def lesson(key):hit('action',key)
    def enter(n):
        for digit in str(n):hit('key',digit)
    def again():
        panel.wait_for(state='detached')
        p.locator('#again').tap()
    def colours():
        return panel.locator('[data-token]').evaluate_all('list=>list.map(el=>el.dataset.token)')
    stage('choose')
    initial=colours()
    assert [initial.count(str(i)) for i in range(4)]==[2,4,2,2]
    for i in range(4):
        hit('shield',i)
        assert not p.evaluate('S.kisShield.choice')
    act('challenge')
    lesson('hint');lesson('leave')
    assert colours()==initial
    act('safe');stage('reveal')
    assert p.evaluate('S.kisShield.choice')==dict(i=1,how='safe')
    act('later');again()
    act('challenge');stage('lesson')
    enter(2)
    assert panel.locator('[data-field=total]').get_attribute('aria-pressed')=='true'
    lesson('erase')
    assert panel.locator('[data-field=gold] strong').inner_text()=='?'
    enter(11);lesson('check')
    assert 'Gold again' in panel.inner_text()
    enter(2);lesson('check')
    assert 'Total again' in panel.inner_text()
    assert panel.locator('[data-field="total"] strong').inner_text()=='?'
    assert panel.locator('[data-field="gold"] strong').inner_text()=='2'
    enter(10);lesson('check')
    assert colours().count('gold')==2 and colours().count('red')==2
    assert '20%' in panel.locator('.chance-equation').inner_text()
    if opts.out:p.screenshot(path=opts.out/f'{w}-example.jpg',quality=88)
    lesson('turn')
    assert colours().count('gold')==4 and colours().count('red')==0
    p.wait_for_timeout(750)
    assert '20%' in panel.inner_text() and '40%' not in panel.inner_text()
    assert 'Before' in panel.locator('.chance-equation').inner_text()
    if opts.out:p.screenshot(path=opts.out/f'{w}-percent.jpg',quality=88)
    enter(4);lesson('check');lesson('hint')
    assert not p.evaluate('S.kisGoldLesson')
    enter(40);lesson('check')
    stage('choose')
    assert '40%' in panel.inner_text()
    assert 'No red left!' in panel.inner_text() and 'weaker' not in panel.inner_text()
    assert colours()==['3' if x=='0' else x for x in initial]
    assert not panel.locator('[data-coach="challenge"]').count()
    p.reload()
    assert colours().count('3')==4
    act('draw')
    p.wait_for_timeout(900)
    if opts.out:p.screenshot(path=opts.out/f'{w}-spin.jpg',quality=88)
    stage('reveal')
    choice=p.evaluate('S.kisShield.choice')
    assert choice['i']>0 and choice['how']=='draw' and not p.evaluate('S.pv.Shield')
    p.reload();stage('reveal')
    assert choice==p.evaluate('S.kisShield.choice')
    act('add');stage('added')
    p.reload();stage('added')
    assert p.evaluate('S.pv.Shield')==dict(**choice,n=1)
    act('done');again()
    assert colours()==initial
    act('draw')
    assert p.evaluate('S.kisShield.bag')==[2,4,2,2] and not p.evaluate('S.kisGoldLesson')
    assert p.evaluate('Object.keys(localStorage)')==['kis-rae-practice-01']
    print('PASS',w,h,'four previews, leave, Standard, retries, 20%, changed tokens, 40%, reloads, installed, fresh draw, isolated storage')

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('html',type=Path)
    parser.add_argument('--out',type=Path)
    opt=parser.parse_args()
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        for w,h in [(390,615),(320,568),(768,1024),(1024,768)]:
            p=b.new_page(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,offline=True)
            play(p,opt,w,h)
            p.close()
        b.close()
