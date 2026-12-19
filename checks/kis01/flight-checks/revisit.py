"""Reopen one unfinished checkpoint in each of the 15 original KIS 07 jobs.
Runs only against the pinned guest in an isolated local browser. No live accounts.
"""
from pathlib import Path
import hashlib, shutil, subprocess, sys
from playwright.sync_api import sync_playwright

pin='048902c80877b107cdb98a1eea1c03495ba662db'
trial='--trial' in sys.argv
args=[a for a in sys.argv[1:] if a!='--trial']
guest=(Path(args[0]).read_bytes() if args else
       subprocess.check_output(['git','show',pin+':docs/kis-demo/index.html'],cwd=Path(__file__).resolve().parent))
assert hashlib.sha1(b'blob %d\0' % len(guest)+guest).hexdigest()=='3e02d0579738851a03fb54b1d52c1561b3bbfcb8'

if trial:
    from rehearsal import rehearse
    guest=rehearse(guest)

# Each probe opens the original activity handler directly after normal guest setup.
# Snapshot just the work being tested rather than the transient widget.
cases=[
('battle','startBattle()', "answer(widget.r*widget.c)", '[widget.hits,widget.r,widget.c]','widget.hits===1'),
('grid','startGrid()', "answer(widget.g*widget.e)", '[widget.hits,widget.g,widget.e]','widget.hits===1'),
('calib',"S.calibSaw=true;olStart('calib')", "fill('#ans','6');$('olput').click();widget.tapMat(0)", "[S.tok,widget.put[0],$('ans').value,$('olput').ariaPressed]","widget.put[0]===1"),
('core','startCore()',"""click('[data-socket]');fill('#g0','3')""","[S.gemCount,S.gemMarks,$('g0').value]", "S.gemMarks.length===1&&$('g0').value==='3'"),
('species','startSpecies()',"""click('#pic [data-t]')""",'[S.spec.cnt,S.spec.h]','S.spec.h.some(Boolean)'),
('starmap',"olStart('starmap')","widget.paint(0)",'[S.sm.k[0],widget.sky[0]]','S.sm.k[0]===0'),
('drones','startDrones()',"""WCV.forEach(i=>click('[data-c="'+i+'"]'));$('try').click()""",'[S.wcode.nums,S.wcode.lit]',"S.wcode.lit.length===12&&!S.done.drones&&S.wcode.nums.filter(n=>n%2).length===16"),
('racks','startRacks()',"""click('[data-r]')""",'[widget.c,widget.add]','widget.add[0]===1'),
('target',"olStart('target')",'widget.throwAt(7)','[widget.hits,widget.bounce]','widget.hits[0]===7'),
('fuel','startFuel()',"""fuel().querySelector('[data-choice]').click()""",'[S.fuelFlight.routes,S.fuelFlight.index,S.fuelFlight.stage]','S.fuelFlight.index>=0'),
('hop','startHop()',"""fill('.hopdays input','2');click('#pic [data-t]')""",'[widget.r.days,widget.r.b[0],widget.trail]',"widget.trail.length===1&&widget.r.b[0][0]==='2'"),
('cargo','startCargo()',"""click('[data-c="7"]');click('[data-c="5"]')""",'[...widget.on]','widget.on.size===2'),
('board','startBoard()',"""widget.wires.forEach((w,j)=>{if(w.ok)click('[data-w="'+j+'"]')});$('try').click();click('[data-w]')""",
 '[widget.round,widget.n,widget.wires.filter(w=>w.on).map(w=>w.label)]','widget.round===1&&widget.wires.some(w=>w.on)'),
('alloc',"olStart('alloc')",'''const g=olGeoB(),b=g.bins[0];olBenchTap(b.x+8,b.y+4);olBenchTap(g.tcols[0].x+3,g.tab.y+5)''',
 'S.olBins','S.olBins[0][0]===1'),
('blocks','startBlocks()',"""answer(empVal(S.emp.store));click('[data-s="h"]')""",'[S.emp.step,S.emp.bin,S.emp.store,S.emp.need]',"S.emp.step==='send'&&S.emp.bin.h===1"),
]
setup="""()=>{
 READ.on=false;window.GMQ_NO_CARDPOP=true;
 window.fuel=()=>$('fuelTrial').firstElementChild.shadowRoot;
 window.click=s=>document.querySelector(s).dispatchEvent(new MouseEvent('click',{bubbles:true}));
 window.fill=(s,v)=>{const a=document.querySelector(s);a.value=v;a.dispatchEvent(new Event('input',{bubbles:true}))};
 window.answer=n=>{fill('#ans',String(n));$('try').click()};
}"""
def probe(browser,direct):
    page=browser.new_page(viewport={'width':1024,'height':768},has_touch=True)
    page.set_default_timeout(5000)
    errors=[]
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.route('**/*',lambda r:r.fulfill(body=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    page.goto('http://localhost:8492/kis-demo/')
    e=page.evaluate
    e(setup)
    page.locator('#cadpick button').first.tap()
    page.tap('#skipintro')
    page.locator('#toy button').first.tap()
    page.wait_for_timeout(450)
    assert set(e('TASKS.map(t=>t[0])'))=={c[0] for c in cases}
    assert e("!S.parts.length && DO.console.use().includes('still need') && !S.launched")
    assert e('S.mode==="station"')
    expected=set() if trial else {'calib','racks','board'}
    changed=set()
    def leave(key):
        e("fuel().getElementById('leave').click()" if key=='fuel' else "$('leave').click()")
        assert e('!widget'), key
    for key,start,act,snapshot,proof in cases:
        e('()=>{'+start+';'+act+'}')
        assert e(proof),(key,e(snapshot),errors)
        before=e(snapshot)
        if direct:
            # Allow delayed saves to finish. This measures persistence, not sudden power loss.
            page.wait_for_timeout(700)
            page.reload()
            e(setup)
            page.wait_for_timeout(220)
            assert e('S.mode==="station"')
        else:
            leave(key)
        e('()=>{'+start+'}')
        after=e(snapshot)
        if trial and key=='board':
            assert e('''$('wirecount').textContent==='1 connected.' && document.querySelector('[data-w].on').ariaPressed==='true' ''')
        if trial and key=='calib':
            assert e('''$('ans').value==='6' && $('olput').ariaPressed==='true' ''')
        if before!=after:
            changed.add(key)
            print(key,before,'->',after)
        leave(key)
    print('Reload' if direct else 'Leave',len(cases)-len(changed),'of',len(cases),'matched')
    assert changed==expected,changed
    if trial:
        # Return after other jobs, complete the three drafts, and ensure that
        # completion still uses the existing task handler and retires each draft.
        for key,finish in [
            ('calib', '''$('olreset').click();fill('#ans',String(S.tok/5));
                         for(let i=0;i<5;i++)widget.tapMat(i)'''),
            ('racks', '''widget.c.forEach((n,i)=>{if((n+widget.add[i])%2)click('[data-r="'+i+'"]')})'''),
            ('board', '''widget.wires.forEach((w,i)=>{if(w.on!==w.ok)click('[data-w="'+i+'"]')})''')
        ]:
            start=next(c[1] for c in cases if c[0]==key)
            assert e('!!S.practiceDrafts.'+key)
            e('()=>{'+start+';'+finish+''';$('try').click()}''')
            assert e(f'S.done.{key} && !S.practiceDrafts.{key}'),key
        page.reload()
        e(setup)
        assert e("['board','calib','racks'].every(k=>S.done[k]&&!S.practiceDrafts[k])")
        print('Three completions retained and drafts cleared')
    assert not errors,errors
    page.close()

if __name__=='__main__':
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=shutil.which('chromium'))
        probe(browser,False)
        probe(browser,True)
        browser.close()
