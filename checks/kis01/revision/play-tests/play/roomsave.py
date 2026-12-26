"""Saves from today's released build, opened in the new build, for one room. Every old floor point must land on today's floor. roomsave.py PORT ROOM [OLDER BUILD]"""
import sys; sys.path.insert(0,sys.path[0]); from kit import *
port,room=int(sys.argv[1]),sys.argv[2]; OLD=open('@WORK@/'+(sys.argv[3] if len(sys.argv)>3 else 'prelast.html'),'rb').read()
def load(g):
    g.p.reload(timeout=90000)
    for _ in range(60):
        if g.ev("()=>{try{return typeof rehearsal!=='undefined'&&typeof READ!=='undefined'}catch(e){return false}}"): break
        g.w(150)
    g.w(700)
with sync_playwright() as pw:
    use={'old':True}; g=Play.__new__(Play); g.dev='land'; g.out='.'; g.errors=[]; g.b=pw.chromium.launch(executable_path='@CHROME@')
    g.p=g.b.new_page(viewport=dict(width=1180,height=745),is_mobile=True,has_touch=True); g.p.on('pageerror',lambda e:g.errors.append(str(e)))
    g.p.route('**/Station.html',lambda r:r.fulfill(body=OLD,content_type='text/html; charset=utf-8') if use['old'] else r.continue_())
    g.p.goto(f'http://127.0.0.1:{port}/Station.html',timeout=90000); g.w(3000); g.close(); was=g.ev("S.tally.layout"); base=g.ev("JSON.stringify({...localStorage})"); tab=g.ev("JSON.stringify({...sessionStorage})")
    old=g.ev("""k=>{const r=rehearsal.world.rooms[k],a=[];for(let y=440;y<1125;y+=8)for(let x=0;x<2000;x+=10)if(rehearsal.engine.walkable(r,x,y))a.push([x,y]);return a}""",'ks_'+room)
    pts=[min(old,key=lambda p:p[0]),max(old,key=lambda p:p[0]),min(old,key=lambda p:p[1]*9999+p[0]),max(old,key=lambda p:p[1]*9999+p[0]),min(old,key=lambda p:abs(p[0]-1000)+abs(p[1]-470))]
    for x,y in pts:
        g.ev("([a,b])=>{for(const [s,t] of [[localStorage,a],[sessionStorage,b]]){s.clear();for(const [k,v] of Object.entries(JSON.parse(t)))s.setItem(k,v)}}",[base,tab]); use['old']=True; load(g); g.ev("([k,x,y])=>{const s=rehearsal.story;s.unlocked=true;s.taken.key=true;s.room=k;if(!s.seen.includes(k))s.seen.push(k);kisTab.store('kis-fg-story-01',JSON.stringify(s));S.tally.room='ks_'+k;S.tally.x=x;S.tally.y=y;save()}",[room,x,y])
        use['old']=False; load(g); print(g.errors[:3],g.ev("document.body.innerText.slice(0,200)")) if g.errors else None; a=g.ev("k=>[S.tally.room,Math.round(S.tally.x),Math.round(S.tally.y),S.tally.layout,rehearsal.engine.walkable(rehearsal.world.rooms['ks_'+k],S.tally.x,S.tally.y)]",room)
        print((x,y),was,'->',a,flush=True); assert a[4] and a[0]=='ks_'+room
    r=g.ev("""([k,old,was])=>{const r=rehearsal.world.rooms['ks_'+k],w=rehearsal.engine.walkable;let moved=0,far=0,bad=[];
      for(const [x,y] of old){const f=(r.formerFloor||[]).find(({from,box:[l,t,a,b]})=>from===was&&x>=l&&x<=a&&y>=t&&y<=b);
        const p=f?f.feet:[x,y];if(f){moved++;far=Math.max(far,Math.hypot(p[0]-x,p[1]-y))}if(!w(r,...p))bad.push([x,y])}
      return [old.length,moved,Math.round(far),bad.length,bad.slice(0,40)]}""",[room,old,was])
    print('points, moved, furthest, still off floor:',r,'errors',g.errors); assert not r[3] and not g.errors; print('PASS')
