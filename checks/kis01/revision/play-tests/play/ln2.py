"""Launch: battle screen, blue door shut and open, Trophy and back, Navigation and back, and every changed thing. ln2.py PORT OUT DEV"""
import sys; sys.path.insert(0,sys.path[0]); from ln import *
with sync_playwright() as pw:
    g=Play(pw,dev,out,port=port,scale=2 if dev!='land' else 1); g.close(); go(g,'dock_mess','mess_survey','survey_launch')
    P=lambda:g.ev("[rehearsal.story.room,Math.round(S.tally.x),Math.round(S.tally.y),S.tally.face,rehearsal.engine.walkable(rehearsal.world.rooms[rehearsal.world.state.room],S.tally.x,S.tally.y)]")
    print('arrive',P()); g.spot('trainer'); g.w(900); g.shot('3battle'); print('battle',P(),g.ev("[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.innerText.trim()).slice(0,9)"))
    g.p.reload(); g.w(1500); g.close(); print('reload',P())
    g.spot('launch_club'); g.shot('3shut'); print('shut door',P(),g.text(),g.buttons()); g.close()
    g.ev("()=>{const s=rehearsal.story;s.unlocked=true;s.scanned=true;s.cannon={...(s.cannon||{}),open:true,tested:false};s.taken.key=true;rehearsal.world.take&&0;save()}"); 
    print(g.ev("JSON.stringify(rehearsal.story.cannon)")[:200])
    g.p.reload(); g.w(1500); g.close(); g.shot('4ready')
    def film(d,n):
        r=g.ev('rehearsal.story.room'); x,y,u,v=g.ev("id=>rehearsal.world.here(id).box",d); a,b=g.xy((x+u)/2,(y+v)/2); g.p.touchscreen.tap(a,b); tr=[]
        for i in range(60):
            g.w(90); tr.append(P()[:3]); 
            if i in(4,8,12,16,20,24): g.shot(f'5{n}-{i:02}')
            if tr[-1][0]!=r and not g.ev('rehearsal.engine.walking||rehearsal.engine.busy'): break
        g.w(400); g.close(); g.shot(f'5{n}-end'); print(n,tr[::5],P()); return P()[0]!=r
    ok=[film('launch_survey','w'),film('survey_launch','wb'),film('launch_nav','s'),film('nav_launch','sb')]; print(ok); assert all(ok)
    print('errors',g.errors); assert not g.errors
