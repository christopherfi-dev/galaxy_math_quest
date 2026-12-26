"""Walk through every open door in the station, both ways, by the shortest route. Each door's middle must be the picture. alldoors.py W H PORT"""
import sys; sys.path.insert(0,sys.path[0]); from kit import *
w,h,port=map(int,sys.argv[1:4]); SIZES['x']=(w,h)
with sync_playwright() as pw:
    g=Play(pw,'x','/tmp',port=port); g.close(); R=lambda:g.ev('rehearsal.story.room'); done=[]; bad=[]
    G=g.ev("Object.fromEntries(Object.entries(rehearsal.world.rooms).map(([k,r])=>[k.slice(3),r.spots.filter(p=>p.exit&&!p.exit.shortcut&&(!p.when||p.when())).map(p=>p.id)]))")
    dest=lambda i,r:next(x for x in i.split('_') if x!=r) if '_' in i else None
    skip=set()
    while len(done)<60:
        r=R(); seen={r}; q=[(r,[])]; go=None
        while q and not go:
            a,path=q.pop(0)
            for i in G.get(a,[]):
                if i in skip: continue
                if (a,i) not in done: go=(path+[i])[0]; break
                b=dest(i,a)
                if b and b not in seen: seen.add(b); q.append((b,path+[i]))
        if not go: break
        g.close()
        ok=g.ev("""id=>{const S=document.querySelector('.rm-stage').getBoundingClientRect(),p=rehearsal.world.here(id),b=p.box,x=S.x+S.width*(b[0]+b[2])/4000,y=S.y+S.height*(b[1]+b[3])/2250,e=document.elementFromPoint(x,y);return !!e&&!!e.closest('.rm-stage,.rm-view')}""",go)
        g.spot(go); g.w(250); n=R(); done.append((r,go)); print(r,go,n,'' if ok else 'COVERED',flush=True)
        if n==r: skip.add(go); g.close()
        if not ok: bad.append(go)
    print(w,h,'doors',len(done),'stayed shut',sorted(skip),'covered',bad,g.errors); assert not bad and not g.errors and len(done)>=16; print('PASS')
