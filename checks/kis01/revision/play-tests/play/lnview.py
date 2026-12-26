"""Launch: tap the runway window, stand behind and in front of each thing, tap the wall beside each side door. lnview.py PORT OUT DEV"""
import sys; sys.path.insert(0,sys.path[0]); from ln import *
with sync_playwright() as pw:
    g=Play(pw,dev,out,port=port,scale=2 if dev!='land' else 1); g.close(); go(g,'dock_mess','mess_survey','survey_launch')
    x,y=g.xy(1000,200); g.p.touchscreen.tap(x,y); g.w(2500); g.settle(); t=(g.text() or g.pic() or '').strip(); print('runway',t[:120]); g.shot('window')
    ok='runway' in t.lower(); g.close()
    P=lambda:g.ev("[rehearsal.story.room,Math.round(S.tally.x),Math.round(S.tally.y),rehearsal.engine.walkable(rehearsal.world.rooms[rehearsal.world.state.room],S.tally.x,S.tally.y)]")
    for n,(a,b) in {'where-photo-was':(625,900),'on-pad':(1000,720),'by-battle':(1062,560),'by-desk':(850,570),'by-cannon':(1400,580),'near-door':(1590,830)}.items():
        g.ev("([x,y])=>{const r=rehearsal.world.rooms.ks_launch,w=rehearsal.engine.walkable;let q=[x,y];for(let d=0;d<200&&!w(r,...q);d+=4)for(const [i,j] of [[0,-1],[0,1],[-1,0],[1,0]])if(w(r,x+i*d,y+j*d)){q=[x+i*d,y+j*d];break}S.tally.x=q[0];S.tally.y=q[1];S.tally.face='front';save()}",[a,b])
        g.p.reload(timeout=90000); g.w(1300); g.close(); print(n,P()); ok=ok and P()[3]; g.shot(n)
    r=P()[0]
    for n,(a,b) in {'wall by blue door':(1950,300),'wall by arch':(20,250)}.items():
        x,y=g.xy(a,b)
        if x<4 or x>g.p.viewport_size['width']-4: continue
        g.p.touchscreen.tap(x,y); g.w(1800); print(n,P(),(g.text() or '')[:60]); ok=ok and P()[0]==r; g.close()
    print('errors',g.errors); print('PASS' if ok and not g.errors else 'FAILED'); sys.exit(not ok or bool(g.errors))
