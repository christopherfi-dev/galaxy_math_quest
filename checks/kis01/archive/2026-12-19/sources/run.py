import review as r
import os
for name in ['tally','kis']:
 r.start(name)
 t,e=r.t,r.e
 if name=='tally':
  for i in range(4):
   if not t.locator('#saynext').is_visible():break
   t.locator('#saynext').tap()
   t.wait_for_timeout(300)
 print(e('document.body.innerText.slice(-300)'))
 t.clock.pause_at(e("Date.now()+300")/1000)
 def tick(n):t.clock.run_for(n)
 def tap(x,y):t.touchscreen.tap(x,y)
 def pos():return e('typeof kisFeet==="function"?[S.room,...kisFeet()]:[TS().x,TS().y]')
 def film(prefix,frames):
  for i in range(frames):
   tick(80)
   r.shot(f'{prefix}{i:02}')
   if i%4==0:print(prefix,i,pos())
 tick(200)
 r.shot(name)
 if name=='tally':
  tap(805,379)
  film('tWalk',25)
  tap(702,535);film('tTurn',4);tap(530,470);film('tRet',8)
  tap(403,194);film('tBook',12)
 else:
  print(e('[kisFrame(),document.querySelector("#cv").getBoundingClientRect()]'))
  tap(582,557);film('kWalk',25)
  tap(473,424);film('kTurn',4);tap(315,532);film('kRet',8)
  tap(294,360);film('kCrate',12)
  e("kisStopWalk();act('push crate')")
  tick(3000)
  print(e('[S.crate,S.gap]'))
  r.shot('pushed')
  e('kisTravel(["nav"])');tick(4500);t.wait_for_timeout(300);tick(250)
  r.shot('nav')
  print(e('[S.room,kisFrame(),kisFeet()]'))
  tap(474,291);print(e('P.route'));film('out',24)
  tick(1200);tap(512,580);print(e('P.route'));film('back',15)
 t.close()
