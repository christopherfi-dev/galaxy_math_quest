"""KIS-02/03 isolated client regression. Python 3 + Playwright, no external requests.
From a checkout run python3 path/to/credit.py docs/next/index.html
Synthetic cadet, generated submissions and direct task setup. No real codes or accounts.
"""
from pathlib import Path
import os
import sys
from playwright.sync_api import sync_playwright

source = Path(sys.argv[1] if len(sys.argv) > 1 else 'docs/next/index.html')
doc = source.read_text(encoding='utf-8')
errors = []

with sync_playwright() as pw:
    opts = {}
    exe = os.environ.get('CHROMIUM', '/usr/bin/chromium')
    if Path(exe).exists():
        opts['executable_path'] = exe
    browser = pw.chromium.launch(**opts)
    print('Chromium', browser.version, source, flush=True)

    def fresh():
        page = browser.new_page(viewport={'width': 1180, 'height': 745}, has_touch=True,
                                service_workers='block')
        page.set_default_timeout(6500)
        page.route('**/*', lambda r: r.fulfill(body=doc, content_type='text/html')
                   if r.request.resource_type == 'document' else r.abort())
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto('http://localhost/next/', wait_until='domcontentloaded')
        page.evaluate("""() => { closeToy(); S.mode='station'; S.storyTold=true;
          S.cadetAsked=true; S.room='nav'; S.seen=['dock','nav','shield'];
          S.seed=1; P.x=S.x=28; P.y=S.y=9; save(); }""")
        return page

    def reload():
        page.reload(wait_until='domcontentloaded')
        page.wait_for_function("() => typeof S==='object' && !!S && S.mode==='station'")

    def state(job):
        return page.evaluate("""id=>[!!S.done[id], !!(S.slog||{})[id],
          S.cards.filter(c=>c.task===id).length,
          S.log.filter(l=>l.what===TASKS.find(t=>t[0]===id)[2]).length]""", job)

    def check(job):
        got = state(job)
        assert got == [True, True, 1, 1], (job, got, errors)

    def answer(x):
        page.locator('#ans').fill(str(x))
        page.evaluate("()=>$('try').click()")

    recipes = {
        'fuel': """() => { S.seed=1337; startFuel(); const f=S.fuelP;
          document.querySelectorAll('.fueldays input').forEach(a=>{
            a.value=(a.dataset.k==='r'?f.R1:f.R2)[+a.dataset.i]; a.dispatchEvent(new Event('input')); });
          $(f.best==='moon'?'wm':'wr').click(); }""",
        'cargo': """() => { S.done.fuel=S.done.hop=true;
          const ids=Array.from({length:2048},(_,m)=>CARGO.map((_,k)=>k).filter(k=>m&1<<k))
            .find(a=>a.length===7&&CARGO_NEED.every(k=>a.includes(k))&&a.reduce((n,k)=>n+CARGO[k][1],0)===30);
          S.cargoPick=ids; startCargo(); if (widget.on.size!==7) throw Error('Old load lost');
          $('ans').value='30'; }""",
        'drones': """() => { startDrones(); const c=S.wcode;
          c.lit=c.nums.map((n,i)=>n%2?i:-1).filter(i=>i>=0); }""",
        'hop': """() => { startHop(); const r=S.hopR;
          document.querySelectorAll('.hopdays input').forEach(a=>{
             a.value=r.pts[+a.dataset.d+1][+a.dataset.k]; a.dispatchEvent(new Event('input')); });
          widget.trail.push(r.end); }""",
    }
    for job, setup in recipes.items():
        page = fresh()
        page.evaluate(setup)
        page.locator('#try').tap()
        check(job)
        page.evaluate("()=>$('try').click()")
        page.wait_for_timeout(300)
        page.locator('#leave').tap()
        reload()
        check(job)
        if job == 'cargo':
            assert page.evaluate("""()=>S.parts.includes('Navigation') && loaded().length===7
                && !!path(28,9,(x,y)=>G[y][x].room==='power')""")
        page.close()
        print('PASS', job, 'accepted once after double submit, Leave and reload', flush=True)

    page = fresh()
    page.evaluate("()=>startGrid()")
    for v in [12,6,0,4]:
        answer(v)
    page.evaluate("()=>{$('hxshow').click(); $('hxleave').click()}")
    reload()
    assert page.evaluate("()=>{startGrid();return [widget.hits,widget.g,widget.e]}") == [2,3,4]
    for value in ['-2','2.','x2','2e0','2 ','00002','']:
        answer(value)
        assert not state('grid')[0] and page.input_value('#ans') == value
    answer(2)
    check('grid')
    assert page.evaluate("()=>[S.log.at(-1).tries,S.log.at(-1).misses,S.log.at(-1).example]") == [5,2,True]
    page.close()
    print('PASS grid step, missed checks, help, reload and complete numeric entries', flush=True)

    page = fresh()
    page.evaluate(recipes['fuel'])
    page.evaluate("""()=>{const x=document.querySelector('.fueldays input'); x.value='999';
        x.dispatchEvent(new Event('input')); $('try').click(); $('hxshow').click(); $('hxleave').click()}""")
    reload()
    page.evaluate(recipes['fuel'])
    page.evaluate("()=>$('try').click()")
    check('fuel')
    assert page.evaluate("()=>[S.log[0].tries,S.log[0].misses,S.log[0].example]") == [2,1,True]
    page.close()
    print('PASS fuel correction after example and reload', flush=True)

    page = fresh()
    values = page.evaluate("()=>{S.seed=8;makeGems();startCore();return S.gemCount}")
    for i,n in enumerate(values):
        page.fill('#g'+str(i),str(n if i else (n+1)%10))
    page.evaluate("()=>{$('try').click();$('leave').click()}")
    reload()
    page.evaluate("()=>startCore()")
    page.fill('#g0', str(values[0])+'x')
    page.evaluate("()=>$('try').click()")
    assert not state('core')[0]
    page.fill('#g0', str(values[0]))
    page.evaluate("()=>$('try').click()")
    check('core')
    assert page.evaluate("()=>[S.log[0].tries,S.log[0].misses,S.log[0].example]") == [2,1,False]
    page.close()
    print('PASS core miss survives immediate Leave and reload', flush=True)

    page = fresh()
    for i in [1,2]:
        assert page.evaluate("()=>{startBlocks();return S.emp.r}") == i
        answer(page.evaluate("()=>empVal(S.emp.store)"))
        page.evaluate("""()=>{const E=S.emp, split=n=>({h:Math.floor(n/100),t:Math.floor(n/10)%10,o:n%10});
          E.store=split(empVal(E.store)-E.need); E.bin=split(E.need); $('try').click()}""")
        reload()
    check('blocks')
    page.close()
    print('PASS both emergency transitions survive immediate reload', flush=True)

    page = fresh()
    page.evaluate("""()=>{startSlip('calib'); taskWon('calib','Real-life task',1,0,'Checked.');
        taskWon('calib','Real-life task',1,0,'Checked.')}""")
    check('calib')
    assert page.evaluate("()=>S.log[0].result") == 'Teacher confirmed'
    page.close()
    browser.close()
    assert not errors, errors
    print('PASS teacher-confirmed report and duplicate award guard, no browser errors')
