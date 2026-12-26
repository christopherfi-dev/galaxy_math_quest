"""Leo runs the map: ask from Leo, from the map, the whole talk, and Pip's side in Engine Bay."""
import sys; sys.path.insert(0,sys.path[0]); from kit import *
dev,out,src=sys.argv[1:4]; new=open(src,'rb').read()
with sync_playwright() as pw:
    g=Play.__new__(Play); g.dev=dev; g.out=out; g.errors=[]; w,h=SIZES[dev]; b=pw.chromium.launch(executable_path='@CHROME@')
    g.p=b.new_page(viewport=dict(width=w,height=h),is_mobile=True,has_touch=True); g.p.on('pageerror',lambda e:g.errors.append(str(e)))
    g.p.route('**/Station.html',lambda r:r.fulfill(body=new,content_type='text/html; charset=utf-8')); g.p.goto('http://127.0.0.1:3000/Station.html',timeout=90000); g.w(1200); g.close()
    g.spot('dock_mess'); g.close(); g.spot('mess_survey'); g.close(); g.spot('kit'); print(g.text(),g.buttons()); g.shot('leo')
    g.choose('Can we fly the Star Map?'); print(g.text() or g.pic(),g.buttons()); g.shot('map'); g.choose('Ask Leo'); g.w(300)
    # Every line of the longer talk, following each button once.
    seen=set()
    def crawl(path):
        t=g.text(); 
        if (t) in seen or len(path)>5: return
        seen.add(t); bs=[x for x in g.buttons() if x not in OUT and x!='Open Star Map']; print(' '*len(path),t.replace('\n',' '),bs)
        assert 'Pip says' not in t and 'radio' not in t
        for x in bs:
            restart(path+[x]); crawl(path+[x])
    def restart(path):
        g.close(); g.spot('starmap'); g.choose('Ask Leo')
        for x in path: g.choose(x)
    if dev=='land': crawl([])
    g.close(); g.spot('starmap'); g.choose('Ask Leo'); g.choose('Open Star Map'); g.w(400); assert 'FLIGHT 1 OF 5' in g.pic(); g.shot('flight'); g.p.keyboard.press('Escape'); g.w(500); g.close()
    g.ev("()=>{S.done.core=S.done.species=true;save()}"); print('HINT',g.ev("typeof engineClue==='function'?engineClue():''") if g.ev("typeof engineClue==='function'") else '-')
    g.spot('survey_mess'); g.close(); g.spot('mess_engine'); g.close(); g.spot('pip' if g.ev("!!rehearsal.world.here('pip')") else 'worker') if g.ev("!!rehearsal.world.here('pip')") else g.tapxy(1100,640); print('PIP',g.text(),g.buttons())
    if 'Where’s the Star Map?' in g.buttons(): g.choose('Where’s the Star Map?'); print(g.text()); g.shot('pip')
    assert not g.errors,g.errors; print('PASS')
