"""Older saves in Launch Bay. A save from the build before Launch opens on clear floor, and every old floor point lands on today's floor."""
import sys; sys.path.insert(0,sys.path[0]); from ln import *
OLD=open('@WORK@/prelaunch.html','rb').read()
def load(g):
    g.p.reload(timeout=90000)
    for _ in range(200):
        if g.ev("()=>{try{return typeof rehearsal!=='undefined'&&typeof READ!=='undefined'}catch(e){return false}}"): break
        g.w(150)
    g.w(700)
with sync_playwright() as pw:
    use={'old':True}; g=Play.__new__(Play); g.dev='land'; g.out=out; g.errors=[]; g.b=pw.chromium.launch(executable_path='@CHROME@')
    g.p=g.b.new_page(viewport=dict(width=1180,height=745),is_mobile=True,has_touch=True); g.p.on('pageerror',lambda e:g.errors.append(str(e)))
    g.p.route('**/Station.html',lambda r:r.fulfill(body=OLD,content_type='text/html; charset=utf-8') if use['old'] else r.continue_())
    g.p.goto(f'http://127.0.0.1:{port}/Station.html',timeout=90000); g.w(3000); g.close(); print('old layout',g.ev("S.tally.layout")); go(g,'dock_mess','mess_survey','survey_launch')
    old=g.ev("""()=>{const r=rehearsal.world.rooms.ks_launch,a=[];for(let y=440;y<1125;y+=8)for(let x=0;x<2000;x+=10)if(rehearsal.engine.walkable(r,x,y))a.push([x,y]);return a}""")
    pts=[min(old,key=lambda p:p[0]),max(old,key=lambda p:p[0]),min(old,key=lambda p:p[1]*9999+p[0]),(1000,980),(630,890) if [630,890] in old else (630,900),(1230,860)]
    base=g.ev("JSON.stringify(S.tally)")
    for i,(x,y) in enumerate(pts):
        use['old']=True; load(g); g.ev("([x,y])=>{S.tally.x=x;S.tally.y=y;save()}",[x,y]); b=g.ev("[S.tally.room,S.tally.x,S.tally.y,S.tally.layout]")
        use['old']=False; load(g); a=g.ev("[S.tally.room,Math.round(S.tally.x),Math.round(S.tally.y),S.tally.layout,rehearsal.engine.walkable(rehearsal.world.rooms.ks_launch,S.tally.x,S.tally.y)]")
        g.close(); g.tapxy(1000,700); print(b,'->',a,'walks to',g.ev("[Math.round(S.tally.x),Math.round(S.tally.y)]"),flush=True); assert a[4] and a[0]=='ks_launch'
        g.p.evaluate("t=>{S.tally=JSON.parse(t);save()}",base)
    r=g.ev("""old=>{const r=rehearsal.world.rooms.ks_launch,w=rehearsal.engine.walkable;let moved=0,far=0,bad=[];
      for(const [x,y] of old){const f=r.formerFloor.find(({from,box:[l,t,a,b]})=>from===7&&x>=l&&x<=a&&y>=t&&y<=b);
        const p=f?f.feet:[x,y];if(f){moved++;far=Math.max(far,Math.hypot(p[0]-x,p[1]-y))}if(!w(r,...p))bad.push([x,y])}
      return [old.length,moved,Math.round(far),bad.length,bad.slice(0,400)]}""",old)
    print('points, moved, furthest, still off floor:',r); assert not r[3]; print('errors',g.errors); assert not g.errors; print('PASS')
