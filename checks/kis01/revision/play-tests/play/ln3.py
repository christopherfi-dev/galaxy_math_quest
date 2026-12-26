"""Launch after everything has changed: green tick, stars on both targets, blue door open. Trophy Room and back. ln3.py PORT OUT DEV"""
import sys; sys.path.insert(0,sys.path[0]); from ln import *
def load(g):
    g.p.reload(timeout=90000)
    for _ in range(150):
        if g.ev("()=>{try{return typeof rehearsal!=='undefined'&&typeof READ!=='undefined'}catch(e){return false}}"): break
        g.w(200)
def cards(g):
    for _ in range(3):
        a=g.p.get_by_role('button',name='Add to my cards')
        if not(a.count() and a.first.is_visible()): return
        g.w(5500); a.first.tap(); g.w(1500)
with sync_playwright() as pw:
    g=Play(pw,dev,out,port=port,scale=2 if dev!='land' else 1); g.close(); go(g,'dock_mess','mess_survey','survey_launch')
    P=lambda:g.ev("[rehearsal.story.room,Math.round(S.tally.x),Math.round(S.tally.y),S.tally.face,rehearsal.engine.walkable(rehearsal.world.rooms[rehearsal.world.state.room],S.tally.x,S.tally.y)]")
    for n,tested in (('ready',False),('hit',True)):
        g.ev("t=>{const s=rehearsal.story;s.unlocked=true;s.taken.key=true;s.scanned=true;s.cannon={...(s.cannon||{}),open:true,tested:t}}",tested)
        g.spot('radio'); g.close(); load(g); g.w(1500); cards(g); g.close(); g.w(300); print(n,P(),g.ev("[rehearsal.story.unlocked,JSON.stringify(rehearsal.story.cannon)]")); g.shot('6'+n)
    r=[]
    g.spot('launch_club'); g.w(500); print('door',P(),g.text(),g.buttons())
    if 'Go in' in g.buttons(): g.choose('Go in'); g.settle(); g.w(500)
    r.append(P()); g.close(); g.shot('7club'); 
    g.spot('club_launch'); g.w(600); r.append(P()); g.close(); g.shot('7back'); print(r); assert r[0][0]=='club' and r[1][0]=='launch' and r[1][4]
    print('errors',g.errors); assert not g.errors
