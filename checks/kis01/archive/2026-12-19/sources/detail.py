import review as r
r.start('kis')
t,e=r.t,r.e
t.clock.pause_at(e('Date.now()+400')/1000)
tick=t.clock.run_for
def capture(n):
 tick(100);r.shot(n)
def zoom(x,y):
 e(f'Object.assign(kisWalkState,{{zoom:true,pan:[496-1587*{x},335-893*{y}]}})')
def reset():
 e('Object.assign(kisWalkState,{zoom:false,pan:null})')
zoom(.29,.45);capture('stack')
e('act("push crate")');tick(2300);zoom(.34,.45);capture('loose')
reset()
e('kisTravel(["nav"])');tick(5000);t.wait_for_timeout(200);tick(200)
print(e("""() => ['freight','crate','chair'].map(n=>{let im=kisImage(n),c=document.createElement('canvas');c.width=im.width;c.height=im.height;let ctx=c.getContext('2d');ctx.drawImage(im,0,0);let a=ctx.getImageData(0,0,c.width,c.height).data;return [n,c.width,c.height,...[16,128,220].map(b=>Math.floor((a.findLastIndex((x,i)=>i%4==3&&x>b)/4)/c.width))]})"""))
for done in ['false','true']:
 e('S.done.cargo='+done)
 capture('cargo'+done)
 zoom(.79,.69);capture('cargoZoom'+done);reset()
e('S.done.cargo=false')
tick(120)
for s in ['dock','chair','scale','power']:
 for y in [289,365]:
  e("""s=>{kisStopWalk();S.done.cargo=s==='power';kisWalkState.pos=kisPt(KIS_ROOMS.nav.stands[s]||KIS_ROOMS.nav.doors[s].slice(2));snap=true}""",s)
  tick(100)
  t.touchscreen.tap(472,y)
  print(s,y,e('P.route.map(x=>x.xy)'))
  if s=='dock' and y==365:
   e('for(let i=0;i<200&&!P.route[0].atDoor;i++)kisStepWalk(.016)')
   print(e('kisFeet()'))
   e('workshopView()')
   r.shot('sill')
   break
e('kisStopWalk();kisTravel(["launch"])');tick(2000);t.wait_for_timeout(200);tick(300)
for y in [580,617]:
 e('kisStopWalk();kisWalkState.pos=kisPt([500,774]);snap=true')
 tick(80)
 t.touchscreen.tap(511,y)
 print('reverse',y,e('P.route.map(x=>x.xy)'))
