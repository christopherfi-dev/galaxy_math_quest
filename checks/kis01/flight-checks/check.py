"""Offline touch journeys and response checks for the proposed practice activities."""
from pathlib import Path
from itertools import product
import shutil
from playwright.sync_api import sync_playwright

HERE=Path(__file__).resolve().parent
html=(HERE/'index.html').read_text()

def run(browser,width,height):
    p=browser.new_page(viewport=dict(width=width,height=height),has_touch=True)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8492/study/')
    e=p.evaluate
    tap=p.tap
    p.set_default_timeout(3000)
    def bay(n):tap(f'[data-bay="{n}"]')
    def pick(n):tap(f'[data-pick="{n}"]')
    def move(n):tap(f'[data-sector="{n}"]')
    def answer(n):
        p.fill('#ans',str(n))
        tap('#action')
    def snap(name):
        assert not errors,errors
        assert e('document.documentElement.scrollWidth<=innerWidth')
        assert e('document.querySelector("section").getBoundingClientRect().bottom<=innerHeight'),(width,name,e('document.querySelector("section").getBoundingClientRect().bottom'))
        assert e('Array.from(document.querySelectorAll("button,input")).every(b=>!b.offsetWidth||(b.offsetHeight>=44&&b.offsetWidth>=44))')
        if (name,width) in [('rocks',1024),('balance',390),('pipes',390),('targets',390),('tank',390),('clear',1024)]:
            p.screenshot(path=HERE/(name+'.png'))
    sets=e('flights')
    if width==1024:
        assert sorted(f['width'] for f in sets)==[2,3,5,10]
        for i,f in enumerate(sets):
            groups=f['rows']-1
            extras=f['width']
            a,b,c=f['fuel']
            candidates=[]
            def add(bay,step,choice,extra,expected):
                candidates.append([bay,step,choice,extra,[] if expected is None else [expected]])
            add(0,0,0,[],f['rows']*extras)
            for parts in product(range(extras+1),repeat=groups):
                if sum(parts)<=extras:
                    add(0,1,0,parts,extras+parts[0] if sum(parts)==extras and len(set(parts))==1 else None)
            bars=f['bars']
            for k,h in enumerate(bars):
                add(1,0,k+1,[],(h-min(bars))*f['scale'] if h==max(bars) else None)
            good=[]
            for k in range(1,10):
                total=f['score']+k
                ok=32<=total<=40 and total%2==0
                if ok:good.append(k)
                add(2,0,k,[],total//2 if ok else None)
            assert len(good)>1
            add(3,0,0,[],a+b)
            add(3,1,0,[],a+b-c)
            assert e('''([i,tests])=>tests.every(([bay,step,pick,extra,want])=>{
                const out=[];
                for(let n=0;n<=999;n++)if(!result(bay,flights[i],{step,pick,extra,num:String(n)}))out.push(n);
                return JSON.stringify(out)===JSON.stringify(want);
            })''',[i,candidates])
            print(i+1,len(candidates),'cases, targets',good)
    snap('rocks')
    answer(3)
    assert 'one row' in p.inner_text('#msg')
    tap('#help')
    answer(12)
    assert e('s.history[1].includes("Hint opened")&&!job().help')
    move(0);move(0);move(2);answer(4)
    assert 'more power' in p.inner_text('#msg')
    tap('#remove');move(0);move(1)
    bay(1);pick(2);answer(3)
    assert 'blocks' in p.inner_text('#msg')
    snap('pipes')
    bay(2);pick(6);answer(16)
    assert 'no partner' in p.inner_text('#msg')
    pick(7);p.fill('#ans','17')
    snap('targets')
    bay(3);answer(59)
    assert e('job().step===1')
    snap('tank')
    p.reload()
    assert e('s.bay===3&&job().step===1')
    answer(36)
    bay(0);assert e('job().extra.join()==="1,1,0"')
    snap('balance')
    move(2);answer(4)
    bay(2);assert e('job().pick===7&&job().num==="17"')
    tap('#action')
    bay(1);assert e('job().pick===2&&job().num==="3"')
    answer(6)
    assert e('s.jobs.every(j=>j.done)')
    snap('clear')
    if len(sets)>1:
        for i,f in enumerate(sets[1:],1):
            tap('#next')
            assert e('s.n')==i
            bay(3)
            a,b,c=f['fuel']
            answer(a+b);answer(a+b-c)
            bay(1);bars=f['bars']
            pick(bars.index(max(bars))+1);answer((max(bars)-min(bars))*f['scale'])
            bay(2)
            target=next(k for k in range(1,10) if 32<=k+f['score']<=40 and (k+f['score'])%2==0)
            pick(target);answer((target+f['score'])//2)
            bay(0)
            snap('wave')
            answer(f['rows']*f['width'])
            for k in range(f['width']):move(k%(f['rows']-1))
            snap('filled')
            answer(f['width']*f['rows']//(f['rows']-1))
            assert e('s.jobs.every(j=>j.done)')
    assert not errors,errors
    print(width,height,'passed')
    p.close()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for size in [(1024,768),(390,760),(768,1024),(1180,745),(820,1180)]:
        run(browser,*size)
    browser.close()
