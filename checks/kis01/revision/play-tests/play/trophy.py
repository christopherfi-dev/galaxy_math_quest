"""The real way in: magnet, string, the key from the drain, then the blue door, the Trophy Room, back out and a reload. trophy.py PORT OUT DEV"""
import sys; sys.path.insert(0,sys.path[0]); from ln import *
with sync_playwright() as pw:
    g=Play(pw,dev,out,port=port,scale=2 if dev!='land' else 1); g.close()
    P=lambda:g.ev("[rehearsal.story.room,Math.round(S.tally.x),Math.round(S.tally.y),S.tally.face,rehearsal.engine.walkable(rehearsal.world.rooms[rehearsal.world.state.room],S.tally.x,S.tally.y)]")
    def tap(n): 
        d=g.p.locator('dialog[open]').get_by_role('button',name=n,exact=True); (d if d.count() else g.p.get_by_role('button',name=n,exact=True)).first.tap(timeout=9000); g.w(500)
    def bag(k,then='use'):
        g.close(); g.p.locator('#packBtn').tap(); g.w(500); it=g.p.locator(f'[data-inv="kis:{k}"]')
        for _ in range(8):
            if it.count(): break
            g.p.locator('[data-ipg="1"]').tap(); g.w(200)
        it.first.tap(); g.w(300); g.p.locator(f'[data-iv="{then}"]').tap(); g.w(500)
    g.spot('locker'); tap('Enter passcode')
    for k in str(g.ev('rehearsal.story.pipNumber')): g.p.locator('#moonView').get_by_role('button',name=k,exact=True).tap()
    g.p.locator('#moonView').get_by_role('button',name='Unlock',exact=True).tap(); g.w(900); tap('Take magnet'); g.close()
    go(g,'dock_mess'); g.spot('fridge'); tap('Yes, take it'); g.close(); go(g,'mess_survey')
    g.spot('parcel'); tap('Ask about the knot'); tap('Can I have the string?'); tap('Take'); g.close()
    print('pocket',g.ev('rehearsal.story.pocket')); go(g,'survey_mess','mess_dock','dock_shield')
    bag('magnet','join'); g.p.locator('[data-inv="kis:string"]').tap(); g.w(500); tap('Use'); g.spot('well'); tap('Look at the key'); tap('Take'); g.close(); print('pocket',g.ev('rehearsal.story.pocket'))
    go(g,'shield_dock','dock_mess','mess_survey','survey_launch'); bag('key'); g.spot('launch_club'); print(P(),g.text() or g.pic(),g.buttons()); g.shot('8open'); tap('Go in')
    for i in range(7): g.w(120); g.shot(f'8in{i}')
    g.settle(); a=P(); g.close(); g.shot('8club'); print('in',a); assert a[0]=='club'
    r=g.ev("rehearsal.world.here('club_launch').box"); x,y=g.xy((r[0]+r[2])/2,(r[1]+r[3])/2); g.p.touchscreen.tap(x,y); 
    for i in range(12):
        g.w(130)
        if P()[0]=='launch': g.shot(f'8out{i}')
    g.settle(); a=P(); g.close(); g.shot('8back'); print('back',a); assert a[0]=='launch' and a[4]
    g.p.reload(timeout=90000); g.w(3000); g.close(); g.shot('8reload'); b=P(); print('reload',b); assert b[:3]==a[:3]
    g.spot('launch_club'); g.w(500); print('again',P(),g.text()[:80],g.buttons()); print('errors',g.errors); assert not g.errors; print('PASS')
