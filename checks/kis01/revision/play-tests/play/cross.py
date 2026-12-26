import sys; sys.path.insert(0,sys.path[0]); from kit import *
dev,out=sys.argv[1:3]
with sync_playwright() as pw:
    g=Play(pw,dev,out); g.spot('dock_mess'); g.close()
    def film(id,tag):
        x,y,u,v=g.ev("id=>rehearsal.world.here(id).box",id); a,b=g.xy((x+u)/2,(y+v)/2); g.p.touchscreen.tap(a,b)
        r0=g.ev("rehearsal.world.state.room"); n=0; last=None
        for i in range(400):
            st=g.ev("[rehearsal.world.state.room,rehearsal.engine.walking,rehearsal.engine.busy]")
            if (st[2] or (n and st[1])) and n<9: g.shot(f'{tag}-{n}'); n+=1
            if st[0]!=r0 and not st[1] and not st[2]: break
            g.w(40)
        g.w(300); g.shot(tag+'-end'); g.close()
    film('mess_survey','in'); film('survey_mess','back'); film('mess_survey','in2'); film('survey_launch','out'); film('launch_survey','ret')
    print(g.errors)
