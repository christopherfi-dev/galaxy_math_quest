"""Five flights: slips, too-hot path, going back to flight 2, leaving on the alarm, card, reload."""
import sys; sys.path.insert(0,sys.path[0]); from kit import *
dev,out,src=sys.argv[1:4]; new=open(src,'rb').read()
with sync_playwright() as pw:
    g=Play.__new__(Play); g.dev=dev; g.out=out; g.errors=[]; w,h=SIZES[dev]; b=pw.chromium.launch(executable_path='@CHROME@')
    g.p=b.new_page(viewport=dict(width=w,height=h),is_mobile=True,has_touch=True); g.p.on('pageerror',lambda e:g.errors.append(str(e)))
    g.p.route('**/Station.html',lambda r:r.fulfill(body=new,content_type='text/html; charset=utf-8')); g.p.goto('http://127.0.0.1:3000/Station.html',timeout=90000); g.w(1200)
    g.spot('dock_mess'); g.close(); g.spot('mess_survey'); g.close(); g.shot('0-room'); g.spot('starmap'); print(g.text()); g.choose('Try a flight')
    T="rehearsal.story.starTrip"
    def key(k): g.p.locator(f'[data-flight="{k}"]').last.tap(); g.w(120)
    def enter(n):
        for d in str(n): key('digit'+d)
        key('fly')
    def info():
        v=g.p.locator('.starPilot').last.inner_text().replace('\n',' / ')[:330]; assert 'Pip says' not in v and 'Pip asks' not in v; return v
    def total(c): return g.ev("c=>{const t="+T+";return t.maps[t.leg][c].reduce((a,b)=>a+b,0)}",c)
    def skip():
        g.w(300); s=g.p.get_by_role('button',name='Show result',exact=True)
        if s.count(): s.tap()
        g.w(300)
    def fits(n):
        v=g.ev("(d=>[d.scrollHeight-d.clientHeight,d.scrollWidth-d.clientWidth])(document.querySelector('dialog[open]'))"); print('  scroll',n,v)
    def land(shot=None):
        leg=g.ev(T+".leg"); c=0 if total(0)<=40 or not leg else 1
        if leg: key(f'choose{c}')
        if shot: g.shot(shot); fits(shot)
        enter(total(c)); skip(); print('LAND',leg+1,info())
        if shot: g.shot(shot+'-land'); fits(shot+'-land')
    land(); key('next'); land(); key('next')
    # Flight 3: one digit is a slip. A wrong total gets one recheck, then the right total lands.
    phase=lambda:g.ev(T+".phase"); leg=lambda:g.ev(T+".leg"); safe=lambda:0 if total(0)<=40 else 1
    c=safe(); key(f'choose{c}'); key('digit3'); key('fly'); assert phase()=='plan'; print('SLIP',info()[-60:]); key('erase')
    enter(total(c)-1); assert phase()=='plan' and leg()==2; t=info(); print('RECHECK',t); assert 'one more time' in t and str(total(c)) not in t.split('Leo says')[1].split('”')[0]; g.shot('1-recheck'); fits('recheck')
    g.p.keyboard.press('Escape'); g.w(600); g.close(); g.p.reload(timeout=90000); g.w(1500); g.close(); g.spot('starmap'); g.choose('Keep flying'); assert 'one more time' in info()
    land('4-f3'); key('next')
    # Flight 4: too hot, then a wrong total. Back to flight 3 with new numbers.
    old=g.ev(T+".maps"); h=1-safe(); key(f'choose{h}'); enter(total(h)); t=info(); print('HOT ONCE',t); assert '41 is above 40' in t and phase()=='plan'; g.shot('2-hot-once'); fits('hot-once')
    c=safe(); key(f'choose{c}'); enter(total(c)-1); assert phase()=='back'; print('WRONG TWICE',info()); g.shot('3-back'); fits('back')
    key('missSteps'); g.w(300); print('STEPS',info()[:120]); key('closeSteps'); key('next'); now=g.ev(T+".maps")
    assert leg()==2 and now[:2]==old[:2] and all(a!=b for a,b in zip(old[2:],now[2:])); print('AGAIN',info()[:150]); assert 'one more time' not in info()
    land(); key('next'); land('5-f4'); key('next')
    # Flight 5: too hot twice. Leave during the alarm and come back.
    h=1-safe(); key(f'choose{h}'); g.shot('6-f5'); fits('f5'); enter(total(h)); assert phase()=='plan'; key(f'choose{h}'); enter(total(h)); assert phase()=='back'; print('HOT',info()); g.shot('7-hot'); fits('hot')
    g.p.keyboard.press('Escape'); g.w(600); g.close(); g.p.reload(timeout=90000); g.w(1500); g.close(); assert phase()=='back'
    g.spot('starmap'); g.choose('Keep flying'); key('next')
    # Flight 3 missed twice starts flight 3 again.
    for _ in range(2): h=1-safe(); key(f'choose{h}'); enter(total(h))
    assert phase()=='back'; print('F3 TWICE',info()); g.shot('7b-f3'); key('next'); assert leg()==2
    for _ in range(2): land(); key('next')
    land('8-home'); assert g.ev("!!S.done.starmap"); key('next'); g.shot('9-log'); fits('log'); print('LOG',info())
    n=g.ev("(t=>t.log.reduce((n,p,i)=>n+t.maps[i][p].reduce((a,b)=>a+b,0),0))("+T+")"); enter(n); print('CHECK',info()); g.shot('10-check')
    g.p.keyboard.press('Escape'); g.w(900)
    got=0
    for _ in range(60):
        g.close()
        if g.p.locator('#gmqc-add').is_visible() and g.p.locator('#gmqc-add').is_enabled(): g.p.locator('#gmqc-add').tap(); g.w(2500); got+=1
        if got==2: break
        g.w(200)
    whys=g.ev('S.cards.map(c=>c.why)'); print('CARDS',whys); assert got==2 and len(whys)==len(set(whys))==2 and any('adding up all the heat' in w for w in whys)
    g.w(2500); g.close(); g.shot('11-room')
    assert g.ev("S.cards.length")>=1; g.p.reload(timeout=90000); g.w(1500); g.close(); g.spot('starmap'); print(g.text()[:120],g.buttons())
    g.choose('Fly again'); print('PRACTICE',info()[:90]); assert g.ev("rehearsal.story.starPractice.maps.length")==5
    print('tries',g.ev(T+".tries.length"),'errors',g.errors); assert not g.errors; print('PASS')
