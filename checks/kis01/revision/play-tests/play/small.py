"""Marc's phone: 320 wide, wide Georgia letters, a save with the old three flights finished."""
import sys; sys.path.insert(0,sys.path[0]); import kit; from kit import *
out=sys.argv[1]; kit.SIZES['small']=(308,520)
with sync_playwright() as pw:
    g=Play(pw,'small',out,scale=2)
    old=g.ev("()=>{const d={maps:[[[5,10]],[[1,5,10],[25,1,5]],[[25,5,1,1,5],[25,10,1,1,5]]],leg:3,phase:'home',choice:null,answers:[['15'],['16',''],['37','']],help:[],tries:[{leg:0,path:0,water:15,helped:false,result:'land'},{leg:1,path:0,water:16,helped:false,result:'land'},{leg:2,path:0,water:37,helped:false,result:'land'}],log:[0,0,0],refill:'',checks:[],filled:false};rehearsal.story.starTrip=d;rehearsal.story.aerial=true;rehearsal.story.snackSeat=true;S.done.starmap=true;kisTab.store('kis-fg-story-01',JSON.stringify(rehearsal.story));save();return 1}")
    g.p.reload(timeout=90000); g.w(1500); g.close(); print('start',g.ev('rehearsal.story.room'),g.text()[:60],g.buttons())
    g.w(4200); g.p.get_by_role('button',name='Add to my cards').first.tap(); g.w(1500); print('tap',g.text()[:80],g.buttons(),g.ev('[rehearsal.engine.walking,rehearsal.engine.busy,READ.open]'),g.errors)
    for r in ('mess','survey'):
        for _ in range(4):
            if g.ev('rehearsal.story.room')==r: break
            g.close(); d=g.ev("r=>['dock_mess','mess_survey'].find(i=>i.endsWith('_'+r))",r)
            if g.ev("i=>!!rehearsal.world.here(i)",d): g.spot(d)
            g.w(700)
        print(r,g.ev('rehearsal.story.room'))
    g.close()
    print(g.ev("()=>{const e=document.getElementById('place');e.style.letterSpacing='1.05px';const r=document.createRange();r.selectNodeContents(e);const t=r.getBoundingClientRect(),b=e.getBoundingClientRect(),z=[...document.querySelectorAll('button')].find(x=>x.innerText.trim().startsWith('Zoom')).getBoundingClientRect();return {text:[t.left,t.right],label:[b.left,b.right],zoom:z.left,ok:t.right<=b.right-5&&b.right<z.left}}"))
    assert g.ev("rehearsal.story.starTrip.maps.length")==3
    g.spot('kit'); print(g.text(),g.buttons()); g.shot('leo'); g.choose('Can we fly the Star Map?'); print(g.text(),g.buttons()); g.shot('map'); g.choose('Fly again'); g.w(400); assert 'FLIGHT 1 OF 5' in g.pic(); g.shot('flight'); assert not g.errors; print('PASS')
