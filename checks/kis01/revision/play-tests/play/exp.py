"""Play the jar experiment by touch from a fresh game: think, miss, combine, miss a pattern, leave, reload, finish, visit Sal, one card."""
import sys; sys.path.insert(0,sys.path[0]); from kit import *
dev,out,port=sys.argv[1],sys.argv[2],int(sys.argv[3]) if len(sys.argv)>3 else 3000
SIZES['small']=(308,520); SIZES['marc']=(308,483)
with sync_playwright() as pw:
    g=Play(pw,dev,out,port=port,scale=2); g.close()
    def goto(room,doors):
        for r,d in doors:
            for _ in range(5):
                if g.ev('rehearsal.story.room')==r: break
                g.close(); g.spot(d); g.w(500)
        assert g.ev('rehearsal.story.room')==room,g.ev('rehearsal.story.room')
    goto('survey',(('mess','dock_mess'),('survey','mess_survey')))
    D=lambda:g.ev("JSON.parse(JSON.stringify(rehearsal.story.jarTest||null))")
    say=lambda:g.p.locator('.jxSay').inner_text().strip()
    B=lambda t:g.p.locator('.jx').get_by_role('button',name=t,exact=True)
    def ready(t,ms=25000): B(t).wait_for(timeout=ms); return B(t)
    def fit(n):
        r=g.ev("(()=>{const m=document.querySelector('#closeLook');return [m.scrollHeight-m.clientHeight,m.scrollWidth-m.clientWidth]})()"); print('  fit',n,r); assert r[1]<=0; g.shot(n)
    def openjar(label):
        g.close(); g.spot('sample'); g.choose('Tilt the jar'); g.w(400); g.choose(label); g.w(500)
    openjar('Find out'); print(say()); fit('x1-start'); d=D(); heat,light=d['need']; cold='cool' if heat=='warm' else 'warm'; bad=[c for c in('red','yellow','blue') if c!=light]
    N={'shake':'Shake it','warm':'Warm it','cool':'Cool it','red':'Red light','yellow':'Yellow light','blue':'Blue light'}
    def done():
        for _ in range(60):
            if g.ev("document.querySelector('.jxWork').children.length>0"): return
            g.w(150)
        raise SystemExit('nothing came back')
    def one(k,shot=None):
        ready(N[k]).tap(); g.w(2000)
        if shot: g.shot(shot)
        done(); print(k,'|',say().replace('\n',' '))
    one('shake','x2-shake'); assert B('Try two at the same time').count()==0; B('Try something else').tap(); g.w(200); assert B('Try two at the same time').count()==0
    one(bad[0],'x3-light'); B('Try something else').tap(); g.w(200)
    one(heat,'x4-heat'); fit('x5-third'); B('Hmm …').tap(); g.w(300); t=say(); print('WHY',t); assert 'two things at the same time' in t and 'plant' in t; fit('x6-why')
    B('Keep testing one at a time').tap(); g.w(200); one(light,'x7-flicker'); B('Hmm …').tap(); g.w(200); print('WHY',say())
    B('Try two at the same time').tap(); g.w(300); fit('x8-pair'); assert not B('Test them together').is_enabled()
    def two(a,b,shot=None):
        B(N[a]).tap(); B(N[b]).tap(); g.w(150)
        if shot: g.shot(shot)
        B('Test them together').tap(); done(); print(a,b,'|',say().replace('\n',' '))
    two('warm','cool','x9-picked'); B('Our notebook').tap(); g.w(300); print(g.p.locator('.jxNotes').inner_text().replace('\n',' / ')); fit('x10-book'); B('Close the notebook').tap(); g.w(200)
    B('Try two at the same time').tap(); two(heat,bad[0]); B('Try two at the same time').tap(); print(say())
    B(N[heat]).tap(); B(N[light]).tap(); B('Test them together').tap(); g.w(2600); g.shot('x11-wake'); ready('Watch them'); print('WAKE',say()); B('Watch them').tap()
    marks=lambda:g.ev("[...document.querySelectorAll('.jxRow:not(.you)')].map(r=>r.querySelectorAll('i').length)")
    hit=0
    for _ in range(60):
        if g.ev("document.querySelector('[data-halos] circle').getAttribute('opacity')>.4"): g.shot("x12-blink"); hit=1; break
        g.w(40)
    assert hit; ready('Flash the lamp',30000); gr=D()['groups']; print(gr,marks(),say()); assert marks()==gr[:-1]; fit('x13-reply')
    def send(n):
        for _ in range(n): B('Flash the lamp').tap()
        g.w(250); assert g.p.locator('.jxRow.you i').count()==n; g.shot('x14-send'); B('Send').tap(); g.w(300)
    send(gr[-2]); print('COPY',say()); assert D()['groups']==gr
    send(gr[-1]+1); print('MISS',say()); assert D()['groups']!=gr; g.w(1200); g.shot('x15-miss')
    # leave in the middle, reload, and come back. The jar in the room blinks before the reload too
    keep=D(); g.close(); assert g.ev("document.querySelectorAll('.jarWait circle').length")==11,'the jar in the room is not blinking'; g.p.reload(timeout=90000); g.w(1500); g.close(); assert D()['groups']==keep['groups']
    g.spot('sample'); assert g.text().startswith('The dots in Sal’s jar are blinking again.') and g.ev("document.querySelectorAll('.jarWait').length")==1; g.choose('Watch the dots'); g.w(500); print('BACK',say()); ready('Flash the lamp',30000); gr=D()['groups']; assert marks()==gr[:-1]
    send(gr[-1]); print('RIGHT',say()); ready('Watch the new pattern').tap(); ready('Flash the lamp',30000); gr=D()['groups']; print(gr,marks()); assert marks()==gr[:-1] and len(gr)==5; fit('x16-hard')
    n0=g.ev('S.cards.length'); send(gr[-1]); g.w(3600); fit('x17-rainbow'); g.w(3500); print('SAL',g.p.locator('.jxSal').inner_text()); fit('x18-sal'); assert g.ev('S.cards.length')==n0
    g.p.get_by_role('button',name='Back to the room',exact=True).tap(); g.w(700); g.shot('x19-room')
    g.spot('sample'); g.choose('Tilt the jar'); g.w(1800); g.shot('x20-tilt'); print(g.p.locator('dialog[open]').inner_text().replace('\n',' / ')); g.choose('Back'); g.close()
    # Sal gives one card, once
    goto('nav',(('mess','survey_mess'),('dock','mess_dock'),('nav','dock_nav')))
    def crew(): g.close(); m=g.ev("(m=>[m.x,m.y-90])(rehearsal.engine.matesAt().find(m=>m.id==='worker'))"); g.tapxy(*m); g.w(600); return g.text()
    t=crew(); print('NAV',t,g.buttons()); assert 'YOU DID IT' in t; g.shot('x21-sal')
    for _ in range(40):
        if 'Thank you!' in g.buttons(): break
        k=g.p.locator('#cardok')
        if k.is_visible() and k.is_enabled(): k.tap()
        g.w(300)
    assert 'earned it' in g.text(),g.text(); g.w(300); g.shot('x21b-sal'); g.choose('Thank you!')
    for _ in range(60):
        a=g.p.locator('#gmqc-add')
        if a.is_visible() and a.is_enabled(): g.shot('x22-card'); a.tap(); break
        if g.ev('READ.open'): g.close()
        g.w(250)
    g.w(2500); why=[c for c in g.ev('S.cards.map(c=>c.why)') if 'green dots' in c]; print(why); assert len(why)==1
    t=crew(); print('AGAIN',t[:90],g.buttons()); assert 'YOU DID IT' not in t; g.close(); assert len([c for c in g.ev('S.cards.map(c=>c.why)') if 'green dots' in c])==1
    assert not g.errors,g.errors; print('PASS')
