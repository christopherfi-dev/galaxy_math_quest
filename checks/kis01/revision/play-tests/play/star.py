"""The Star Map job from the room: a wrong total, three flights, lights, card, reload."""
import sys; sys.path.insert(0,sys.path[0]); from kit import *
dev,out=sys.argv[1:3]
with sync_playwright() as pw:
    g=Play(pw,dev,out); g.spot('dock_mess'); g.close(); g.spot('mess_survey'); g.close(); g.spot('starmap')
    print(g.text()[:200],g.buttons()); g.shot('1-ask'); g.choose('Try a flight')
    def key(k): g.p.locator(f'[data-flight="{k}"]').last.tap(); g.w(200)
    def enter(n):
        for d in str(n): key('digit'+d)
        key('fly')
    def info(): return g.p.locator('.pilotTask').inner_text()+' | '+g.p.locator('.pilotInfo').inner_text()
    def total(leg,c): return g.ev("([l,c])=>rehearsal.story.starTrip.maps[l][c].reduce((a,b)=>a+b,0)",[leg,c])
    g.shot('2-first'); enter(9); print('wrong:',info()); g.shot('3-wrong')
    for _ in '9': key('erase')
    for leg in range(3):
        c=0
        if leg==2: c=0 if total(2,0)<=40 else 1
        if leg:
            if leg==2:
                key(f'choose{1-c}'); enter(total(2,1-c)); print('too hot:',info())
            key(f'choose{c}')
        enter(total(leg,c)); g.w(700)
        if leg==0: g.shot('4-flying')
        s=g.p.get_by_role('button',name='Show result',exact=True)
        if s.count(): s.tap()
        g.w(400); print('land',leg,info())
        if leg==0:   # leave half way, look at the lights, come back
            g.shot('5-landed'); g.p.keyboard.press('Escape'); g.w(700); g.close(); g.shot('6-one-light')
            g.p.reload(timeout=90000); g.w(1500); g.close(); g.spot('starmap'); print(g.text()[:120],g.buttons()); g.choose('Keep flying')
        if leg<2: key('next')
    g.shot('7-home'); print([b.inner_text() for b in g.p.locator('dialog[open] button').all() if b.is_visible()])
    g.p.keyboard.press('Escape'); g.w(900); g.shot('8-card')
    for _ in range(40):
        g.close()
        if g.p.locator('#gmqc-add').is_visible(): g.p.locator('#gmqc-add').tap(); g.w(2500); break
        g.w(200)
    for _ in range(60):
        if g.ev("!GMQCards.isOpen()"): break
        g.w(100)
    g.close(); g.shot('9-three-lights')
    print('done',g.ev("[!!S.done.starmap,S.cards.map(c=>c.task||c.why),rehearsal.story.starTrip.log]"))
    g.p.reload(timeout=90000); g.w(1500); g.close(); g.shot('10-reload'); g.spot('starmap'); print(g.text()[:200],g.buttons())
    print('errors',g.errors)
