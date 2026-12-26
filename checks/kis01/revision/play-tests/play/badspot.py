"""Force saved spots the game must survive: inside a wall, off the room, a bad dropped thing. badspot.py PORT"""
import sys; sys.path.insert(0,sys.path[0]); from kit import *
with sync_playwright() as pw:
    g=Play(pw,'land','.',port=int(sys.argv[1])); g.close(); bad=0
    st=g.ev("[rehearsal.world.rooms.ks_dock.start.x,rehearsal.world.rooms.ks_dock.start.y]")
    for x,y in ((446,803),(445.99303135888505,803.1358885017422),(20,20),(1000,120),(1450,300)):
        g.ev("([x,y])=>{S.tally.x=x;S.tally.y=y;save()}",[x,y]); g.p.reload(timeout=90000); g.w(1800)
        r=g.ev("()=>{try{return [S.room,Math.round(rehearsal.world.state.x),Math.round(rehearsal.world.state.y)]}catch(e){return null}}"); ok=bool(r) and r[0]=='dock' and not g.errors; bad+=not ok; print((x,y),'->',r,'ok' if ok else 'STUCK',g.errors[:1]); g.errors.clear()
        if r: g.close()
        else: break
    print('start',st); print('PASS' if not bad else 'FAILED'); sys.exit(bool(bad))
