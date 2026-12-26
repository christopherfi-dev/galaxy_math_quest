"""Every state of Launch Bay's things, close up. ln.py PORT OUT DEV"""
import sys; sys.path.insert(0,sys.path[0]); from kit import *
port,out,dev=int(sys.argv[1]),*sys.argv[2:4]; SIZES['marc']=(308,483)
def go(g,*path):
    for d in path:
        r=g.ev('rehearsal.story.room')
        for _ in range(4):
            g.close(); g.spot(d); g.w(500)
            if g.ev('rehearsal.story.room')!=r: break
        else: raise SystemExit('door '+d+' from '+r)
    g.close()
if __name__=='__main__':
  with sync_playwright() as pw:
    g=Play(pw,dev,out,port=port,scale=2); g.close(); go(g,'dock_mess','mess_survey','survey_launch'); g.w(400); g.shot('1arrive')
    for id in ('radio','console','drones','pipphoto','trainer','launch_club'):
        g.close(); g.spot(id); g.w(500); t=g.text() or g.pic(); g.shot('2'+id); print(id,g.ev("[Math.round(S.tally.x),Math.round(S.tally.y),S.tally.face]"),'|',t[:150].replace('\n',' '),'|',g.buttons())
    g.close(); print('errors',g.errors)
