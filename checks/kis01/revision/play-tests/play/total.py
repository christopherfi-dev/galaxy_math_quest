"""Marc's phone: a practice trip with flight 1 done, land flight 2, go back to the room, finish the log and earn the surprise card once."""
import sys; sys.path.insert(0,sys.path[0]); from kit import *
src,out,w,h,n=sys.argv[1:6]; new=open(src,'rb').read()
with sync_playwright() as pw:
    g=Play.__new__(Play); g.dev=n; g.out=out; g.errors=[]; g.b=pw.chromium.launch(executable_path='@CHROME@')
    g.p=g.b.new_page(viewport=dict(width=int(w),height=int(h)),is_mobile=True,has_touch=True,device_scale_factor=2); g.p.on('pageerror',lambda e:g.errors.append(str(e)))
    g.p.route('**/Station.html',lambda r:r.fulfill(body=new,content_type='text/html; charset=utf-8')); g.p.goto('http://127.0.0.1:3000/Station.html',timeout=90000); g.w(1200); g.close()
    log=lambda:g.ev("document.getElementById('log').innerText.trim()")
    dlg=lambda:g.p.locator('dialog[open]')
    fl=lambda t:g.p.locator('[data-flight="%s"]'%t)
    def go(r,d):
        for _ in range(4):
            if g.ev('rehearsal.story.room')==r: return
            g.close(); g.spot(d); g.w(500)
    go('mess','dock_mess'); go('survey','mess_survey'); g.close(); print('log on arrival:',repr(log()))
    g.spot('starmap'); print(g.buttons()); g.choose('Try a flight'); g.w(500)
    SUM="(i)=>{const m=rehearsal.story.starTrip;return m}"
    def trip(): return g.ev("()=>JSON.parse(JSON.stringify(rehearsal.story.starTrip))")
    def fly():
        d=trip(); leg=d['leg']; ways=d['maps'][leg]; good=[i for i,r in enumerate(ways) if sum(r)<=40][0]
        if len(ways)>1: g.p.locator('[data-flight^="choose%d"]'%good).first.dispatch_event('click'); g.w(200)
        for c in str(sum(ways[good])): fl('digit'+c).tap()
        fl('fly').tap()
        for _ in range(80):
            if fl('next').count(): break
            g.w(200)
        g.w(300)
    fly(); g.shot('land1'); fl('next').tap(); g.w(300); fly()
    b=[(x.inner_text(),x.bounding_box()) for x in dlg().locator('button').all() if x.is_visible()]; print('landed',[(t.replace('\n',' '),round(y['y']),round(y['y']+y['height'])) for t,y in b]); g.shot('land2')
    dlg().get_by_role('button',name='Back to the room').tap(); g.w(900); print('log after leaving part way:',repr(log())); assert log()==''; g.shot('back')
    g.spot('starmap'); print(g.text(),g.buttons()); g.choose('Keep flying'); g.w(400)
    if fl('next').count(): fl('next').tap(); g.w(300)
    for i in range(3): fly(); fl('next').tap(); g.w(300)
    d=trip(); print('phase',d['phase'],len(d['log'])); total=sum(sum(d['maps'][i][c]) for i,c in enumerate(d['log']))
    cards=lambda:g.ev("S.cards.map(c=>[c.why,c.r,c.n])")
    before=cards()
    for c in str(total+1): fl('digit'+c).tap()
    fl('fly').tap(); g.w(300); assert cards()==before,'wrong total paid'
    for c in str(total): fl('digit'+c).tap()
    fl('fly').tap(); g.w(400); after=cards(); print('cards',before,'->',after); assert len(after)==len(before)+1; g.shot('total')
    back=dlg().get_by_role('button',name='Back to the room'); back.scroll_into_view_if_needed(); back.tap(); g.w(2500); g.shot('card'); print(g.ev("document.body.innerText.includes('For adding up all the heat')"))
    whys=[]
    for _ in range(14):
        a=g.p.get_by_role('button',name='Add to my cards')
        if a.count() and a.first.is_visible(): whys.append(g.ev("document.body.innerText.includes('For adding up all the heat')")); g.w(4300); g.shot('reveal%d'%len(whys)); a.first.tap(); g.w(1500)
        elif g.ev('READ.open'): g.close()
        elif len(whys)==2: break
        else: g.w(500)
    print('reveals',whys); assert whys==[False,True] or whys==[True,False]
    g.close(); g.spot('starmap'); print(g.buttons()); g.choose('See my flight log'); g.w(300); dlg().get_by_role('button',name='Back to the room').scroll_into_view_if_needed(); dlg().get_by_role('button',name='Back to the room').tap(); g.w(500); assert len(cards())==len(after)
    assert not g.errors,g.errors; print('PASS')
