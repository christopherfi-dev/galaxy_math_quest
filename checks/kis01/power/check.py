"""Exercise the isolated Power Bay design with Python Playwright and Chromium."""
from pathlib import Path
from itertools import permutations, combinations
from playwright.sync_api import sync_playwright
import shutil

HERE=Path(__file__).resolve().parent
html=(HERE/'index.html').read_text()

def journey(browser,width,height):
    page=browser.new_page(viewport=dict(width=width,height=height),has_touch=True)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    page.goto('http://localhost:8492/power-study/')
    e=page.evaluate
    tap=page.tap
    def job(n):tap(f'[data-job="{n}"]')
    def choose(n):tap(f'[data-cell="{n}"]')
    def check():tap('#try')
    def snap(name):
        assert not errors, errors
        assert e('document.documentElement.scrollWidth<=innerWidth')
        assert e('$("area").getBoundingClientRect().bottom<=innerHeight'), (name,width,e('$("area").getBoundingClientRect().bottom'))
        assert e('Array.from(document.querySelectorAll("button,input")).every(b=>!b.offsetWidth || (b.offsetHeight>=44 && b.offsetWidth>=44))')
        if (name,width) in [('bench',1024),('cells',390),('pump',390),('wires',1024),('done',390)]:
            page.screenshot(path=HERE/f'{name}.png')
    snap('bench')
    sets=e('sets')
    for n,(rack,up,down,goal) in enumerate(sets):
        options=e('wires')[n]
        choices=[list(a) for k in range(7) for a in combinations(options,k)]
        assert len([a for a in choices if sum(a)==goal])==1
        assert e('([n,xs])=>xs.map(x=>matches(n,3,x))',[n,choices])==[sum(a)==goal for a in choices]
        orders=list(permutations(rack))
        assert e('([n,xs])=>xs.map(x=>matches(n,0,x))',[n,orders])==[list(a)==sorted(rack) for a in orders]
        for i,(start,step) in enumerate([up,down],1):
            assert e('([n,i])=>Array.from({length:1000},(_,k)=>k).filter(k=>matches(n,i,String(k)))',[n,i])==[start+3*step]
    job(2)
    choose(400);choose(60);check()
    assert not e('state.steps[3].done')
    snap('wires')
    tap('#hint');tap('#back');page.reload();job(2)
    assert e('state.steps[3].help && state.steps[3].value.join()==="400,60"')
    choose(60);choose(6);check()
    assert e('state.steps[3].done && state.history[1].includes("Hint opened")')
    check()
    job(0)
    choose(450);choose(405);choose(504);check()
    assert not e('state.steps[0].done')
    tap('#undo');tap('#undo');tap('#undo')
    choose(405);tap('#back');page.reload();job(0)
    assert e('state.steps[0].value.join()==="405"')
    choose(450);choose(504);snap('cells');check();check()
    job(1)
    check()
    assert not e('state.steps[1].done')
    page.fill('input','23');check()
    assert not e('state.steps[1].done')
    page.fill('input','28');check();tap('#back');page.reload();job(1)
    assert e('state.active===2')
    page.fill('input','4');page.reload()
    assert page.input_value('input')=='4'
    page.fill('input','49');check()
    assert not e('state.steps[2].done')
    tap('#hint');snap('pump')
    page.fill('input','43');check();check()
    assert e('state.history.length===8 && state.steps.every(t=>t.done)')
    page.reload()
    snap('done')
    for n,(rack,up,down,goal) in enumerate(sets[1:],1):
        tap('#another')
        assert e('state.steps.every(t=>!t.done&&!t.help) && state.history.length')==8+(n-1)*4
        job(1)
        for start,step in (up,down):
            page.fill('input',str(start+step*3));check();check()
        job(0)
        for v in sorted(rack):choose(v)
        check();check()
        job(2)
        for digit,place in zip(str(goal),(100,10,1)):
            if int(digit):choose(int(digit)*place)
        check();check()
        assert e('state.steps.every(t=>t.done)')
    assert not errors,errors
    print(width,height,'OK')
    page.close()

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=shutil.which('chromium'))
    for size in [(1024,768),(768,1024),(390,760),(1180,745),(820,1180)]:
        journey(browser,*size)
    browser.close()
