import sys; sys.path.insert(0,sys.path[0]); from kit import *
w,h=map(int,sys.argv[1:3]); SIZES['x']=(w,h)
with sync_playwright() as pw:
    g=Play(pw,'x',sys.argv[3],scale=2); g.close()
    for t in range(3):
        if g.ev('rehearsal.story.room')=='mess': break
        g.close(); g.spot('dock_mess')
    g.close(); g.w(500)
    print(w,h,g.ev("""()=>{const o={};for(const id of ['mess_dock','mess_engine','mess_shield','mess_survey']){const p=rehearsal.world.here(id);if(!p)continue;const b=p.box,r=document.querySelector('.rm-stage').getBoundingClientRect();
      const x=r.x+r.width*(b[0]+b[2])/4000,y=r.y+r.height*(b[1]+b[3])/2250,e=document.elementFromPoint(x,y);o[id]=[b.join(','),Math.round(x),Math.round(y),e?(e.id||e.className||e.tagName)+'<'+(e.parentElement?.id||e.parentElement?.className):null]}
      const v=document.querySelector('.rm-stage').getBoundingClientRect();o.stage=[v.x,v.y,v.width,v.height].map(Math.round);o.scroll=[scrollY,document.documentElement.scrollHeight];return o}"""))
    g.shot(f'door{w}'); g.spot('mess_dock'); assert g.ev('rehearsal.story.room')=='dock'; print(' after tap',g.ev('rehearsal.story.room'),g.text()[:80]); g.shot(f'door{w}b')
